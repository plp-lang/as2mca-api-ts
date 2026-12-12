# Встроенное взаимодействие

[Содержание протокола](../protocol.md)

## Поддержка в TypeScript

| Запрос XML                                                                    | Метод `Client`                                             | Успешный ответ XML                                 | Результат `Client` | Статус |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------- | ------------------ | :----: |
| [`EmbeddedInteractionAvailableCheck`](#xml-embeddedinteractionavailablecheck) | [`embeddedInteractionAvailableCheck`](../../src/client.ts) | [`CheckResult`](xml-structures.md#xml-checkresult) | `string`           | ✅      |
| [`EmbeddedInteractionGet`](#xml-embeddedinteractionget)                       | [`embeddedInteractionGet`](../../src/client.ts)            | [`CheckResult`](xml-structures.md#xml-checkresult) | `string`           | ✅      |
| [`EmbeddedInteractionGetResource`](#xml-embeddedinteractiongetresource)       | [`embeddedInteractionGetResource`](../../src/client.ts)    | [`StreamData`](xml-structures.md#xml-streamdata)   | `string`           | ✅      |
| [`EmbeddedInteractionPost`](#xml-embeddedinteractionpost)                     | [`embeddedInteractionPost`](../../src/client.ts)           | [`Done`](xml-structures.md#xml-done)               | `void`             | ✅      |
| [`EmbeddedInteractionRequiredCheck`](#xml-embeddedinteractionrequiredcheck)   | [`embeddedInteractionRequiredCheck`](../../src/client.ts)  | [`CheckResult`](xml-structures.md#xml-checkresult) | `string`           | ✅      |

## Команды

### `EmbeddedInteractionAvailableCheck`

Проверяет доступность встроенного взаимодействия.

**Запрос**

```xml
<Request>
  <EmbeddedInteractionAvailableCheck SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <CheckResult Value="text"/>
</Response>
```

Результат проверки.

| XML      | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                                                                           |
| -------- | -------- | ---------------- | :-------: | ------------------------------------------------------------------------------------------------------------- |
| `@Value` | `string` | `string`         | `1`       | Результат проверки. Возможные значения зависят от команды. Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-embeddedinteractionavailablecheck) и [ответа](xml-structures.md#xml-checkresult).

### `EmbeddedInteractionGet`

Получает сообщение из WebView-модуля.

**Запрос**

```xml
<Request>
  <EmbeddedInteractionGet SessionID="session-id" Request="text"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                           |
| ------------ | -------- | --------------------- | :-------: | --------------------------------------------- |
| `@SessionID` | `string` | `string`              | `0..1`    | Идентификатор сессии.                         |
| `@Request`   | `string` | `string`              | `0..1`    | Тип запроса к WebView-модулю, например `VER`. |

**Успешный ответ**

```xml
<Response>
  <CheckResult Value="text"/>
</Response>
```

Результат проверки.

| XML      | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                                                                           |
| -------- | -------- | ---------------- | :-------: | ------------------------------------------------------------------------------------------------------------- |
| `@Value` | `string` | `string`         | `1`       | Результат проверки. Возможные значения зависят от команды. Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-embeddedinteractionget) и [ответа](xml-structures.md#xml-checkresult).

### `EmbeddedInteractionGetResource`

Возвращает URL ресурса для встроенного взаимодействия.

**Запрос**

```xml
<Request>
  <EmbeddedInteractionGetResource SessionID="session-id"/>
</Request>
```

| XML                  | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                             |
| -------------------- | -------- | --------------------- | :-------: | ----------------------------------------------- |
| `@SessionID`         | `string` | `string`              | `0..1`    | Идентификатор сессии.                           |
| `@ErrorResponseType` | `string` | `string \| undefined` | `0..1`    | Тип ответа при ошибке.                          |

**Успешный ответ**

```xml
<Response>
  <StreamData URL="text"/>
</Response>
```

URL передачи данных.

| XML    | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                                                              |
| ------ | -------- | ---------------- | :-------: | ------------------------------------------------------------------------------------------------ |
| `@URL` | `string` | `string`         | `1`       | Адрес отдельного запроса для передачи данных. Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-embeddedinteractiongetresource) и [ответа](xml-structures.md#xml-streamdata).

### `EmbeddedInteractionPost`

Отправляет сообщение в WebView-модуль.

**Запрос**

```xml
<Request>
  <EmbeddedInteractionPost SessionID="session-id" Request="text"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                                           |
| ------------ | -------- | --------------------- | :-------: | ------------------------------------------------------------- |
| `@SessionID` | `string` | `string`              | `0..1`    | Идентификатор сессии.                                         |
| `@Request`   | `string` | `string`              | `0..1`    | Тип сообщения для WebView-модуля, например `ExitApplication`. |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-embeddedinteractionpost) и [ответа](xml-structures.md#xml-done).

### `EmbeddedInteractionRequiredCheck`

Проверяет, требуется ли встроенное взаимодействие.

**Запрос**

```xml
<Request>
  <EmbeddedInteractionRequiredCheck SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <CheckResult Value="text"/>
</Response>
```

Результат проверки.

| XML      | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                                                                           |
| -------- | -------- | ---------------- | :-------: | ------------------------------------------------------------------------------------------------------------- |
| `@Value` | `string` | `string`         | `1`       | Результат проверки. Возможные значения зависят от команды. Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-embeddedinteractionrequiredcheck) и [ответа](xml-structures.md#xml-checkresult).

## XML-структуры

<a name="xml-embeddedinteractionavailablecheck"></a>

### `EmbeddedInteractionAvailableCheck`

```xml
<EmbeddedInteractionAvailableCheck SessionID="session-id"/>
```

Проверяет доступность встроенного взаимодействия.

[`xml.EmbeddedInteractionAvailableCheck`](../../src/xml/requests.ts). Запрос доступности встроенного в "ЦФТ - Навигатор" WebView-модуля.

```ts
export interface EmbeddedInteractionAvailableCheck {
  "@SessionID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |

<a name="xml-embeddedinteractionget"></a>

### `EmbeddedInteractionGet`

```xml
<EmbeddedInteractionGet SessionID="session-id" Request="text"/>
```

[`xml.EmbeddedInteractionGet`](../../src/xml/requests.ts). Получает сообщение из WebView-модуля.

```ts
export interface EmbeddedInteractionGet {
  "@SessionID": string;
  "@Request"?: string;
}
```

| XML          | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                           |
| ------------ | -------- | --------------------- | :-------: | --------------------------------------------- |
| `@SessionID` | `string` | `string`              | `0..1`    | Идентификатор сессии.                         |
| `@Request`   | `string` | `string`              | `0..1`    | Тип запроса к WebView-модулю, например `VER`. |

<a name="xml-embeddedinteractiongetresource"></a>

### `EmbeddedInteractionGetResource`

```xml
<EmbeddedInteractionGetResource SessionID="session-id"/>
```

Возвращает URL ресурса для встроенного взаимодействия.

[`xml.EmbeddedInteractionGetResource`](../../src/xml/requests.ts). Запрос URL-адреса ресурса WebView-модуля.

```ts
export interface EmbeddedInteractionGetResource {
  "@SessionID": string;
  "@ErrorResponseType"?: string;
}
```

| XML                  | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                             |
| -------------------- | -------- | --------------------- | :-------: | ----------------------------------------------- |
| `@SessionID`         | `string` | `string`              | `0..1`    | Идентификатор сессии.                           |
| `@ErrorResponseType` | `string` | `string \| undefined` | `0..1`    | Тип ответа при ошибке.                          |

<a name="xml-embeddedinteractionpost"></a>

### `EmbeddedInteractionPost`

```xml
<EmbeddedInteractionPost SessionID="session-id" Request="text"/>
```

[`xml.EmbeddedInteractionPost`](../../src/xml/requests.ts). Отправляет сообщение в WebView-модуль.

```ts
export interface EmbeddedInteractionPost {
  "@SessionID": string;
  "@Request"?: string;
}
```

| XML          | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                                           |
| ------------ | -------- | --------------------- | :-------: | ------------------------------------------------------------- |
| `@SessionID` | `string` | `string`              | `0..1`    | Идентификатор сессии.                                         |
| `@Request`   | `string` | `string`              | `0..1`    | Тип сообщения для WebView-модуля, например `ExitApplication`. |

<a name="xml-embeddedinteractionrequiredcheck"></a>

### `EmbeddedInteractionRequiredCheck`

```xml
<EmbeddedInteractionRequiredCheck SessionID="session-id"/>
```

Проверяет, требуется ли встроенное взаимодействие.

[`xml.EmbeddedInteractionRequiredCheck`](../../src/xml/requests.ts). Запрос на требование WebView-модуля в текущем контексте.

```ts
export interface EmbeddedInteractionRequiredCheck {
  "@SessionID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |
