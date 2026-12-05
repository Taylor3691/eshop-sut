"""Build a Postman collection for the local HW06 technical suite."""

import json
from pathlib import Path


HERE = Path(__file__).parent
CASES = HERE.parent / "cases" / "raw"
HEADER = [
    "const target = pm.environment.get('baseUrl');",
    "const studentId = pm.environment.get('studentId');",
    "if (!['http://localhost:3000','http://127.0.0.1:3000'].includes(target)) throw new Error('Use the isolated local EShop fixture');",
    "if (typeof studentId !== 'string' || !studentId.trim()) throw new Error('Configure studentId in a private environment');",
    "pm.request.headers.upsert({ key: 'X-Student-Id', value: studentId });",
    "console.log('X-Student-Id: ' + studentId + ' | mode=' + (pm.environment.get('runMode') || 'local'));",
]
HELPERS = """
let response = null;
try { response = pm.response.json(); } catch (_) {}
const status = pm.response.code;
const ok = status >= 200 && status < 300;
const denied = status >= 400 && status < 500;
function read(key, fallback) {
    const text = pm.collectionVariables.get(key);
    return text === undefined ? fallback : JSON.parse(text);
}
function save(key, value) { pm.collectionVariables.set(key, JSON.stringify(value)); }
function bind(key, value) { pm.collectionVariables.set(key, String(value)); }
function check(label, valid, detail) {
    pm.test(prefix + label, () => pm.expect(Boolean(valid), detail || ('HTTP ' + status)).to.equal(true));
    if (!valid && prefix.startsWith('SETUP ')) {
        pm.execution.setNextRequest(nextCase);
    }
}
function currentOrders() { return Array.isArray(response) ? response : []; }
function delta(key) {
    const old = new Set(read(key, []).map(row => row.id));
    return currentOrders().filter(row => !old.has(row.id));
}
function same(left, right) { return JSON.stringify(left) === JSON.stringify(right); }
""".strip()


def script(listen, source):
    return {"listen": listen, "script": {"type": "text/javascript", "exec": source.splitlines()}}


def raw(data):
    text = json.dumps(data, ensure_ascii=False)
    for key in ("fixtureP1Id", "fixtureP2Id", "V_ID"):
        text = text.replace(f'"{{{{numeric:{key}}}}}"', f"{{{{{key}}}}}")
    return text


def token(actor):
    return f"Bearer {{{{{actor}_JWT}}}}"


def data_for(actor, wrong=False):
    password = "U_WRONG_PASSWORD" if wrong else "U_PASSWORD"
    return {"email": f"{{{{{actor}_EMAIL}}}}", "password": f"{{{{{password}}}}}"}


def check(label, condition, detail=None):
    extra = f", {detail}" if detail else ""
    return f"check({json.dumps(label)}, {condition}{extra});"


class Case:
    def __init__(self, identifier, title):
        self.id = identifier
        self.title = title
        self.items = []

    def request(self, title, method, endpoint, *, body=None, auth=None, tests="", setup=False, pre=""):
        name = f"{self.id} {len(self.items) + 1:02} {title}"
        headers = [{"key": "Accept", "value": "application/json"}]
        request = {"method": method, "header": headers, "url": "{{baseUrl}}" + endpoint}
        if auth is not None:
            headers.append({"key": "Authorization", "value": auth})
        if body is not None:
            headers.append({"key": "Content-Type", "value": "application/json"})
            request["body"] = {"mode": "raw", "raw": raw(body)}
        self.items.append({
            "name": name, "request": request, "pre": pre, "tests": tests,
            "prefix": f"{'SETUP' if setup else 'CASE'} {self.id} / ",
        })

    def register(self, actor="U"):
        prefix = (
            "const run = pm.variables.replaceIn('{{$guid}}');\n"
            f"pm.collectionVariables.set('{actor}_EMAIL', 'hw06-' + run + '@example.test');\n"
            f"pm.collectionVariables.unset('{actor}_JWT');\n"
        )
        if actor == "U":
            prefix += (
                "pm.collectionVariables.set('U_PASSWORD', 'Demo!9-' + run);\n"
                "pm.collectionVariables.set('U_WRONG_PASSWORD', 'Other!8-' + run);\n"
                "pm.collectionVariables.set('UNREGISTERED_EMAIL', 'absent-' + run + '@example.test');\n"
                "pm.collectionVariables.set('PREFIX', 'hw06-' + run);"
            )
        self.request(f"register {actor}", "POST", "/api/register",
                     body={"name": "HW06 fixture", **data_for(actor)}, setup=True, pre=prefix,
                     tests=check("registered fixture", "ok && response && response.id != null")
                     + f"\nif (ok && response && response.id != null) bind('{actor}_ID', response.id);")

    def login(self, actor="U", *, wrong=False, body=None, expect="success", setup=False, pre="", save_time=False):
        credentials = ({"email": "{{adminEmail}}", "password": "{{adminPassword}}"} if actor == "ADMIN"
                       else data_for(actor, wrong))
        good = "status === 200 && response && typeof response.token === 'string' && response.token.length > 0"
        tests = check("login accepted" if expect == "success" else "login rejected",
                      good if expect == "success" else "denied && !(response && response.token)")
        if expect == "success":
            tests += f"\nif ({good}) bind('{actor}_JWT', response.token);"
        if expect == "schema":
            tests = check(
                "documented token and user",
                f"{good} && response.token.split('.').length === 3 && response.user != null",
            )
        if save_time:
            pre += "\npm.collectionVariables.set('failureSentAt', String(Date.now()));"
        self.request(f"login {actor}", "POST", "/api/login", body=body if body is not None else credentials,
                     setup=setup, tests=tests, pre=pre)

    def profile(self, actor="U", authorized=True, header=None):
        auth = token(actor) if authorized else header
        expression = (f"ok && response && String(response.id) === pm.collectionVariables.get('{actor}_ID')"
                      if authorized else "denied && !(response && response.id != null)")
        self.request("read profile fixture", "GET", "/api/users/me", auth=auth,
                     tests=check("profile identity or rejection", expression))

    def cart(self, rows, actor="U", *, verify=True, duplicate=False):
        entries = rows
        if duplicate:
            entries = [dict(rows[0], quantity=1), dict(rows[0], quantity=1)]
        for row in entries:
            product = row["product"]
            fixture_id = "fixtureP1Id" if product == "P1" else "fixtureP2Id"
            body = {"id": f"{{{{numeric:{fixture_id}}}}}", "name": f"HW06 fixture {product}",
                    "price": row["unitPrice"], "quantity": row["quantity"]}
            self.request(f"fill cart {actor}", "POST", "/api/cart", body=body, auth=token(actor), setup=True,
                         tests=check("cart item added", "ok"))
        if verify:
            expected = sum(r["unitPrice"] * r["quantity"] for r in rows)
            self.request(f"snapshot cart {actor}", "GET", "/api/cart", auth=token(actor), setup=True,
                         tests=check("fixture cart total",
                                     f"ok && Array.isArray(response) && response.reduce((sum, row) => sum+Number(row.price)*Number(row.quantity),0) === {expected}")
                         + f"\nsave('cart{actor}', response);")

    def orders(self, actor="U", *, save_as=None, tests="", setup=False, title="read order history"):
        source = check("history response", "ok && Array.isArray(response)")
        if save_as:
            source += f"\nsave('{save_as}', response);"
        self.request(f"{title} {actor}", "GET", "/api/orders/my-orders", auth=token(actor), setup=setup,
                     tests=source + "\n" + tests)

    def checkout(self, body, *, auth=token("U"), setup=False, expectation="success"):
        condition = {
            "success": "ok",
            "rejected": "denied",
            "conditional": "ok || denied",
        }[expectation]
        tests = check("checkout outcome", condition) + "\nsave('checkoutStatus', status);"
        self.request("checkout", "POST", "/api/checkout", body=body, auth=auth, setup=setup, tests=tests)

    def cart_check(self, condition, actor="U", *, setup=False):
        self.request(f"check cart {actor}", "GET", "/api/cart", auth=token(actor), setup=setup,
                     tests=check("cart postcondition", f"ok && Array.isArray(response) && ({condition})",
                                 "'rows=' + (Array.isArray(response) ? response.length : 'unknown')"))

    def catalog(self, title, *, setup=False, tests=""):
        self.request(title, "GET", "/api/products", setup=setup,
                     tests=check("catalog response", "ok && Array.isArray(response)") + "\n" + tests)

    def import_(self, body, *, auth=token("ADMIN"), setup=False, outcome="success"):
        conditions = {"success": "ok", "rejected": "denied", "observe": "ok || denied"}
        self.request("import products", "POST", "/api/admin/import-products", body=body, auth=auth, setup=setup,
                     tests=check("import response class", conditions[outcome]))

    def status(self, to, *, expected="success", setup=False, owner_cancel=False):
        args = ("/api/orders/{{ORDER_ID}}/cancel", None, token("U")) if owner_cancel else (
            "/api/admin/orders/{{ORDER_ID}}/status", {"status": to}, token("ADMIN"))
        self.request(f"transition to {to}", "PUT", args[0], body=args[1], auth=args[2], setup=setup,
                     tests=check("transition outcome", "ok" if expected == "success" else "denied"))

    def render(self, next_case):
        output = []
        for item in self.items:
            prefix = f"const prefix = {json.dumps(item['prefix'])};\nconst nextCase = {json.dumps(next_case)};\n"
            events = [script("test", prefix + HELPERS + "\n" + item["tests"])]
            if item["pre"]:
                events.insert(0, script("prerequest", item["pre"]))
            output.append({"name": item["name"], "request": item["request"], "event": events})
        return {"name": self.id + " " + self.title, "item": output}


MODULE = {"A": "LOGIN", "B": "CHECKOUT", "C": "IMPORT-PRODUCTS"}


def record(letter):
    path = CASES / f"AI-{letter}-cases.json"
    return [(int(row["id"].split("-")[1]), row) for row in json.loads(path.read_text(encoding="utf-8"))["cases"]]


def plan_login():
    group = []
    for number, source in record("A"):
        if number == 32:
            continue
        case = Case(f"TC-LOGIN-{number:03}", source["title"])
        case.register()
        if number <= 18:
            case.login(body=source["data"]["body"], expect="success" if number == 1 else "rejected")
        elif number <= 28:
            login_states(case, number)
        elif number <= 33:
            case.login(setup=True)
            if number == 33:
                case.register("V")
                case.login("V", setup=True)
                case.profile("U")
                case.profile("V")
            else:
                case.profile(authorized=number == 29, header="Bearer" if number == 31 else None)
        elif number == 34:
            no_details = (
                "denied && response && !response.token && "
                "!/(không tồn tại|not found|stack trace|sqlite_error)/i.test(String(response.error || response.message || ''))"
            )
            for body in [data_for("U", True), {"email": "{{UNREGISTERED_EMAIL}}", "password": "{{U_WRONG_PASSWORD}}"}]:
                case.request("login error privacy", "POST", "/api/login", body=body,
                             tests=check("generic authentication error", no_details))
        else:
            case.login(expect="schema")
        group.append(case)
    return group


def login_states(case, number):
    if number in (24, 28):
        case.register("V")
    if number in (22, 23, 26):
        for step in range(3):
            case.login(wrong=True, expect="rejected", save_time=step == 2)
        wait = 27000 if number == 22 else 31000
        pre = f"setTimeout(function(){{}}, {wait});"
        case.login(expect="rejected" if number == 22 else "success", pre=pre)
        if number == 22:
            case.items[-1]["tests"] += "\n" + check(
                "timing window measured", "Date.now() - Number(pm.collectionVariables.get('failureSentAt')) < 30000")
        if number == 26:
            for _ in range(3):
                case.login(wrong=True, expect="rejected")
            case.login(expect="rejected")
        return
    if number == 25:
        for _ in range(2):
            case.login(wrong=True, expect="rejected")
            case.login(wrong=True, expect="rejected")
            case.login()
        return
    attempts = {19: 1, 20: 2, 21: 3, 24: 3, 27: 3, 28: 2}[number]
    for index in range(attempts):
        client = "fixture-client-2" if index == 2 else "fixture-client-1"
        pre = (f"pm.request.headers.upsert({{ key: 'User-Agent', value: '{client}' }});\n"
               "pm.request.headers.upsert({ key: 'Connection', value: 'close' });") if number == 27 else ""
        case.login(wrong=True, expect="rejected", pre=pre)
    if number == 24:
        case.login(expect="rejected")
        case.login("V")
    elif number == 28:
        case.login("V", wrong=True, expect="rejected")
        case.login("V")
    else:
        case.login(expect="rejected" if number in (21, 27) else "success")


def new_order(before="ordersU", asserted_total=None, condition="true"):
    amount = "true" if asserted_total is None else f"created[0].total_amount === {asserted_total}"
    return (
        f"const created = delta('{before}');\n"
        + check("new order postcondition", f"created.length === 1 && {amount} && ({condition})",
                "'new orders=' + created.length + ', total=' + (created[0] ? created[0].total_amount : 'none')")
        + "\nif (created.length === 1) bind('ORDER_ID', created[0].id);"
    )


P1 = {"product": "P1", "unitPrice": 100000, "quantity": 1}
ADDRESS = "123 Le Loi, Quan 1"


def baseline_order(case, body, *, save_as=None):
    case.orders(save_as="ordersU", setup=True)
    case.checkout(body, setup=True)
    case.orders(save_as=save_as, tests=new_order(), setup=True)


def set_order_state(case, state):
    requested = ["confirmed", "shipping", "delivered"]
    if state == "canceled":
        requested = ["canceled"]
    elif state == "pending":
        requested = []
    else:
        requested = requested[:requested.index(state)+1]
    for transition in requested:
        case.status(transition, setup=True)
    if requested:
        case.orders(setup=True, tests=check(
            "fixture status", f"currentOrders().some(o => String(o.id) === pm.collectionVariables.get('ORDER_ID') && o.status === '{state}')"))


def plan_checkout():
    group = []
    for number, source in record("B"):
        if number in (31, 35):
            continue
        case = Case(f"TC-CHECKOUT-{number:03}", source["title"])
        data = source["data"]
        case.register()
        case.login(setup=True)
        if number in (22, 33, 34):
            case.register("V")
            case.login("V", setup=True)
        if number in (23, 24):
            case.cart([P1])
            if number == 24:
                case.login("ADMIN", setup=True)
            baseline_order(case, {"shipping_address": ADDRESS, "total_amount": 100000})
            if number == 24:
                set_order_state(case, "delivered")
            case.cart_check("response.length === 0", setup=True)
            case.cart(data["cart"])
            case.orders(save_as="ordersU", setup=True)
            case.checkout(data["body"])
            case.orders(tests=new_order() + "\n" + check("old order unchanged",
                        "read('ordersU', []).every(previous => currentOrders().some(row => row.id === previous.id && row.status === previous.status && row.total_amount === previous.total_amount))"))
        elif number == 21:
            case.cart(data["firstCart"])
            case.orders(save_as="ordersU", setup=True)
            case.checkout({"shipping_address": data["address"], "total_amount": data["firstTotal"]})
            case.orders(tests=new_order(asserted_total=data["firstTotal"]))
            case.cart_check("response.length === 0")
            case.cart(data["secondCart"], verify=False)
            case.orders(save_as="ordersU", setup=True)
            case.checkout({"shipping_address": data["address"], "total_amount": data["secondTotal"]})
            case.orders(tests=new_order(asserted_total=data["secondTotal"]))
        else:
            checkout_main(case, number, data)
        group.append(case)
    return group


def checkout_main(case, number, data):
    rows = data.get("cart", data.get("cartU"))
    body = data["body"]
    case.cart(rows, duplicate=number == 4)
    case.orders(save_as="ordersU", setup=True)
    expected = sum(r["unitPrice"] * r["quantity"] for r in rows)
    if number == 22:
        case.cart(data["cartV"], actor="V")
    if number in (33, 34):
        case.orders("V", save_as="ordersV", setup=True)
    if number == 25:
        case.checkout(body, auth=None, expectation="rejected")
        case.orders(tests=check("first attempt made no order", "delta('ordersU').length === 0"))
    if 27 <= number <= 32:
        case.checkout(body, auth=data["authorization"], expectation="rejected")
        case.orders(tests=check("no new order", "delta('ordersU').length === 0"))
        case.cart_check("same(response, read('cartU', []))")
        return
    if number == 34:
        body = dict(body, user_id="{{numeric:V_ID}}")
    conditional = 7 <= number <= 18 or number == 34
    case.checkout(body, expectation="conditional" if conditional else "success")
    if conditional:
        test = (
            "const created = delta('ordersU'); const code = read('checkoutStatus', 0);\n"
            + check("order amount from the fixture cart",
                    f"(code >= 200 && code < 300 && created.length === 1 && created[0].total_amount === {expected})"
                    " || (code >= 400 && code < 500 && created.length === 0)",
                    "'checkout HTTP ' + code + ', new orders=' + created.length + ', total=' + (created[0] ? created[0].total_amount : 'none')")
        )
        case.orders(tests=test)
        case.cart_check("(read('checkoutStatus',0) < 300 ? response.length === 0 : same(response, read('cartU', [])))")
    else:
        condition = "true"
        if number in (5, 6):
            condition = "created[0].shipping_address === " + json.dumps(body["shipping_address"], ensure_ascii=False)
        if number == 19:
            condition = "created[0].status === 'pending'"
        case.orders(tests=new_order(asserted_total=expected, condition=condition))
        if number in (1, 20, 22, 25):
            case.cart_check("response.length === 0")
    if number == 22:
        case.cart_check("same(response, read('cartV', []))", actor="V")
    if number in (33, 34):
        case.orders("V", tests=check("no cross-account order", "delta('ordersV').length === 0"))
    if number == 26:
        case.cart(data["subsequentCart"], verify=False)
        case.orders(tests=check("stored total unchanged",
                    "currentOrders().some(o => String(o.id) === pm.collectionVariables.get('ORDER_ID') && o.total_amount === 100000)"))


def plan_flows():
    plans = [
        ("pending", "confirmed", False, True), ("confirmed", "shipping", False, True),
        ("shipping", "delivered", False, True), ("pending", "canceled", True, True),
        ("confirmed", "canceled", True, True), ("pending", "canceled", False, True),
        ("confirmed", "canceled", False, True), ("shipping", "canceled", True, False),
        ("pending", "shipping", False, False), ("delivered", "confirmed", False, False),
        ("canceled", "pending", False, False),
    ]
    group = []
    for number, (before, to, cancel, valid) in enumerate(plans, 1):
        case = Case(f"FLOW-B-{number:03}", f"{before} to {to}")
        case.register()
        case.login(setup=True)
        case.login("ADMIN", setup=True)
        case.cart([P1])
        baseline_order(case, {"shipping_address": ADDRESS, "total_amount": 100000})
        set_order_state(case, before)
        case.status(to, expected="success" if valid else "rejected", owner_cancel=cancel)
        expected = to if valid else before
        case.orders(tests=check(
            "order state after transition", f"currentOrders().some(o => String(o.id) === pm.collectionVariables.get('ORDER_ID') && o.status === '{expected}')"))
        group.append(case)
    return group


def valid_products(expected):
    return (
        "const expanded = JSON.parse(pm.variables.replaceIn(" + json.dumps(raw(expected)) + "));\n"
        "const rows = delta('catalogBefore');\n"
        + check("catalog contains the expected batch", "rows.length === expanded.length && expanded.every(item => "
                "rows.some(row => row.name === item.name && row.price === item.price && row.description === item.description && "
                "row.imageUrl === item.imageUrl && row.category_id === item.category_id))", "'new rows=' + rows.length")
    )


def plan_import():
    group = []
    for number, source in record("C"):
        if number in (33, 34, 36, 37):
            continue
        case = Case(f"TC-IMPORT-PRODUCTS-{number:03}", source["title"])
        case.login("ADMIN", setup=True, pre="pm.collectionVariables.set('PREFIX','hw06-' + pm.variables.replaceIn('{{$guid}}'));")
        case.catalog("snapshot catalog", setup=True, tests="save('catalogBefore', response);")
        data = source["data"]
        valid = number in (1, 18, 19, 21, 22, 23)
        security = number >= 30
        if number == 29:
            case.import_(data["firstBody"], outcome="observe")
            case.catalog("observe rollback", tests=check("no rows from failed batch", "delta('catalogBefore').length === 0"))
            case.import_(data["retryBody"])
            case.catalog("verify retry rows", tests=valid_products(data["retryBody"]["products"]))
        else:
            auth = data["authorization"] if security else token("ADMIN")
            case.import_(data["body"], auth=auth, outcome="success" if valid else "rejected" if security else "observe")
            if valid:
                tests = valid_products(data["body"]["products"])
            elif number == 28:
                tests = check("all catalog fields unchanged", "same(currentOrders(), read('catalogBefore', []))")
            else:
                tests = check("no new IDs from the batch", "delta('catalogBefore').length === 0",
                              "'new rows=' + delta('catalogBefore').length")
            case.catalog("verify catalog after import", tests=tests)
        group.append(case)
    return group


def main():
    plans = [("API-A", plan_login()), ("API-B", plan_checkout()), ("API-C", plan_import()), ("FR-10", plan_flows())]
    flat = [case for _, group in plans for case in group]
    following = {case.id: flat[i+1].items[0]["name"] if i+1 < len(flat) else None for i, case in enumerate(flat)}
    test_header = "pm.test('HW06 X-Student-Id attached', function () { pm.expect(pm.request.headers.get('X-Student-Id')).to.equal(pm.environment.get('studentId')); });"
    collection = {
        "info": {"name": "HW06 EShop local technical suite", "description": "Step 04 draft. Use only the isolated EShop fixture and a private Postman environment.",
                 "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"},
        "event": [script("prerequest", "\n".join(HEADER)), script("test", test_header)],
        "item": [{"name": name, "item": [case.render(following[case.id]) for case in group]}
                 for name, group in plans],
    }
    environment = {"name": "HW06 Local (fill private values)",
                   "values": [{"key": key, "value": value, "enabled": True}
                              for key, value in [("baseUrl", "http://127.0.0.1:3000"), ("studentId", ""),
                                                 ("runMode", ""), ("adminEmail", ""), ("adminPassword", ""),
                                                 ("fixtureP1Id", ""), ("fixtureP2Id", "")]],
                   "_postman_variable_scope": "environment"}
    for name, document in [("eshop.postman_collection.json", collection), ("eshop.postman_environment.json", environment)]:
        (HERE / name).write_text(json.dumps(document, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(", ".join(f"{name}: {len(group)}" for name, group in plans))


if __name__ == "__main__":
    main()
