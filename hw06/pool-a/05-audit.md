# Pool A — `GET /api/products`: Audit test case AI (bước 2)

> **Người thực hiện: sinh viên.** Khung do AI tạo sẵn; cột **Nhãn audit**, **Lý do**, **Sửa đổi** do sinh viên tự điền.
> Đối tượng audit: `hw06/pool-a/03-testcases-ai.md` (A-AI-001..065, bản AI gốc — không sửa).
> Gợi ý tham khảo: `hw06/pool-a/04-review-ai.md` (§2 review từng ID; §1 vấn đề chung G-01..G-09; §4 quyết định đã chốt). Gợi ý của AI không phải kết luận audit.

## 0. Quy ước nhãn

| Nhãn | Khi nào dùng | Cột "Sửa đổi" |
| --- | --- | --- |
| **VALID** | Ca đúng căn cứ, đủ fixture và assertion; giữ nguyên | `—` |
| **INCOMPLETE** | Đúng hướng nhưng thiếu assertion / fixture / hậu điều kiện | Ghi phần bổ sung (bản cuối sẽ đưa vào `06-testcases-final.md`) |
| **INVALID** | Expected sai hoặc thiếu căn cứ, nhãn sai, hoặc ca không phát hiện được lỗi nó nhắm tới | Ghi bản sửa, hoặc `Loại` kèm lý do |

Ca gộp theo quyết định G-09 (04 §4): ghi "Gộp vào A-AI-0xx" ở cột Sửa đổi.

Cột **Nhãn AI** và **Review AI** chép từ file 03 và file 04 để tiện đối chiếu.

## 1. Domain/BVA

| ID | Nhóm | Nhãn AI | Review AI (loại · mức) | Tham chiếu `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-001 | Domain/BVA | Chắc chắn | `FX` · Thấp | §2; G-09 |  |  |  |
| A-AI-002 | Domain/BVA | Chắc chắn | Không phát hiện vấn đề | §2 |  |  |  |
| A-AI-003 | Domain/BVA | Cần xác minh | Không phát hiện vấn đề | §2 |  |  |  |
| A-AI-004 | Domain/BVA | Cần xác minh | Không phát hiện vấn đề | §2 |  |  |  |
| A-AI-005 | Domain/BVA | Cần xác minh | Không phát hiện vấn đề | §2 |  |  |  |
| A-AI-006 | Domain/BVA | Cần xác minh | Không phát hiện vấn đề | §2 |  |  |  |
| A-AI-007 | Domain/BVA | Chắc chắn | Không phát hiện vấn đề | §2 |  |  |  |
| A-AI-008 | Domain/BVA | Cần xác minh | `NH` · TB | §2 |  |  |  |
| A-AI-009 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-010 | Domain/BVA | Cần xác minh | Không phát hiện vấn đề | §2 |  |  |  |
| A-AI-011 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-012 | Domain/BVA | Cần xác minh | Không phát hiện vấn đề | §2 |  |  |  |
| A-AI-013 | Domain/BVA | Chắc chắn | Không phát hiện vấn đề | §2 |  |  |  |
| A-AI-014 | Domain/BVA | Chắc chắn | `NH`, `CC` · Cao | §2 |  |  |  |
| A-AI-015 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-016 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-017 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-018 | Domain/BVA | Cần xác minh | Không phát hiện vấn đề | §2 |  |  |  |
| A-AI-019 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-020 | Domain/BVA | Exploratory | `CC` · TB | §2; G-08 |  |  |  |
| A-AI-021 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-022 | Domain/BVA | Exploratory | `FX` · TB | §2; G-04, G-08 |  |  |  |
| A-AI-023 | Domain/BVA | Chắc chắn | Không phát hiện vấn đề | §2 |  |  |  |
| A-AI-024 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-025 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-026 | Domain/BVA | Exploratory | `CC` · TB | §2; G-08; §4 (quyết định) |  |  |  |
| A-AI-027 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-028 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-029 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-030 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-031 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-032 | Domain/BVA | Chắc chắn | `FX` · TB | §2 |  |  |  |
| A-AI-033 | Domain/BVA | Chắc chắn | `AS` · TB | §2 |  |  |  |
| A-AI-034 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-035 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-036 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-037 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-038 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 |  |  |  |
| A-AI-039 | Domain/BVA | Exploratory | `AS`, `CC` · TB | §2; G-02, G-03, G-08 |  |  |  |

## 2. State/Data State

| ID | Nhóm | Nhãn AI | Review AI (loại · mức) | Tham chiếu `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-040 | State/Data State | Chắc chắn | Không phát hiện vấn đề | §2; G-09 |  |  |  |
| A-AI-041 | State/Data State | Chắc chắn | `FX`, `AS` · Cao | §2; G-01, G-04, G-07 |  |  |  |
| A-AI-042 | State/Data State | Chắc chắn | `FX` · Thấp | §2 |  |  |  |
| A-AI-043 | State/Data State | Chắc chắn | `FX`, `AS` · TB | §2; G-01, G-04, G-07 |  |  |  |
| A-AI-044 | State/Data State | Chắc chắn | `FX` · TB | §2; G-04 |  |  |  |
| A-AI-045 | State/Data State | Chắc chắn | `AS`, `FX` · Cao | §2; G-01, G-02, G-06 |  |  |  |
| A-AI-046 | State/Data State | Chắc chắn | `AS`, `FX` · Cao | §2; G-01, G-02, G-06 |  |  |  |
| A-AI-047 | State/Data State | Chắc chắn | `FX` · TB | §2; G-04, G-05 |  |  |  |
| A-AI-048 | State/Data State | Chắc chắn | `FX` · Thấp | §2; G-05 |  |  |  |

## 3. Security

| ID | Nhóm | Nhãn AI | Review AI (loại · mức) | Tham chiếu `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-049 | Security | Chắc chắn | `CC`, `AS` · TB | §2; G-09 |  |  |  |
| A-AI-050 | Security | Chắc chắn | `AS` · TB | §2 |  |  |  |
| A-AI-051 | Security | Exploratory | `FX` · TB | §2; G-04, G-08 |  |  |  |
| A-AI-052 | Security | Chắc chắn | Không phát hiện vấn đề | §2 |  |  |  |
| A-AI-053 | Security | Chắc chắn | `AS` · Cao | §2 |  |  |  |
| A-AI-054 | Security | Chắc chắn | `AS` · TB | §2 |  |  |  |
| A-AI-055 | Security | Chắc chắn | `AS` · Thấp | §2; G-02 |  |  |  |
| A-AI-056 | Security | Chắc chắn | `CC`, `AS` · TB | §2 |  |  |  |
| A-AI-057 | Security | Exploratory | `CC` · Thấp | §2; G-08 |  |  |  |
| A-AI-058 | Security | Exploratory | Không phát hiện vấn đề | §2; G-09, G-08 |  |  |  |

## 4. Schema

| ID | Nhóm | Nhãn AI | Review AI (loại · mức) | Tham chiếu `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-059 | Schema | Chắc chắn | `TR` · Thấp | §2; G-09; §4 (gộp Schema) |  |  |  |
| A-AI-060 | Schema | Chắc chắn | `TR` · Thấp | §2; G-09; §4 (gộp Schema) |  |  |  |
| A-AI-061 | Schema | Chắc chắn | `CC` · Thấp | §2; G-09; §4 (gộp Schema) |  |  |  |
| A-AI-062 | Schema | Exploratory | Không phát hiện vấn đề | §2; G-09, G-08; §4 (gộp Schema) |  |  |  |
| A-AI-063 | Schema | Chắc chắn | `AS` · TB | §2 |  |  |  |
| A-AI-064 | Schema | Chắc chắn | `FX` · TB | §2; G-01, G-04 |  |  |  |
| A-AI-065 | Schema | Exploratory | Không phát hiện vấn đề | §2; G-09, G-08; §4 (gộp Schema) |  |  |  |

## 5. Tổng hợp (điền sau khi audit)

| Nhóm | Số ca | VALID | INCOMPLETE | INVALID | Loại / gộp |
| --- | --- | --- | --- | --- | --- |
| Domain/BVA | 39 |  |  |  |  |
| State/Data State | 9 |  |  |  |  |
| Security | 10 |  |  |  |  |
| Schema | 7 |  |  |  |  |
| **Tổng** | **65** |  |  |  |  |

## 6. Điểm AI làm sai / bỏ sót (ghi chú cho AI Critique)

- 
