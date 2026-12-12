# Системные операции

[Содержание протокола](../protocol.md)

## Поддержка в TypeScript

| Запрос XML                                                  | Метод `Client`                                    | Успешный ответ XML                                                                      | Результат `Client`                                          | Статус |
| ----------------------------------------------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------- | :----: |
| [`NetworkInformationSet`](#xml-networkinformationset)       | [`networkInformationSet`](../../src/client.ts)    | [`Done`](xml-structures.md#xml-done)                                                    | `void`                                                      |   ⚠️   |
| [`SystemApplicationNameGet`](#xml-systemapplicationnameget) | [`systemApplicationNameGet`](../../src/client.ts) | [`Application`](#xml-application)                                                       | `string`                                                    |   ✅   |
| [`SystemContextGet`](#xml-systemcontextget)                 | [`systemContextGet`](../../src/client.ts)         | [`Attribute`](#xml-attribute)                                                           | `string \| undefined`                                       |   ✅   |
| [`SystemContextInfoGet`](#xml-systemcontextinfoget)         | [`systemContextInfoGet`](../../src/client.ts)     | [`SystemContextInfo`](#xml-systemcontextinfo)                                           | [`models.SystemContextInfo`](../../src/models/responses.ts) |   ✅   |
| [`SystemCoreInfoGet`](#xml-systemcoreinfoget)               | [`systemCoreInfoGet`](../../src/client.ts)        | [`CoreInfo`](#xml-coreinfo)                                                             | [`models.CoreInfo`](../../src/models/responses.ts)          |   ✅   |
| [`SystemDateCheck`](#xml-systemdatecheck)                   | —                                                 | [`CheckResult`](xml-structures.md#xml-checkresult)                                      | —                                                           |   ❌   |
| [`SystemHelpSystemInfoGet`](#xml-systemhelpsysteminfoget)   | [`systemHelpSystemInfoGet`](../../src/client.ts)  | [`HelpSystemInfo`](#xml-helpsysteminfo)                                                 | `number`                                                    |   ✅   |
| [`SystemInfoGet`](#xml-systeminfoget)                       | [`systemInfoGet`](../../src/client.ts)            | [`SystemInfo`](#xml-systeminfo)                                                         | `string \| undefined`                                       |   ✅   |
| [`SystemLegalNoticeGet`](#xml-systemlegalnoticeget)         | —                                                 | [`SystemLegalNotice`](#xml-systemlegalnotice)                                           | —                                                           |   ❌   |
| [`SystemLimitGet`](#xml-systemlimitget)                     | [`systemLimitGet`](../../src/client.ts)           | [`Limit`](#xml-limit)                                                                   | `string`                                                    |   ✅   |
| [`SystemLogWrite`](#xml-systemlogwrite)                     | —                                                 | [`Done`](xml-structures.md#xml-done)                                                    | —                                                           |   ❌   |
| [`SystemMACAddressCheck`](#xml-systemmacaddresscheck)       | —                                                 | [`CheckResult`](xml-structures.md#xml-checkresult)                                      | —                                                           |   ❌   |
| [`SystemMenuGet`](#xml-systemmenuget)                       | —                                                 | [`SystemMenu`](#xml-systemmenu)                                                         | —                                                           |   ❌   |
| [`SystemNetAddressSet`](#xml-systemnetaddressset)           | [`systemNetAddressSet`](../../src/client.ts)      | [`Done`](xml-structures.md#xml-done)                                                    | `void`                                                      |   ✅   |
| [`SystemNewIDGet`](#xml-systemnewidget)                     | —                                                 | [`ID`](#xml-id)                                                                         | —                                                           |   ❌   |
| [`SystemOptionEnabledCheck`](#xml-systemoptionenabledcheck) | [`systemOptionEnabledCheck`](../../src/client.ts) | [`OptionInfo`](#xml-optioninfo)                                                         | `boolean`                                                   |   ✅   |
| [`SystemOptionLimitCheck`](#xml-systemoptionlimitcheck)     | —                                                 | [`CheckResult`](xml-structures.md#xml-checkresult)                                      | —                                                           |   ❌   |
| [`SystemServerVersionGet`](#xml-systemserverversionget)     | [`systemServerVersionGet`](../../src/client.ts)   | [`ServerInfo`](#xml-serverinfo)                                                         | `string`                                                    |   ✅   |
| [`SystemSettingGet`](#xml-systemsettingget)                 | [`systemSettingGet`](../../src/client.ts)         | [`Setting`](#xml-setting)                                                               | `string \| undefined`                                       |   ✅   |
| [`SystemSettingsGet`](#xml-systemsettingsget)               | [`systemSettingsGet`](../../src/client.ts)        | [`Settings`](#xml-settings)                                                             | [`models.Setting[]`](../../src/models/responses.ts)         |   ✅   |
| [`SystemUserPrivilegedGet`](#xml-systemuserprivilegedget)   | [`systemUserPrivilegedGet`](../../src/client.ts)  | [`User` (ответ на SystemUserPrivilegedGet)](#xml-user-ответ-на-systemuserprivilegedget) | `boolean`                                                   |   ✅   |

## Команды

### `NetworkInformationSet`

Передаёт сведения о сетевом окружении клиента.

**Запрос**

```xml
<Request>
  <NetworkInformationSet
    SessionID="session-id" ClientName="text" ClientIP="text" ClientUser="text"
    TerminalServerName="text" TerminalServerIP="text" TerminalServerUser="text"
    ModuleName="text"/>
</Request>
```

| XML                   | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                              |
| --------------------- | -------- | ---------------- | :-------: | ---------------------------------------------------------------- |
| `@SessionID`          | `string` | `string`         |  `0..1`   | Идентификатор сессии.                                            |
| `@ClientName`         | `string` | `string`         |  `0..1`   | Сетевое имя устройства клиента.                                  |
| `@ClientIP`           | `string` | `string`         |  `0..1`   | Локальный IP-адрес клиента.                                      |
| `@ClientUser`         | `string` | `string`         |  `0..1`   | Имя пользователя ОС.                                             |
| `@TerminalServerName` | `string` | —                |  `0..1`   |                                                                  |
| `@TerminalServerIP`   | `string` | —                |  `0..1`   |                                                                  |
| `@TerminalServerUser` | `string` | —                |  `0..1`   |                                                                  |
| `@ModuleName`         | `string` | `string`         |  `0..1`   | Название клиентского приложения, например «ЦФТ - Навигатор 6.0». |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-networkinformationset) и [ответа](xml-structures.md#xml-done).

### `SystemApplicationNameGet`

Возвращает имя приложения.

**Запрос**

```xml
<Request>
  <SystemApplicationNameGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <Application Name="text"/>
</Response>
```

| XML     | Тип XML  | Тип в Typescript | Кратность | Назначение / формат |
| ------- | -------- | ---------------- | :-------: | ------------------- |
| `@Name` | `string` | `string`         |  `0..1`   | Имя приложения.     |

Структура [запроса](#xml-systemapplicationnameget) и [ответа](#xml-application).

### `SystemContextGet`

Возвращает системный контекст.

**Запрос**

```xml
<Request>
  <SystemContextGet SessionID="session-id" Namespace="text" AttributeName="text"/>
</Request>
```

| XML              | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                     |
| ---------------- | -------- | ---------------- | :-------: | --------------------------------------- |
| `@SessionID`     | `string` | `string`         |  `0..1`   | Идентификатор сессии.                   |
| `@Namespace`     | `string` | `string`         |  `0..1`   | Пространство имён, например `SYS_NAME`. |
| `@AttributeName` | `string` | `string`         |  `0..1`   | Имя атрибута, например `SYS_VERSION`.   |

**Успешный ответ**

```xml
<Response>
  <Attribute Value="text"/>
</Response>
```

| XML      | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат |
| -------- | -------- | --------------------- | :-------: | ------------------- |
| `@Value` | `string` | `string \| undefined` |  `0..1`   |                     |

Структура [запроса](#xml-systemcontextget) и [ответа](#xml-attribute).

### `SystemContextInfoGet`

Возвращает сведения о системном контексте.

**Запрос**

```xml
<Request>
  <SystemContextInfoGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <SystemContextInfo SystemDate="text" SystemName="text" SystemInfo="text"/>
</Response>
```

| XML           | Тип XML  | Тип в Typescript | Кратность | Назначение / формат        |
| ------------- | -------- | ---------------- | :-------: | -------------------------- |
| `@SystemDate` | `string` | `string`         |  `0..1`   | Системная дата.            |
| `@SystemName` | `string` | `string`         |  `0..1`   | Системное имя.             |
| `@SystemInfo` | `string` | `string`         |  `0..1`   | Дополнительная информация. |

Структура [запроса](#xml-systemcontextinfoget) и [ответа](#xml-systemcontextinfo).

### `SystemCoreInfoGet`

Возвращает сведения о ядре.

**Запрос**

```xml
<Request>
  <SystemCoreInfoGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <CoreInfo
    Auditor="text" Owner="text" Version="text" Build="text" Revision="text"
    ASVersion="text" ASWARDate="01/01/2026 00:00:00"/>
</Response>
```

| XML          | Тип XML                          | Тип в Typescript | Кратность | Назначение / формат                                |
| ------------ | -------------------------------- | ---------------- | :-------: | -------------------------------------------------- |
| `@Auditor`   | `string`                         | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@Owner`     | `string`                         | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@Version`   | `string`                         | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@Build`     | `string`                         | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@Revision`  | `string`                         | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@ASVersion` | `string`                         | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@ASWARDate` | `string` (`dd/MM/yyyy HH:mm:ss`) | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-systemcoreinfoget) и [ответа](#xml-coreinfo).

### `SystemDateCheck`

Проверяет дату.

**Запрос**

```xml
<Request>
  <SystemDateCheck
    SessionID="session-id" DateFrom="01/01/2026 00:00:00" DateTo="01/01/2026 00:00:00"/>
</Request>
```

| XML          | Тип XML                          | Кратность | Назначение / формат   |
| ------------ | -------------------------------- | :-------: | --------------------- |
| `@SessionID` | `string`                         |  `0..1`   | Идентификатор сессии. |
| `@DateFrom`  | `string` (`dd/MM/yyyy HH:mm:ss`) |  `0..1`   |                       |
| `@DateTo`    | `string` (`dd/MM/yyyy HH:mm:ss`) |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <CheckResult Value="text"/>
</Response>
```

Результат проверки.

| XML      | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                                                                           |
| -------- | -------- | ---------------- | :-------: | ------------------------------------------------------------------------------------------------------------- |
| `@Value` | `string` | —                |    `1`    | Результат проверки. Возможные значения зависят от команды. Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-systemdatecheck) и [ответа](xml-structures.md#xml-checkresult).

### `SystemHelpSystemInfoGet`

Возвращает сведения о справочной системе.

**Запрос**

```xml
<Request>
  <SystemHelpSystemInfoGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <HelpSystemInfo ItemsCount="1"/>
</Response>
```

| XML           | Тип XML | Тип в Typescript | Кратность | Назначение / формат                        |
| ------------- | ------- | ---------------- | :-------: | ------------------------------------------ |
| `@ItemsCount` | `int`   | `number`         |    `1`    | Количество элементов в справочной системе. |

Структура [запроса](#xml-systemhelpsysteminfoget) и [ответа](#xml-helpsysteminfo).

### `SystemInfoGet`

Возвращает системные сведения.

**Запрос**

```xml
<Request>
  <SystemInfoGet SessionID="session-id" ParameterName="text"/>
</Request>
```

| XML              | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                 |
| ---------------- | -------- | ---------------- | :-------: | ----------------------------------- |
| `@SessionID`     | `string` | `string`         |  `0..1`   | Идентификатор сессии.               |
| `@ParameterName` | `string` | `string`         |  `0..1`   | Имя параметра, например `SYS_NAME`. |

**Успешный ответ**

```xml
<Response>
  <SystemInfo Value="text"/>
</Response>
```

| XML      | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат            |
| -------- | -------- | --------------------- | :-------: | ------------------------------ |
| `@Value` | `string` | `string \| undefined` |  `0..1`   | Значение системного параметра. |

Структура [запроса](#xml-systeminfoget) и [ответа](#xml-systeminfo).

### `SystemLegalNoticeGet`

Возвращает юридическое уведомление.

**Запрос**

```xml
<Request>
  <SystemLegalNoticeGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <SystemLegalNotice Value="text"/>
</Response>
```

| XML      | Тип XML  | Кратность | Назначение / формат                                |
| -------- | -------- | :-------: | -------------------------------------------------- |
| `@Value` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-systemlegalnoticeget) и [ответа](#xml-systemlegalnotice).

### `SystemLimitGet`

Возвращает системный лимит.

**Запрос**

```xml
<Request>
  <SystemLimitGet SessionID="session-id" LimitName="text"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат              |
| ------------ | -------- | ---------------- | :-------: | -------------------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии.            |
| `@LimitName` | `string` | `string`         |  `0..1`   | Имя лимита, например `SYS_NAME`. |

**Успешный ответ**

```xml
<Response>
  <Limit Value="text"/>
</Response>
```

| XML      | Тип XML  | Тип в Typescript | Кратность | Назначение / формат         |
| -------- | -------- | ---------------- | :-------: | --------------------------- |
| `@Value` | `string` | `string`         |  `0..1`   | Значение системного лимита. |

Структура [запроса](#xml-systemlimitget) и [ответа](#xml-limit).

### `SystemLogWrite`

Добавляет запись в системный журнал.

**Запрос**

```xml
<Request>
  <SystemLogWrite SessionID="session-id" Topic="text" Text="text" Code="text"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@Topic`     | `string` |  `0..1`   |                       |
| `@Text`      | `string` |  `0..1`   |                       |
| `@Code`      | `string` |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Структура [запроса](#xml-systemlogwrite) и [ответа](xml-structures.md#xml-done).

### `SystemMACAddressCheck`

Проверяет MAC-адрес.

**Запрос**

```xml
<Request>
  <SystemMACAddressCheck SessionID="session-id" MACAddress="text" User="text"/>
</Request>
```

| XML           | Тип XML  | Кратность | Назначение / формат   |
| ------------- | -------- | :-------: | --------------------- |
| `@SessionID`  | `string` |  `0..1`   | Идентификатор сессии. |
| `@MACAddress` | `string` |  `0..1`   |                       |
| `@User`       | `string` |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <CheckResult Value="text"/>
</Response>
```

Результат проверки.

| XML      | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                                                                           |
| -------- | -------- | ---------------- | :-------: | ------------------------------------------------------------------------------------------------------------- |
| `@Value` | `string` | —                |    `1`    | Результат проверки. Возможные значения зависят от команды. Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-systemmacaddresscheck) и [ответа](xml-structures.md#xml-checkresult).

### `SystemMenuGet`

Возвращает системное меню.

**Запрос**

```xml
<Request>
  <SystemMenuGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <SystemMenu>
    <SystemMenuItem
      ItemID="text" ItemName="text" ClassID="class-id" ViewID="view-id"
      MethodID="method-id" ParentID="text"/>
  </SystemMenu>
</Response>
```

| XML              | Тип XML                                 | Кратность | Назначение / формат |
| ---------------- | --------------------------------------- | :-------: | ------------------- |
| `SystemMenuItem` | [`SystemMenuItem`](#xml-systemmenuitem) |  `0..*`   |                     |

Поля вложенных элементов: [`SystemMenu`](#xml-systemmenu).

Структура [запроса](#xml-systemmenuget) и [ответа](#xml-systemmenu).

### `SystemNetAddressSet`

Передаёт серверу сетевой адрес.

**Запрос**

```xml
<Request>
  <SystemNetAddressSet SessionID="session-id" MACAddress="text" IPAddress="text"/>
</Request>
```

| XML           | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                 |
| ------------- | -------- | ---------------- | :-------: | --------------------------------------------------- |
| `@SessionID`  | `string` | `string`         |  `0..1`   | Идентификатор сессии.                               |
| `@MACAddress` | `string` | `string`         |  `0..1`   | MAC-адрес устройства, например `aa:bb:cc:dd:ee:ff`. |
| `@IPAddress`  | `string` | `string`         |  `0..1`   | Локальный IP-адрес клиента.                         |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Структура [запроса](#xml-systemnetaddressset) и [ответа](xml-structures.md#xml-done).

### `SystemNewIDGet`

Возвращает новый идентификатор.

**Запрос**

```xml
<Request>
  <SystemNewIDGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <ID Value="1"/>
</Response>
```

| XML      | Тип XML | Кратность | Назначение / формат |
| -------- | ------- | :-------: | ------------------- |
| `@Value` | `long`  |    `1`    |                     |

Структура [запроса](#xml-systemnewidget) и [ответа](#xml-id).

### `SystemOptionEnabledCheck`

Проверяет, включена ли системная опция.

**Запрос**

```xml
<Request>
  <SystemOptionEnabledCheck SessionID="session-id" OptionName="text"/>
</Request>
```

| XML           | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                       |
| ------------- | -------- | ---------------- | :-------: | ----------------------------------------- |
| `@SessionID`  | `string` | `string`         |  `0..1`   | Идентификатор сессии.                     |
| `@OptionName` | `string` | `string`         |  `0..1`   | Имя опции, например `NAV_SKIN_INTERFACE`. |

**Успешный ответ**

```xml
<Response>
  <OptionInfo Enabled="true"/>
</Response>
```

| XML        | Тип XML                               | Тип в Typescript | Кратность | Назначение / формат       |
| ---------- | ------------------------------------- | ---------------- | :-------: | ------------------------- |
| `@Enabled` | `boolean` (формат зависит от сервера) | `boolean`        |    `1`    | Признак включённой опции. |

Структура [запроса](#xml-systemoptionenabledcheck) и [ответа](#xml-optioninfo).

### `SystemOptionLimitCheck`

Проверяет лимит системной опции.

**Запрос**

```xml
<Request>
  <SystemOptionLimitCheck SessionID="session-id" OptionName="text"/>
</Request>
```

| XML           | Тип XML  | Кратность | Назначение / формат   |
| ------------- | -------- | :-------: | --------------------- |
| `@SessionID`  | `string` |  `0..1`   | Идентификатор сессии. |
| `@OptionName` | `string` |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <CheckResult Value="text"/>
</Response>
```

Результат проверки.

| XML      | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                                                                           |
| -------- | -------- | ---------------- | :-------: | ------------------------------------------------------------------------------------------------------------- |
| `@Value` | `string` | —                |    `1`    | Результат проверки. Возможные значения зависят от команды. Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-systemoptionlimitcheck) и [ответа](xml-structures.md#xml-checkresult).

### `SystemServerVersionGet`

Возвращает версию сервера.

**Запрос**

```xml
<Request>
  <SystemServerVersionGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <ServerInfo Version="text"/>
</Response>
```

| XML        | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                        |
| ---------- | -------- | ---------------- | :-------: | ------------------------------------------ |
| `@Version` | `string` | `string`         |  `0..1`   | Версия базы данных (например, `12.2.0.1`). |

Структура [запроса](#xml-systemserverversionget) и [ответа](#xml-serverinfo).

### `SystemSettingGet`

Возвращает одну системную настройку.

**Запрос**

```xml
<Request>
  <SystemSettingGet SessionID="session-id" Name="text"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                         |
| ------------ | -------- | ---------------- | :-------: | ------------------------------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии.                       |
| `@Name`      | `string` | `string`         |  `0..1`   | Имя настройки, например `SHOW_SYSTEM_MENU`. |

**Успешный ответ**

```xml
<Response>
  <Setting Name="text" Value="text"/>
</Response>
```

| XML      | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат |
| -------- | -------- | --------------------- | :-------: | ------------------- |
| `@Name`  | `string` | —                     |  `0..1`   | Имя настройки.      |
| `@Value` | `string` | `string \| undefined` |  `0..1`   | Значение настройки. |

Структура [запроса](#xml-systemsettingget) и [ответа](#xml-setting).

### `SystemSettingsGet`

Возвращает системные настройки.

**Запрос**

```xml
<Request>
  <SystemSettingsGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <Settings>
    <Setting Name="text" Value="text"/>
  </Settings>
</Response>
```

| XML       | Тип XML                   | Тип в Typescript   | Кратность | Назначение / формат                  |
| --------- | ------------------------- | ------------------ | :-------: | ------------------------------------ |
| `Setting` | [`Setting`](#xml-setting) | `models.Setting[]` |  `0..*`   | Массив настроек (может быть пустым). |

Поля вложенных элементов: [`Settings`](#xml-settings).

Структура [запроса](#xml-systemsettingsget) и [ответа](#xml-settings).

### `SystemUserPrivilegedGet`

Проверяет привилегии пользователя.

**Запрос**

```xml
<Request>
  <SystemUserPrivilegedGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <User IsPrivileged="text"/>
</Response>
```

| XML             | Тип XML  | Тип в Typescript | Кратность | Назначение / формат |
| --------------- | -------- | ---------------- | :-------: | ------------------- |
| `@IsPrivileged` | `string` | `boolean`        |  `0..1`   |                     |

Структура [запроса](#xml-systemuserprivilegedget) и [ответа](#xml-user-ответ-на-systemuserprivilegedget).

## XML-структуры

<a name="xml-networkinformationset"></a>

### `NetworkInformationSet`

```xml
<NetworkInformationSet
  SessionID="session-id" ClientName="text" ClientIP="text" ClientUser="text"
  TerminalServerName="text" TerminalServerIP="text" TerminalServerUser="text"
  ModuleName="text"/>
```

[`xml.NetworkInformationSet`](../../src/xml/requests.ts). Передаёт сведения о сетевом окружении клиента.

```ts
export interface NetworkInformationSet {
  "@SessionID": string;
  "@ClientName": string;
  "@ClientIP": string;
  "@ClientUser": string;
  "@ModuleName": string;
}
```

| XML                   | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                              |
| --------------------- | -------- | ---------------- | :-------: | ---------------------------------------------------------------- |
| `@SessionID`          | `string` | `string`         |  `0..1`   | Идентификатор сессии.                                            |
| `@ClientName`         | `string` | `string`         |  `0..1`   | Сетевое имя устройства клиента.                                  |
| `@ClientIP`           | `string` | `string`         |  `0..1`   | Локальный IP-адрес клиента.                                      |
| `@ClientUser`         | `string` | `string`         |  `0..1`   | Имя пользователя ОС.                                             |
| `@TerminalServerName` | `string` | —                |  `0..1`   |                                                                  |
| `@TerminalServerIP`   | `string` | —                |  `0..1`   |                                                                  |
| `@TerminalServerUser` | `string` | —                |  `0..1`   |                                                                  |
| `@ModuleName`         | `string` | `string`         |  `0..1`   | Название клиентского приложения, например «ЦФТ - Навигатор 6.0». |

<a name="xml-systemapplicationnameget"></a>

### `SystemApplicationNameGet`

```xml
<SystemApplicationNameGet SessionID="session-id"/>
```

Возвращает имя приложения.

[`xml.SystemApplicationNameGet`](../../src/xml/requests.ts). Запрос имени текущего приложения.

```ts
export interface SystemApplicationNameGet {
  "@SessionID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |

<a name="xml-application"></a>

### `Application`

```xml
<Application Name="text"/>
```

[`xml.Application`](../../src/xml/responses.ts). Имя приложения.

```ts
export interface Application {
  "@Name": string;
}
```

| XML     | Тип XML  | Тип в Typescript | Кратность | Назначение / формат |
| ------- | -------- | ---------------- | :-------: | ------------------- |
| `@Name` | `string` | `string`         |  `0..1`   | Имя приложения.     |

<a name="xml-systemcontextget"></a>

### `SystemContextGet`

```xml
<SystemContextGet SessionID="session-id" Namespace="text" AttributeName="text"/>
```

Возвращает системный контекст.

[`xml.SystemContextGet`](../../src/xml/requests.ts). Запрос значения атрибута системного контекста.

```ts
export interface SystemContextGet {
  "@SessionID": string;
  "@Namespace": string;
  "@AttributeName": string;
}
```

| XML              | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                     |
| ---------------- | -------- | ---------------- | :-------: | --------------------------------------- |
| `@SessionID`     | `string` | `string`         |  `0..1`   | Идентификатор сессии.                   |
| `@Namespace`     | `string` | `string`         |  `0..1`   | Пространство имён, например `SYS_NAME`. |
| `@AttributeName` | `string` | `string`         |  `0..1`   | Имя атрибута, например `SYS_VERSION`.   |

<a name="xml-systemcontextinfoget"></a>

### `SystemContextInfoGet`

```xml
<SystemContextInfoGet SessionID="session-id"/>
```

Возвращает сведения о системном контексте.

[`xml.SystemContextInfoGet`](../../src/xml/requests.ts). Запрос информации о системе.

```ts
export interface SystemContextInfoGet {
  "@SessionID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |

<a name="xml-systemcontextinfo"></a>

### `SystemContextInfo`

```xml
<SystemContextInfo SystemDate="text" SystemName="text" SystemInfo="text"/>
```

[`xml.SystemContextInfo`](../../src/xml/responses.ts). Информация о системе.

```ts
export interface SystemContextInfo {
  "@SystemDate": string;
  "@SystemName": string;
  "@SystemInfo": string;
}
```

| XML           | Тип XML  | Тип в Typescript | Кратность | Назначение / формат        |
| ------------- | -------- | ---------------- | :-------: | -------------------------- |
| `@SystemDate` | `string` | `string`         |  `0..1`   | Системная дата.            |
| `@SystemName` | `string` | `string`         |  `0..1`   | Системное имя.             |
| `@SystemInfo` | `string` | `string`         |  `0..1`   | Дополнительная информация. |

<a name="xml-attribute"></a>

### `Attribute`

```xml
<Attribute Value="text"/>
```

[`xml.Attribute`](../../src/xml/responses.ts). Значение атрибута системного контекста.

```ts
export interface Attribute {
  "@Value": string;
}
```

`client.systemContextGet()` возвращает `undefined`, если `@Value` отсутствует или содержит пустую строку.

| XML      | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                     |
| -------- | -------- | --------------------- | :-------: | --------------------------------------- |
| `@Value` | `string` | `string \| undefined` |  `0..1`   | Значение атрибута системного контекста. |

<a name="xml-systemcoreinfoget"></a>

### `SystemCoreInfoGet`

```xml
<SystemCoreInfoGet SessionID="session-id"/>
```

Возвращает сведения о ядре.

[`xml.SystemCoreInfoGet`](../../src/xml/requests.ts). Запрос информации о ядре системы.

```ts
export interface SystemCoreInfoGet {
  "@SessionID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |

<a name="xml-coreinfo"></a>

### `CoreInfo`

```xml
<CoreInfo
  Auditor="text" Owner="text" Version="text" Build="text" Revision="text"
  ASVersion="text" ASWARDate="01/01/2026 00:00:00"/>
```

[`xml.CoreInfo`](../../src/xml/responses.ts). Информация о системе.

```ts
export interface CoreInfo {
  "@Auditor": string;
  "@Owner": string;
  "@Version": string;
  "@Build": string;
  "@Revision": string;
  "@ASVersion": string;
  "@ASWARDate": string;
}
```

| XML          | Тип XML                          | Тип в Typescript | Кратность | Назначение / формат                                |
| ------------ | -------------------------------- | ---------------- | :-------: | -------------------------------------------------- |
| `@Auditor`   | `string`                         | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@Owner`     | `string`                         | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@Version`   | `string`                         | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@Build`     | `string`                         | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@Revision`  | `string`                         | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@ASVersion` | `string`                         | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@ASWARDate` | `string` (`dd/MM/yyyy HH:mm:ss`) | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-systemdatecheck"></a>

### `SystemDateCheck`

```xml
<SystemDateCheck
  SessionID="session-id" DateFrom="01/01/2026 00:00:00" DateTo="01/01/2026 00:00:00"/>
```

Проверяет дату.

Отдельного типа в библиотеке нет.

| XML          | Тип XML                          | Кратность | Назначение / формат   |
| ------------ | -------------------------------- | :-------: | --------------------- |
| `@SessionID` | `string`                         |  `0..1`   | Идентификатор сессии. |
| `@DateFrom`  | `string` (`dd/MM/yyyy HH:mm:ss`) |  `0..1`   |                       |
| `@DateTo`    | `string` (`dd/MM/yyyy HH:mm:ss`) |  `0..1`   |                       |

<a name="xml-systemhelpsysteminfoget"></a>

### `SystemHelpSystemInfoGet`

```xml
<SystemHelpSystemInfoGet SessionID="session-id"/>
```

Возвращает сведения о справочной системе.

[`xml.SystemHelpSystemInfoGet`](../../src/xml/requests.ts). Запрос количества элементов в справочной системе.

```ts
export interface SystemHelpSystemInfoGet {
  "@SessionID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |

<a name="xml-helpsysteminfo"></a>

### `HelpSystemInfo`

```xml
<HelpSystemInfo ItemsCount="1"/>
```

[`xml.HelpSystemInfo`](../../src/xml/responses.ts). Количество элементов в справочной системе.

```ts
export interface HelpSystemInfo {
  "@ItemsCount": string;
}
```

| XML           | Тип XML | Тип в Typescript | Кратность | Назначение / формат                        |
| ------------- | ------- | ---------------- | :-------: | ------------------------------------------ |
| `@ItemsCount` | `int`   | `number`         |    `1`    | Количество элементов в справочной системе. |

<a name="xml-systeminfoget"></a>

### `SystemInfoGet`

```xml
<SystemInfoGet SessionID="session-id" ParameterName="text"/>
```

Возвращает системные сведения.

[`xml.SystemInfoGet`](../../src/xml/requests.ts). Запрос значения системного параметра.

```ts
export interface SystemInfoGet {
  "@SessionID": string;
  "@ParameterName": string;
}
```

| XML              | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                 |
| ---------------- | -------- | ---------------- | :-------: | ----------------------------------- |
| `@SessionID`     | `string` | `string`         |  `0..1`   | Идентификатор сессии.               |
| `@ParameterName` | `string` | `string`         |  `0..1`   | Имя параметра, например `SYS_NAME`. |

<a name="xml-systeminfo"></a>

### `SystemInfo`

```xml
<SystemInfo Value="text"/>
```

[`xml.SystemInfo`](../../src/xml/responses.ts). Значение системного параметра.

```ts
export interface SystemInfo {
  "@Value": string;
}
```

`client.systemInfoGet()` возвращает `undefined`, если `@Value` отсутствует или содержит пустую строку.

| XML      | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат            |
| -------- | -------- | --------------------- | :-------: | ------------------------------ |
| `@Value` | `string` | `string \| undefined` |  `0..1`   | Значение системного параметра. |

<a name="xml-systemlegalnoticeget"></a>

### `SystemLegalNoticeGet`

```xml
<SystemLegalNoticeGet SessionID="session-id"/>
```

Возвращает юридическое уведомление.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |

<a name="xml-systemlegalnotice"></a>

### `SystemLegalNotice`

```xml
<SystemLegalNotice Value="text"/>
```

Отдельного типа в библиотеке нет.

| XML      | Тип XML  | Кратность | Назначение / формат                                |
| -------- | -------- | :-------: | -------------------------------------------------- |
| `@Value` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-systemlimitget"></a>

### `SystemLimitGet`

```xml
<SystemLimitGet SessionID="session-id" LimitName="text"/>
```

Возвращает системный лимит.

[`xml.SystemLimitGet`](../../src/xml/requests.ts). Запрос значения системного ограничения (лимита).

```ts
export interface SystemLimitGet {
  "@SessionID": string;
  "@LimitName": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат              |
| ------------ | -------- | ---------------- | :-------: | -------------------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии.            |
| `@LimitName` | `string` | `string`         |  `0..1`   | Имя лимита, например `SYS_NAME`. |

<a name="xml-limit"></a>

### `Limit`

```xml
<Limit Value="text"/>
```

[`xml.Limit`](../../src/xml/responses.ts). Значение системного ограничения (лимита).

```ts
export interface Limit {
  "@Value": string;
}
```

| XML      | Тип XML  | Тип в Typescript | Кратность | Назначение / формат         |
| -------- | -------- | ---------------- | :-------: | --------------------------- |
| `@Value` | `string` | `string`         |  `0..1`   | Значение системного лимита. |

<a name="xml-systemlogwrite"></a>

### `SystemLogWrite`

```xml
<SystemLogWrite SessionID="session-id" Topic="text" Text="text" Code="text"/>
```

Добавляет запись в системный журнал.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@Topic`     | `string` |  `0..1`   |                       |
| `@Text`      | `string` |  `0..1`   |                       |
| `@Code`      | `string` |  `0..1`   |                       |

<a name="xml-systemmacaddresscheck"></a>

### `SystemMACAddressCheck`

```xml
<SystemMACAddressCheck SessionID="session-id" MACAddress="text" User="text"/>
```

Проверяет MAC-адрес.

Отдельного типа в библиотеке нет.

| XML           | Тип XML  | Кратность | Назначение / формат   |
| ------------- | -------- | :-------: | --------------------- |
| `@SessionID`  | `string` |  `0..1`   | Идентификатор сессии. |
| `@MACAddress` | `string` |  `0..1`   |                       |
| `@User`       | `string` |  `0..1`   |                       |

<a name="xml-systemmenuget"></a>

### `SystemMenuGet`

```xml
<SystemMenuGet SessionID="session-id"/>
```

Возвращает системное меню.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |

<a name="xml-systemmenuitem"></a>

### `SystemMenuItem`

```xml
<SystemMenuItem
  ItemID="text" ItemName="text" ClassID="class-id" ViewID="view-id"
  MethodID="method-id" ParentID="text"/>
```

Отдельного типа в библиотеке нет.

| XML         | Тип XML  | Кратность | Назначение / формат                                |
| ----------- | -------- | :-------: | -------------------------------------------------- |
| `@ItemID`   | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@ItemName` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@ClassID`  | `string` |  `0..1`   | Идентификатор класса.                              |
| `@ViewID`   | `string` |  `0..1`   | Идентификатор представления.                       |
| `@MethodID` | `string` |  `0..1`   | Идентификатор метода.                              |
| `@ParentID` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-systemmenu"></a>

### `SystemMenu`

```xml
<SystemMenu>
  <SystemMenuItem><!-- структура: SystemMenuItem --></SystemMenuItem>
</SystemMenu>
```

Отдельного типа в библиотеке нет.

| XML              | Тип XML                                 | Кратность | Назначение / формат |
| ---------------- | --------------------------------------- | :-------: | ------------------- |
| `SystemMenuItem` | [`SystemMenuItem`](#xml-systemmenuitem) |  `0..*`   |                     |

<a name="xml-systemnetaddressset"></a>

### `SystemNetAddressSet`

```xml
<SystemNetAddressSet SessionID="session-id" MACAddress="text" IPAddress="text"/>
```

Передаёт серверу сетевой адрес.

[`xml.SystemNetAddressSet`](../../src/xml/requests.ts). Установка MAC и IP адресов клиента.

```ts
export interface SystemNetAddressSet {
  "@SessionID": string;
  "@MACAddress": string;
  "@IPAddress": string;
}
```

| XML           | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                 |
| ------------- | -------- | ---------------- | :-------: | --------------------------------------------------- |
| `@SessionID`  | `string` | `string`         |  `0..1`   | Идентификатор сессии.                               |
| `@MACAddress` | `string` | `string`         |  `0..1`   | MAC-адрес устройства, например `aa:bb:cc:dd:ee:ff`. |
| `@IPAddress`  | `string` | `string`         |  `0..1`   | Локальный IP-адрес клиента.                         |

<a name="xml-systemnewidget"></a>

### `SystemNewIDGet`

```xml
<SystemNewIDGet SessionID="session-id"/>
```

Возвращает новый идентификатор.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |

<a name="xml-id"></a>

### `ID`

```xml
<ID Value="1"/>
```

Отдельного типа в библиотеке нет.

| XML      | Тип XML | Кратность | Назначение / формат |
| -------- | ------- | :-------: | ------------------- |
| `@Value` | `long`  |    `1`    |                     |

<a name="xml-systemoptionenabledcheck"></a>

### `SystemOptionEnabledCheck`

```xml
<SystemOptionEnabledCheck SessionID="session-id" OptionName="text"/>
```

Проверяет, включена ли системная опция.

[`xml.SystemOptionEnabledCheck`](../../src/xml/requests.ts). Запрос проверки включения системной опции.

```ts
export interface SystemOptionEnabledCheck {
  "@SessionID": string;
  "@OptionName": string;
}
```

| XML           | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                       |
| ------------- | -------- | ---------------- | :-------: | ----------------------------------------- |
| `@SessionID`  | `string` | `string`         |  `0..1`   | Идентификатор сессии.                     |
| `@OptionName` | `string` | `string`         |  `0..1`   | Имя опции, например `NAV_SKIN_INTERFACE`. |

<a name="xml-optioninfo"></a>

### `OptionInfo`

```xml
<OptionInfo Enabled="true"/>
```

[`xml.OptionInfo`](../../src/xml/responses.ts). Информация о включенности системной опции.

```ts
export interface OptionInfo {
  "@Enabled": string;
}
```

| XML        | Тип XML                               | Тип в Typescript | Кратность | Назначение / формат       |
| ---------- | ------------------------------------- | ---------------- | :-------: | ------------------------- |
| `@Enabled` | `boolean` (формат зависит от сервера) | `boolean`        |    `1`    | Признак включённой опции. |

<a name="xml-systemoptionlimitcheck"></a>

### `SystemOptionLimitCheck`

```xml
<SystemOptionLimitCheck SessionID="session-id" OptionName="text"/>
```

Проверяет лимит системной опции.

Отдельного типа в библиотеке нет.

| XML           | Тип XML  | Кратность | Назначение / формат   |
| ------------- | -------- | :-------: | --------------------- |
| `@SessionID`  | `string` |  `0..1`   | Идентификатор сессии. |
| `@OptionName` | `string` |  `0..1`   |                       |

<a name="xml-systemserverversionget"></a>

### `SystemServerVersionGet`

```xml
<SystemServerVersionGet SessionID="session-id"/>
```

Возвращает версию сервера.

[`xml.SystemServerVersionGet`](../../src/xml/requests.ts). Запрос версии сервера приложений.

```ts
export interface SystemServerVersionGet {
  "@SessionID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |

<a name="xml-serverinfo"></a>

### `ServerInfo`

```xml
<ServerInfo Version="text"/>
```

[`xml.ServerInfo`](../../src/xml/responses.ts). Информация о версии сервера.

```ts
export interface ServerInfo {
  "@Version": string;
}
```

| XML        | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                        |
| ---------- | -------- | ---------------- | :-------: | ------------------------------------------ |
| `@Version` | `string` | `string`         |  `0..1`   | Версия базы данных (например, `12.2.0.1`). |

<a name="xml-setting"></a>

### `Setting`

```xml
<Setting Name="text" Value="text"/>
```

[`xml.Setting`](../../src/xml/responses.ts). Конкретная системная настройка (ключ-значение).

```ts
export interface Setting {
  "@Name": string;
  "@Value"?: string;
}
```

| XML      | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат |
| -------- | -------- | --------------------- | :-------: | ------------------- |
| `@Name`  | `string` | `string`              |  `0..1`   | Имя настройки.      |
| `@Value` | `string` | `string \| undefined` |  `0..1`   | Значение настройки. |

<a name="xml-systemsettingget"></a>

### `SystemSettingGet`

```xml
<SystemSettingGet SessionID="session-id" Name="text"/>
```

Возвращает одну системную настройку.

[`xml.SystemSettingGet`](../../src/xml/requests.ts). Запрос конкретной системной настройки по имени.

```ts
export interface SystemSettingGet {
  "@SessionID": string;
  "@Name": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                         |
| ------------ | -------- | ---------------- | :-------: | ------------------------------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии.                       |
| `@Name`      | `string` | `string`         |  `0..1`   | Имя настройки, например `SHOW_SYSTEM_MENU`. |

<a name="xml-systemsettingsget"></a>

### `SystemSettingsGet`

```xml
<SystemSettingsGet SessionID="session-id"/>
```

Возвращает системные настройки.

[`xml.SystemSettingsGet`](../../src/xml/requests.ts). Запрос всех системных настроек.

```ts
export interface SystemSettingsGet {
  "@SessionID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |

<a name="xml-settings"></a>

### `Settings`

```xml
<Settings>
  <Setting><!-- структура: Setting --></Setting>
</Settings>
```

[`xml.Settings`](../../src/xml/responses.ts). Список системных настроек.

```ts
export interface Settings {
  Setting?: Setting | Setting[];
}
```

| XML       | Тип XML                   | Тип в Typescript   | Кратность | Назначение / формат                  |
| --------- | ------------------------- | ------------------ | :-------: | ------------------------------------ |
| `Setting` | [`Setting`](#xml-setting) | `models.Setting[]` |  `0..*`   | Массив настроек (может быть пустым). |

<a name="xml-systemuserprivilegedget"></a>

### `SystemUserPrivilegedGet`

```xml
<SystemUserPrivilegedGet SessionID="session-id"/>
```

Проверяет привилегии пользователя.

[`xml.SystemUserPrivilegedGet`](../../src/xml/requests.ts). Запрос проверки привилегий пользователя.

```ts
export interface SystemUserPrivilegedGet {
  "@SessionID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |

<a name="xml-user-ответ-на-systemuserprivilegedget"></a>

### `User` (ответ на SystemUserPrivilegedGet)

```xml
<User IsPrivileged="text"/>
```

Признак привилегий пользователя.

[`xml.UserPrivileged`](../../src/xml/responses.ts). Информация о привилегиях пользователя.

```ts
export interface UserPrivileged {
  "@IsPrivileged": string;
}
```

| XML             | Тип XML  | Тип в Typescript | Кратность | Назначение / формат |
| --------------- | -------- | ---------------- | :-------: | ------------------- |
| `@IsPrivileged` | `string` | `boolean`        |  `0..1`   |                     |
