# Пользователи

[Содержание протокола](../protocol.md)

## Поддержка в TypeScript

| Запрос XML                                                              | Метод `Client`                                  | Успешный ответ XML                                                                      | Результат `Client`                                 | Статус |
| ----------------------------------------------------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------- | :----: |
| [`UserBelongsGroupCheck`](#xml-userbelongsgroupcheck)                   | [`userBelongsGroupCheck`](../../src/client.ts)  | [`CheckResult`](xml-structures.md#xml-checkresult)                                      | `boolean`                                          | ✅      |
| [`UserInfoGet`](#xml-userinfoget)                                       | [`userInfoGet`](../../src/client.ts)            | [`User` (ответ на UserInfoGet)](#xml-user-ответ-на-userinfoget)                         | [`models.UserInfo`](../../src/models/responses.ts) | ✅      |
| [`UserLastSuccessfulLoginInfoGet`](#xml-userlastsuccessfullogininfoget) | —                                               | [`UserLastSuccessfulLoginInfo`](#xml-userlastsuccessfullogininfo)                       | —                                                  | ❌      |
| [`UserLoginHistoryGet`](#xml-userloginhistoryget)                       | —                                               | [`UserLoginInfos`](#xml-userlogininfos)                                                 | —                                                  | ❌      |
| [`UserMenuGet`](#xml-usermenuget)                                       | —                                               | [`UserMenu`](#xml-usermenu)                                                             | —                                                  | ❌      |
| [`UserMenuItemAdd`](#xml-usermenuitemadd)                               | —                                               | [`UserMenuItem` (ответ на UserMenuItemAdd)](#xml-usermenuitem-ответ-на-usermenuitemadd) | —                                                  | ❌      |
| [`UserMenuItemDelete`](#xml-usermenuitemdelete)                         | —                                               | [`Done`](xml-structures.md#xml-done)                                                    | —                                                  | ❌      |
| [`UserMenuItemUpdate`](#xml-usermenuitemupdate)                         | —                                               | [`Done`](xml-structures.md#xml-done)                                                    | —                                                  | ❌      |
| [`UserMenuViewColumnsAdd`](#xml-usermenuviewcolumnsadd)                 | —                                               | [`Done`](xml-structures.md#xml-done)                                                    | —                                                  | ❌      |
| [`UserMenuViewColumnsGet`](#xml-usermenuviewcolumnsget)                 | —                                               | [`Columns` (колонки пункта меню)](#xml-columns-колонки-пункта-меню)                     | —                                                  | ❌      |
| [`UserMenuViewFilterAdd`](#xml-usermenuviewfilteradd)                   | —                                               | [`Done`](xml-structures.md#xml-done)                                                    | —                                                  | ❌      |
| [`UserMenuViewFilterGet`](#xml-usermenuviewfilterget)                   | —                                               | [`Filter` (фильтр пункта меню)](#xml-filter-фильтр-пункта-меню)                         | —                                                  | ❌      |
| [`UserMenuViewTextFilterGet`](#xml-usermenuviewtextfilterget)           | —                                               | [`TextFilter`](#xml-textfilter)                                                         | —                                                  | ❌      |
| [`UserProfilePropertyGet`](#xml-userprofilepropertyget)                 | [`userProfilePropertyGet`](../../src/client.ts) | [`UserProfileProperty`](#xml-userprofileproperty)                                       | `string`                                           | ⚠️     |

## Команды

### `UserBelongsGroupCheck`

Проверяет, входит ли пользователь в группу.

**Запрос**

```xml
<Request>
  <UserBelongsGroupCheck SessionID="session-id" GroupID="text"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                         |
| ------------ | -------- | ---------------- | :-------: | ------------------------------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии.                       |
| `@GroupID`   | `string` | `string`         | `0..1`    | Идентификатор группы, например `ADMIN_GRP`. |

**Успешный ответ**

```xml
<Response>
  <CheckResult Value="text"/>
</Response>
```

Результат проверки.

| XML      | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                                                                           |
| -------- | -------- | ---------------- | :-------: | ------------------------------------------------------------------------------------------------------------- |
| `@Value` | `string` | `boolean`        | `1`       | Результат проверки. Возможные значения зависят от команды. Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-userbelongsgroupcheck) и [ответа](xml-structures.md#xml-checkresult).

### `UserInfoGet`

Возвращает сведения о пользователе.

**Запрос**

```xml
<Request>
  <UserInfoGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <User Name="text" ShortName="text" Properties="text"/>
</Response>
```

| XML           | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                |
| ------------- | -------- | ---------------- | :-------: | -------------------------------------------------- |
| `@Name`       | `string` | `string`         | `1`       | Если значение не задано, передаётся пустая строка. |
| `@ShortName`  | `string` | `string`         | `1`       | Если значение не задано, передаётся пустая строка. |
| `@Properties` | `string` | `string`         | `1`       | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-userinfoget) и [ответа](#xml-user-ответ-на-userinfoget).

### `UserLastSuccessfulLoginInfoGet`

Возвращает сведения о последнем успешном входе.

**Запрос**

```xml
<Request>
  <UserLastSuccessfulLoginInfoGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <UserLastSuccessfulLoginInfo TerminalInfo="text" Time="01/01/2026 00:00:00"/>
</Response>
```

| XML             | Тип XML                          | Кратность | Назначение / формат                                |
| --------------- | -------------------------------- | :-------: | -------------------------------------------------- |
| `@TerminalInfo` | `string`                         | `1`       | Если значение не задано, передаётся пустая строка. |
| `@Time`         | `string` (`dd/MM/yyyy HH:mm:ss`) | `1`       | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-userlastsuccessfullogininfoget) и [ответа](#xml-userlastsuccessfullogininfo).

### `UserLoginHistoryGet`

Возвращает историю входов пользователя.

**Запрос**

```xml
<Request>
  <UserLoginHistoryGet SessionID="session-id" UserSessionID="text"/>
</Request>
```

| XML              | Тип XML  | Кратность | Назначение / формат   |
| ---------------- | -------- | :-------: | --------------------- |
| `@SessionID`     | `string` | `0..1`    | Идентификатор сессии. |
| `@UserSessionID` | `string` | `0..1`    |                       |

**Успешный ответ**

```xml
<Response>
  <UserLoginInfos>
    <UserLoginInfo
      UserSessionID="text" OSUserName="text" TerminalName="text"
      TimeStamp="01/01/2026 00:00:00" LogoffTime="01/01/2026 00:00:00"
      ActionName="text" ReturnCode="text"/>
  </UserLoginInfos>
</Response>
```

| XML             | Тип XML                               | Кратность | Назначение / формат |
| --------------- | ------------------------------------- | :-------: | ------------------- |
| `UserLoginInfo` | [`UserLoginInfo`](#xml-userlogininfo) | `0..*`    |                     |

Поля вложенных элементов: [`UserLoginInfos`](#xml-userlogininfos).

Структура [запроса](#xml-userloginhistoryget) и [ответа](#xml-userlogininfos).

### `UserMenuGet`

Возвращает пользовательское меню.

**Запрос**

```xml
<Request>
  <UserMenuGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <UserMenu>
    <UserMenuItem
      ID="text" Name="text" ClassID="class-id" ViewID="view-id" CollectionID="text"
      Properties="text"/>
  </UserMenu>
</Response>
```

| XML            | Тип XML                                                                         | Кратность | Назначение / формат |
| -------------- | ------------------------------------------------------------------------------- | :-------: | ------------------- |
| `UserMenuItem` | [`UserMenuItem` (описание пункта меню)](#xml-usermenuitem-описание-пункта-меню) | `0..*`    |                     |

Поля вложенных элементов: [`UserMenu`](#xml-usermenu).

Структура [запроса](#xml-usermenuget) и [ответа](#xml-usermenu).

### `UserMenuItemAdd`

Добавляет пункт пользовательского меню.

**Запрос**

```xml
<Request>
  <UserMenuItemAdd
    SessionID="session-id" Name="text" ClassID="class-id" ViewID="view-id"
    CollectionID="text" Properties="text"/>
</Request>
```

| XML             | Тип XML  | Кратность | Назначение / формат          |
| --------------- | -------- | :-------: | ---------------------------- |
| `@SessionID`    | `string` | `0..1`    | Идентификатор сессии.        |
| `@Name`         | `string` | `0..1`    |                              |
| `@ClassID`      | `string` | `0..1`    | Идентификатор класса.        |
| `@ViewID`       | `string` | `0..1`    | Идентификатор представления. |
| `@CollectionID` | `string` | `0..1`    | Идентификатор коллекции.     |
| `@Properties`   | `string` | `0..1`    |                              |

**Успешный ответ**

```xml
<Response>
  <UserMenuItem ID="text"/>
</Response>
```

| XML   | Тип XML  | Кратность | Назначение / формат                                |
| ----- | -------- | :-------: | -------------------------------------------------- |
| `@ID` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-usermenuitemadd) и [ответа](#xml-usermenuitem-ответ-на-usermenuitemadd).

### `UserMenuItemDelete`

Удаляет пункт пользовательского меню.

**Запрос**

```xml
<Request>
  <UserMenuItemDelete SessionID="session-id" ItemID="text"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@ItemID`    | `string` | `0..1`    |                       |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-usermenuitemdelete) и [ответа](xml-structures.md#xml-done).

### `UserMenuItemUpdate`

Обновляет пункт пользовательского меню.

**Запрос**

```xml
<Request>
  <UserMenuItemUpdate
    SessionID="session-id" ItemID="text" Name="text" Properties="text"/>
</Request>
```

| XML           | Тип XML  | Кратность | Назначение / формат   |
| ------------- | -------- | :-------: | --------------------- |
| `@SessionID`  | `string` | `0..1`    | Идентификатор сессии. |
| `@ItemID`     | `string` | `0..1`    |                       |
| `@Name`       | `string` | `0..1`    |                       |
| `@Properties` | `string` | `0..1`    |                       |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-usermenuitemupdate) и [ответа](xml-structures.md#xml-done).

### `UserMenuViewColumnsAdd`

Сохраняет колонки представления для пункта меню.

**Запрос**

```xml
<Request>
  <UserMenuViewColumnsAdd SessionID="session-id" ItemID="text">
    <UserMenuViewColumn Index="1" Properties="text"/>
  </UserMenuViewColumnsAdd>
</Request>
```

| XML                  | Тип XML                                         | Кратность | Назначение / формат   |
| -------------------- | ----------------------------------------------- | :-------: | --------------------- |
| `@SessionID`         | `string`                                        | `0..1`    | Идентификатор сессии. |
| `@ItemID`            | `string`                                        | `0..1`    |                       |
| `UserMenuViewColumn` | [`UserMenuViewColumn`](#xml-usermenuviewcolumn) | `0..*`    |                       |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-usermenuviewcolumnsadd) и [ответа](xml-structures.md#xml-done).

### `UserMenuViewColumnsGet`

Возвращает колонки представления для пункта меню.

**Запрос**

```xml
<Request>
  <UserMenuViewColumnsGet SessionID="session-id" ItemID="text"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@ItemID`    | `string` | `0..1`    |                       |

**Успешный ответ**

```xml
<Response>
  <Columns>
    <Column Index="1" Properties="text"/>
  </Columns>
</Response>
```

| XML      | Тип XML                                         | Кратность | Назначение / формат |
| -------- | ----------------------------------------------- | :-------: | ------------------- |
| `Column` | [`UserMenuViewColumn`](#xml-usermenuviewcolumn) | `0..*`    |                     |

Поля вложенных элементов: [`Columns` (колонки пункта меню)](#xml-columns-колонки-пункта-меню).

Структура [запроса](#xml-usermenuviewcolumnsget) и [ответа](#xml-columns-колонки-пункта-меню).

### `UserMenuViewFilterAdd`

Сохраняет фильтр представления для пункта меню.

**Запрос**

```xml
<Request>
  <UserMenuViewFilterAdd SessionID="session-id" ItemID="text" TextFilter="text">
    <UserMenuViewSimpleFilter
      Index="1" Alias="text" MinCondition="text" MinConditionValue="text"
      MaxCondition="text" MaxConditionValue="text" TextCondition="text"/>
  </UserMenuViewFilterAdd>
</Request>
```

| XML                        | Тип XML                                                                     | Кратность | Назначение / формат   |
| -------------------------- | --------------------------------------------------------------------------- | :-------: | --------------------- |
| `@SessionID`               | `string`                                                                    | `0..1`    | Идентификатор сессии. |
| `@ItemID`                  | `string`                                                                    | `0..1`    |                       |
| `@TextFilter`              | `string`                                                                    | `0..1`    |                       |
| `UserMenuViewSimpleFilter` | [`SimpleFilter` (фильтр пункта меню)](#xml-simplefilter-фильтр-пункта-меню) | `0..*`    |                       |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-usermenuviewfilteradd) и [ответа](xml-structures.md#xml-done).

### `UserMenuViewFilterGet`

Возвращает фильтр представления для пункта меню.

**Запрос**

```xml
<Request>
  <UserMenuViewFilterGet SessionID="session-id" ItemID="text"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@ItemID`    | `string` | `0..1`    |                       |

**Успешный ответ**

```xml
<Response>
  <Filter>
    <SimpleFilter
      Index="1" Alias="text" MinCondition="text" MinConditionValue="text"
      MaxCondition="text" MaxConditionValue="text" TextCondition="text"/>
  </Filter>
</Response>
```

| XML            | Тип XML                                                                     | Кратность | Назначение / формат |
| -------------- | --------------------------------------------------------------------------- | :-------: | ------------------- |
| `SimpleFilter` | [`SimpleFilter` (фильтр пункта меню)](#xml-simplefilter-фильтр-пункта-меню) | `0..*`    |                     |

Поля вложенных элементов: [`Filter` (фильтр пункта меню)](#xml-filter-фильтр-пункта-меню).

Структура [запроса](#xml-usermenuviewfilterget) и [ответа](#xml-filter-фильтр-пункта-меню).

### `UserMenuViewTextFilterGet`

Возвращает текст фильтра представления для пункта меню.

**Запрос**

```xml
<Request>
  <UserMenuViewTextFilterGet SessionID="session-id" ItemID="text"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@ItemID`    | `string` | `0..1`    |                       |

**Успешный ответ**

```xml
<Response>
  <TextFilter Clause="text"/>
</Response>
```

| XML       | Тип XML  | Кратность | Назначение / формат                                |
| --------- | -------- | :-------: | -------------------------------------------------- |
| `@Clause` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-usermenuviewtextfilterget) и [ответа](#xml-textfilter).

### `UserProfilePropertyGet`

Возвращает свойство профиля пользователя.

**Запрос**

```xml
<Request>
  <UserProfilePropertyGet
    SessionID="session-id" PropertyName="text" NoCheckDefaultProfile="true"
    CheckOnlyDefaultProfile="true"/>
</Request>
```

| XML                        | Тип XML                               | Тип в Typescript | Кратность | Назначение / формат                         |
| -------------------------- | ------------------------------------- | ---------------- | :-------: | ------------------------------------------- |
| `@SessionID`               | `string`                              | `string`         | `0..1`    | Идентификатор сессии.                       |
| `@PropertyName`            | `string`                              | `string`         | `0..1`    | Имя свойства, например `SESSIONS_PER_USER`. |
| `@NoCheckDefaultProfile`   | `boolean` (формат зависит от сервера) | —                | `0..1`    |                                             |
| `@CheckOnlyDefaultProfile` | `boolean` (формат зависит от сервера) | —                | `0..1`    |                                             |

**Успешный ответ**

```xml
<Response>
  <UserProfileProperty Value="text"/>
</Response>
```

| XML      | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                |
| -------- | -------- | ---------------- | :-------: | -------------------------------------------------- |
| `@Value` | `string` | `string`         | `1`       | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-userprofilepropertyget) и [ответа](#xml-userprofileproperty).

## XML-структуры

<a name="xml-userbelongsgroupcheck"></a>

### `UserBelongsGroupCheck`

```xml
<UserBelongsGroupCheck SessionID="session-id" GroupID="text"/>
```

Проверяет, входит ли пользователь в группу.

[`xml.UserBelongsGroupCheck`](../../src/xml/requests.ts). Запрос проверки вхождения пользователя в группу.

```ts
export interface UserBelongsGroupCheck {
  "@SessionID": string;
  "@GroupID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                         |
| ------------ | -------- | ---------------- | :-------: | ------------------------------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии.                       |
| `@GroupID`   | `string` | `string`         | `0..1`    | Идентификатор группы, например `ADMIN_GRP`. |

<a name="xml-userinfoget"></a>

### `UserInfoGet`

```xml
<UserInfoGet SessionID="session-id"/>
```

Возвращает сведения о пользователе.

[`xml.UserInfoGet`](../../src/xml/requests.ts). Запрос базовой информации о пользователе.

```ts
export interface UserInfoGet {
  "@SessionID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |

<a name="xml-user-ответ-на-userinfoget"></a>

### `User` (ответ на UserInfoGet)

```xml
<User Name="text" ShortName="text" Properties="text"/>
```

Сведения о пользователе.

[`xml.UserInfo`](../../src/xml/responses.ts). Базовая информация о пользователе.

```ts
export interface UserInfo {
  "@Name": string;
  "@ShortName": string;
  "@Properties": string;
}
```

Для ответа `SystemUserPrivilegedGet` элемент `<User>` имеет другую форму: [`xml.UserPrivileged`](system.md#xml-user-ответ-на-systemuserprivilegedget).

| XML           | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                |
| ------------- | -------- | ---------------- | :-------: | -------------------------------------------------- |
| `@Name`       | `string` | `string`         | `1`       | Если значение не задано, передаётся пустая строка. |
| `@ShortName`  | `string` | `string`         | `1`       | Если значение не задано, передаётся пустая строка. |
| `@Properties` | `string` | `string`         | `1`       | Если значение не задано, передаётся пустая строка. |

<a name="xml-userlastsuccessfullogininfoget"></a>

### `UserLastSuccessfulLoginInfoGet`

```xml
<UserLastSuccessfulLoginInfoGet SessionID="session-id"/>
```

Возвращает сведения о последнем успешном входе.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |

<a name="xml-userlastsuccessfullogininfo"></a>

### `UserLastSuccessfulLoginInfo`

```xml
<UserLastSuccessfulLoginInfo TerminalInfo="text" Time="01/01/2026 00:00:00"/>
```

Отдельного типа в библиотеке нет.

| XML             | Тип XML                          | Кратность | Назначение / формат                                |
| --------------- | -------------------------------- | :-------: | -------------------------------------------------- |
| `@TerminalInfo` | `string`                         | `1`       | Если значение не задано, передаётся пустая строка. |
| `@Time`         | `string` (`dd/MM/yyyy HH:mm:ss`) | `1`       | Если значение не задано, передаётся пустая строка. |

<a name="xml-userloginhistoryget"></a>

### `UserLoginHistoryGet`

```xml
<UserLoginHistoryGet SessionID="session-id" UserSessionID="text"/>
```

Возвращает историю входов пользователя.

Отдельного типа в библиотеке нет.

| XML              | Тип XML  | Кратность | Назначение / формат   |
| ---------------- | -------- | :-------: | --------------------- |
| `@SessionID`     | `string` | `0..1`    | Идентификатор сессии. |
| `@UserSessionID` | `string` | `0..1`    |                       |

<a name="xml-userlogininfos"></a>

### `UserLoginInfos`

```xml
<UserLoginInfos>
  <UserLoginInfo><!-- структура: UserLoginInfo --></UserLoginInfo>
</UserLoginInfos>
```

Отдельного типа в библиотеке нет.

| XML             | Тип XML                               | Кратность | Назначение / формат |
| --------------- | ------------------------------------- | :-------: | ------------------- |
| `UserLoginInfo` | [`UserLoginInfo`](#xml-userlogininfo) | `0..*`    |                     |

<a name="xml-userlogininfo"></a>

### `UserLoginInfo`

```xml
<UserLoginInfo
  UserSessionID="text" OSUserName="text" TerminalName="text"
  TimeStamp="01/01/2026 00:00:00" LogoffTime="01/01/2026 00:00:00" ActionName="text"
  ReturnCode="text"/>
```

Отдельного типа в библиотеке нет.

| XML              | Тип XML                          | Кратность | Назначение / формат                                |
| ---------------- | -------------------------------- | :-------: | -------------------------------------------------- |
| `@UserSessionID` | `string`                         | `1`       | Если значение не задано, передаётся пустая строка. |
| `@OSUserName`    | `string`                         | `1`       | Если значение не задано, передаётся пустая строка. |
| `@TerminalName`  | `string`                         | `1`       | Если значение не задано, передаётся пустая строка. |
| `@TimeStamp`     | `string` (`dd/MM/yyyy HH:mm:ss`) | `1`       | Если значение не задано, передаётся пустая строка. |
| `@LogoffTime`    | `string` (`dd/MM/yyyy HH:mm:ss`) | `1`       | Если значение не задано, передаётся пустая строка. |
| `@ActionName`    | `string`                         | `1`       | Если значение не задано, передаётся пустая строка. |
| `@ReturnCode`    | `string`                         | `1`       | Если значение не задано, передаётся пустая строка. |

<a name="xml-usermenuget"></a>

### `UserMenuGet`

```xml
<UserMenuGet SessionID="session-id"/>
```

Возвращает пользовательское меню.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |

<a name="xml-usermenuitem-описание-пункта-меню"></a>

### `UserMenuItem` (описание пункта меню)

```xml
<UserMenuItem
  ID="text" Name="text" ClassID="class-id" ViewID="view-id" CollectionID="text"
  Properties="text"/>
```

Отдельного типа в библиотеке нет.

| XML             | Тип XML  | Кратность | Назначение / формат                                                      |
| --------------- | -------- | :-------: | ------------------------------------------------------------------------ |
| `@ID`           | `string` | `1`       | Если значение не задано, передаётся пустая строка.                       |
| `@Name`         | `string` | `1`       | Если значение не задано, передаётся пустая строка.                       |
| `@ClassID`      | `string` | `1`       | Идентификатор класса. Если значение не задано, передаётся пустая строка. |
| `@ViewID`       | `string` | `0..1`    | Идентификатор представления.                                             |
| `@CollectionID` | `string` | `0..1`    | Идентификатор коллекции.                                                 |
| `@Properties`   | `string` | `0..1`    |                                                                          |

<a name="xml-usermenuitemadd"></a>

### `UserMenuItemAdd`

```xml
<UserMenuItemAdd
  SessionID="session-id" Name="text" ClassID="class-id" ViewID="view-id"
  CollectionID="text" Properties="text"/>
```

Добавляет пункт пользовательского меню.

Отдельного типа в библиотеке нет.

| XML             | Тип XML  | Кратность | Назначение / формат          |
| --------------- | -------- | :-------: | ---------------------------- |
| `@SessionID`    | `string` | `0..1`    | Идентификатор сессии.        |
| `@Name`         | `string` | `0..1`    |                              |
| `@ClassID`      | `string` | `0..1`    | Идентификатор класса.        |
| `@ViewID`       | `string` | `0..1`    | Идентификатор представления. |
| `@CollectionID` | `string` | `0..1`    | Идентификатор коллекции.     |
| `@Properties`   | `string` | `0..1`    |                              |

<a name="xml-usermenuitem-ответ-на-usermenuitemadd"></a>

### `UserMenuItem` (ответ на UserMenuItemAdd)

```xml
<UserMenuItem ID="text"/>
```

Отдельного типа в библиотеке нет.

| XML   | Тип XML  | Кратность | Назначение / формат                                |
| ----- | -------- | :-------: | -------------------------------------------------- |
| `@ID` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |

<a name="xml-usermenuitemdelete"></a>

### `UserMenuItemDelete`

```xml
<UserMenuItemDelete SessionID="session-id" ItemID="text"/>
```

Удаляет пункт пользовательского меню.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@ItemID`    | `string` | `0..1`    |                       |

<a name="xml-usermenuitemupdate"></a>

### `UserMenuItemUpdate`

```xml
<UserMenuItemUpdate SessionID="session-id" ItemID="text" Name="text" Properties="text"/>
```

Обновляет пункт пользовательского меню.

Отдельного типа в библиотеке нет.

| XML           | Тип XML  | Кратность | Назначение / формат   |
| ------------- | -------- | :-------: | --------------------- |
| `@SessionID`  | `string` | `0..1`    | Идентификатор сессии. |
| `@ItemID`     | `string` | `0..1`    |                       |
| `@Name`       | `string` | `0..1`    |                       |
| `@Properties` | `string` | `0..1`    |                       |

<a name="xml-usermenu"></a>

### `UserMenu`

```xml
<UserMenu>
  <UserMenuItem><!-- структура: UserMenuItem (описание пункта меню) --></UserMenuItem>
</UserMenu>
```

Отдельного типа в библиотеке нет.

| XML            | Тип XML                                                                         | Кратность | Назначение / формат |
| -------------- | ------------------------------------------------------------------------------- | :-------: | ------------------- |
| `UserMenuItem` | [`UserMenuItem` (описание пункта меню)](#xml-usermenuitem-описание-пункта-меню) | `0..*`    |                     |

<a name="xml-usermenuviewcolumn"></a>

### `UserMenuViewColumn`

```xml
<UserMenuViewColumn Index="1" Properties="text"/>
```

Отдельного типа в библиотеке нет.

| XML           | Тип XML  | Кратность | Назначение / формат                                |
| ------------- | -------- | :-------: | -------------------------------------------------- |
| `@Index`      | `int`    | `1`       |                                                    |
| `@Properties` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |

<a name="xml-usermenuviewcolumnsadd"></a>

### `UserMenuViewColumnsAdd`

```xml
<UserMenuViewColumnsAdd SessionID="session-id" ItemID="text">
  <UserMenuViewColumn><!-- структура: UserMenuViewColumn --></UserMenuViewColumn>
</UserMenuViewColumnsAdd>
```

Сохраняет колонки представления для пункта меню.

Отдельного типа в библиотеке нет.

| XML                  | Тип XML                                         | Кратность | Назначение / формат   |
| -------------------- | ----------------------------------------------- | :-------: | --------------------- |
| `@SessionID`         | `string`                                        | `0..1`    | Идентификатор сессии. |
| `@ItemID`            | `string`                                        | `0..1`    |                       |
| `UserMenuViewColumn` | [`UserMenuViewColumn`](#xml-usermenuviewcolumn) | `0..*`    |                       |

<a name="xml-usermenuviewcolumnsget"></a>

### `UserMenuViewColumnsGet`

```xml
<UserMenuViewColumnsGet SessionID="session-id" ItemID="text"/>
```

Возвращает колонки представления для пункта меню.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@ItemID`    | `string` | `0..1`    |                       |

<a name="xml-columns-колонки-пункта-меню"></a>

### `Columns` (колонки пункта меню)

```xml
<Columns>
  <Column><!-- структура: UserMenuViewColumn --></Column>
</Columns>
```

В `xml.ResponseBody` вариант `Columns` использует тип колонок представления
из `ViewColumnsGet`. У колонок пункта меню другой набор атрибутов.

| XML      | Тип XML                                         | Кратность | Назначение / формат |
| -------- | ----------------------------------------------- | :-------: | ------------------- |
| `Column` | [`UserMenuViewColumn`](#xml-usermenuviewcolumn) | `0..*`    |                     |

<a name="xml-simplefilter-фильтр-пункта-меню"></a>

### `SimpleFilter` (фильтр пункта меню)

```xml
<SimpleFilter
  Index="1" Alias="text" MinCondition="text" MinConditionValue="text"
  MaxCondition="text" MaxConditionValue="text" TextCondition="text"/>
```

Отдельного типа в библиотеке нет.

| XML                  | Тип XML  | Кратность | Назначение / формат                                |
| -------------------- | -------- | :-------: | -------------------------------------------------- |
| `@Index`             | `int`    | `1`       |                                                    |
| `@Alias`             | `string` | `1`       | Если значение не задано, передаётся пустая строка. |
| `@MinCondition`      | `string` | `1`       | Если значение не задано, передаётся пустая строка. |
| `@MinConditionValue` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |
| `@MaxCondition`      | `string` | `1`       | Если значение не задано, передаётся пустая строка. |
| `@MaxConditionValue` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |
| `@TextCondition`     | `string` | `0..1`    |                                                    |

<a name="xml-usermenuviewfilteradd"></a>

### `UserMenuViewFilterAdd`

```xml
<UserMenuViewFilterAdd SessionID="session-id" ItemID="text" TextFilter="text">
  <UserMenuViewSimpleFilter><!-- структура: SimpleFilter (фильтр пункта меню) --></UserMenuViewSimpleFilter>
</UserMenuViewFilterAdd>
```

Сохраняет фильтр представления для пункта меню.

Отдельного типа в библиотеке нет.

| XML                        | Тип XML                                                                     | Кратность | Назначение / формат   |
| -------------------------- | --------------------------------------------------------------------------- | :-------: | --------------------- |
| `@SessionID`               | `string`                                                                    | `0..1`    | Идентификатор сессии. |
| `@ItemID`                  | `string`                                                                    | `0..1`    |                       |
| `@TextFilter`              | `string`                                                                    | `0..1`    |                       |
| `UserMenuViewSimpleFilter` | [`SimpleFilter` (фильтр пункта меню)](#xml-simplefilter-фильтр-пункта-меню) | `0..*`    |                       |

<a name="xml-usermenuviewfilterget"></a>

### `UserMenuViewFilterGet`

```xml
<UserMenuViewFilterGet SessionID="session-id" ItemID="text"/>
```

Возвращает фильтр представления для пункта меню.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@ItemID`    | `string` | `0..1`    |                       |

<a name="xml-filter-фильтр-пункта-меню"></a>

### `Filter` (фильтр пункта меню)

```xml
<Filter>
  <SimpleFilter><!-- структура: SimpleFilter (фильтр пункта меню) --></SimpleFilter>
</Filter>
```

Отдельного типа в библиотеке нет.

| XML            | Тип XML                                                                     | Кратность | Назначение / формат |
| -------------- | --------------------------------------------------------------------------- | :-------: | ------------------- |
| `SimpleFilter` | [`SimpleFilter` (фильтр пункта меню)](#xml-simplefilter-фильтр-пункта-меню) | `0..*`    |                     |

<a name="xml-usermenuviewtextfilterget"></a>

### `UserMenuViewTextFilterGet`

```xml
<UserMenuViewTextFilterGet SessionID="session-id" ItemID="text"/>
```

Возвращает текст фильтра представления для пункта меню.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@ItemID`    | `string` | `0..1`    |                       |

<a name="xml-textfilter"></a>

### `TextFilter`

```xml
<TextFilter Clause="text"/>
```

Отдельного типа в библиотеке нет.

| XML       | Тип XML  | Кратность | Назначение / формат                                |
| --------- | -------- | :-------: | -------------------------------------------------- |
| `@Clause` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |

<a name="xml-userprofilepropertyget"></a>

### `UserProfilePropertyGet`

```xml
<UserProfilePropertyGet
  SessionID="session-id" PropertyName="text" NoCheckDefaultProfile="true"
  CheckOnlyDefaultProfile="true"/>
```

Возвращает свойство профиля пользователя.

[`xml.UserProfilePropertyGet`](../../src/xml/requests.ts). Запрос свойства профиля пользователя.

```ts
export interface UserProfilePropertyGet {
  "@SessionID": string;
  "@PropertyName": string;
}
```

| XML                        | Тип XML                               | Тип в Typescript | Кратность | Назначение / формат                         |
| -------------------------- | ------------------------------------- | ---------------- | :-------: | ------------------------------------------- |
| `@SessionID`               | `string`                              | `string`         | `0..1`    | Идентификатор сессии.                       |
| `@PropertyName`            | `string`                              | `string`         | `0..1`    | Имя свойства, например `SESSIONS_PER_USER`. |
| `@NoCheckDefaultProfile`   | `boolean` (формат зависит от сервера) | —                | `0..1`    |                                             |
| `@CheckOnlyDefaultProfile` | `boolean` (формат зависит от сервера) | —                | `0..1`    |                                             |

<a name="xml-userprofileproperty"></a>

### `UserProfileProperty`

```xml
<UserProfileProperty Value="text"/>
```

[`xml.UserProfileProperty`](../../src/xml/responses.ts). Значение свойства профиля пользователя.

```ts
export interface UserProfileProperty {
  "@Value": string;
}
```

| XML      | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                |
| -------- | -------- | ---------------- | :-------: | -------------------------------------------------- |
| `@Value` | `string` | `string`         | `1`       | Если значение не задано, передаётся пустая строка. |
