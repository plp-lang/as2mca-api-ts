# Вспомогательные типы TypeScript

[Содержание протокола](../protocol.md)

Эти типы описывают значения полей и не образуют самостоятельных команд или ответов.

## `ValidateType`

[`xml.ValidateType`](../../src/xml/requests.ts) задаёт тип события в запросе `MethodValidate`.

```ts
export type ValidateType = "VALIDATE";
```

## `MethodType`

[`xml.MethodType`](../../src/xml/responses.ts). Тип операции.

```ts
export type MethodType = "C" | "G" | "M" | "R" | "S" | "Y" | "O" | "P";
```

`C` — конструктор, `G` — списочная операция, `M` — простая операция,
`R` — отчёт, `S` — групповая операция, `Y` — деструктор, `O` — выбор, `P` — печать.

## `ReferenceType`

[`xml.ReferenceType`](../../src/xml/responses.ts). Тип ссылки.

```ts
export type ReferenceType = "D" | "T" | "R";
```

`D` — `default`, `T` — `table of`, `R` — `ref`.

## `Direction`

[`xml.Direction`](../../src/xml/responses.ts). Направление параметра.

```ts
export type Direction = "D" | "I" | "B" | "O";
```

`D` — `default`, `I` — `in`, `B` — `in out`, `O` — `out`.

## `ControlType`

[`xml.ControlType`](../../src/xml/responses.ts). Тип элемента формы.

```ts
export type ControlType =
  | "FORM"
  | "LABEL"
  | "TEXT"
  | "OBJECT"
  | "CHECK"
  | "BUTTON"
  | "SUBFORM"
  | "LINE"
  | "MEMO"
  | "FRAME"
  | "DATE"
  | "VARIANT"
  | "ARRAY"
  | "PANEL";
```

Тип [`models.ControlType`](../../src/models/responses.ts) также допускает
`COMBO`, `NUMBER`, `DEPEND`, `TABBED`, `GRID`, `GRIDCOL` и `TABLE`.

## `ColumnBase`

[`xml.ColumnBase`](../../src/xml/responses.ts). Базовый тип данных колонки.

```ts
export type ColumnBase =
  | "MEMO"
  | "DATE"
  | "STRING"
  | "NUMBER"
  | "BOOLEAN"
  | "REFERENCE"
  | "COLLECTION"
  | "OLE"
  | "NULL"
  | "STATE";
```

## `Align`

[`xml.Align`](../../src/xml/responses.ts). Выравнивание.

```ts
export type Align = "0" | "1" | "2";
```

`0` — по левому краю, `1` — по центру, `2` — по правому краю.

## `Invisible`

[`xml.Invisible`](../../src/xml/responses.ts). Видимость.

```ts
export type Invisible = "0" | "2";
```

`0` означает «видимо», `2` — «скрыто». Тип [`models.Invisible`](../../src/models/responses.ts)
также допускает код `1` (`Connection`).

## `Logging`

[`xml.Logging`](../../src/xml/responses.ts). Логирование.

```ts
export type Logging = "0" | "D";
```

`0` означает, что логирование отключено. Тип [`models.Logging`](../../src/models/responses.ts)
также допускает `1` для включённого логирования.

## `BaseClassID`

[`xml.BaseClassID`](../../src/xml/responses.ts). Тип справочника.

```ts
export type BaseClassID = "STRUCTURE";
```

## `Flags`

В [`xml.Class`](classes-and-types.md#xml-class-описание-класса) и [`models.Class`](../../src/models/responses.ts) флаги хранятся как `string`.
Цифры `0`, `1` и `2` обозначают выключенный, включённый и специальный режим соответственно.
Клиент возвращает строку без проверки длины (25 символов) и диапазона цифр (`0`–`3`).

## Ключи XML-ответа

Типы из [`xml`](../../src/xml/responses.ts) помогают работать с вариантами `ResponseBody`:

| Тип                | Назначение                                                                                                  |
| ------------------ | ----------------------------------------------------------------------------------------------------------- |
| `KeysOfUnion<T>`   | Все ключи вариантов объединения `T`.                                                                        |
| `ResponseKey`      | Имена элементов, предусмотренных типом `ResponseBody`.                                                      |
| `ResponseValue<K>` | Тип содержимого элемента ответа с именем `K`. Например, `ResponseValue<"Session">` имеет тип `xml.Session`. |
