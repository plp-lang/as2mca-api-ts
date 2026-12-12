# Объекты

[Содержание протокола](../protocol.md)

## Поддержка в TypeScript

| Запрос XML                                                                  | Метод `Client`                                       | Успешный ответ XML                                                                                        | Результат `Client`                                                 | Статус |
| --------------------------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | :----: |
| [`ClassDefaultRequisiteGet`](#xml-classdefaultrequisiteget)                 | —                                                    | [`Result` (ответ на ClassDefaultRequisiteGet)](#xml-result-ответ-на-classdefaultrequisiteget)             | —                                                                  |   ❌   |
| [`ObjectBackwardReferencesGet`](#xml-objectbackwardreferencesget)           | [`objectBackwardReferencesGet`](../../src/client.ts) | [`BackwardReferences`](#xml-backwardreferences)                                                           | [`models.BackwardReference[]`](../../src/models/responses.ts)      |   ⚠️   |
| [`ObjectClassAndArchiveKeyGet`](#xml-objectclassandarchivekeyget)           | [`objectClassAndArchiveKeyGet`](../../src/client.ts) | [`ObjectClassAndArchiveKey`](#xml-objectclassandarchivekey)                                               | [`models.ObjectClassAndArchiveKey`](../../src/models/responses.ts) |   ✅   |
| [`ObjectClassGet`](#xml-objectclassget)                                     | —                                                    | [`ObjectClass`](#xml-objectclass)                                                                         | —                                                                  |   ❌   |
| [`ObjectDefaultRequisiteValueGet`](#xml-objectdefaultrequisitevalueget)     | —                                                    | [`Result` (ответ на ObjectDefaultRequisiteValueGet)](#xml-result-ответ-на-objectdefaultrequisitevalueget) | —                                                                  |   ❌   |
| [`ObjectEditValidate`](#xml-objecteditvalidate)                             | —                                                    | [`Object` (ответ на ObjectEditValidate)](#xml-object-ответ-на-objecteditvalidate)                         | —                                                                  |   ❌   |
| [`ObjectLockInformationGet` (запрос)](#xml-objectlockinformationget-запрос) | —                                                    | [`ObjectLockInformationGet` (ответ)](#xml-objectlockinformationget-ответ)                                 | —                                                                  |   ❌   |
| [`ObjectRequisiteValueGet`](#xml-objectrequisitevalueget)                   | —                                                    | [`Result` (ответ на ObjectRequisiteValueGet)](#xml-result-ответ-на-objectrequisitevalueget)               | —                                                                  |   ❌   |
| [`ObjectStatesHistoryGet`](#xml-objectstateshistoryget)                     | —                                                    | [`StatesHistory`](#xml-stateshistory)                                                                     | —                                                                  |   ❌   |
| [`ObjectValuesHistoryGet`](#xml-objectvalueshistoryget)                     | —                                                    | [`ValuesHistory`](#xml-valueshistory)                                                                     | —                                                                  |   ❌   |
| [`ObjectsLock`](#xml-objectslock)                                           | [`objectsLock`](../../src/client.ts)                 | [`LockResult`](#xml-lockresult)                                                                           | `string \| undefined`                                              |   ✅   |
| [`ObjectsRelock`](#xml-objectsrelock)                                       | —                                                    | [`Done`](xml-structures.md#xml-done)                                                                      | —                                                                  |   ❌   |
| [`ObjectsUnlock`](#xml-objectsunlock)                                       | [`objectsUnlock`](../../src/client.ts)               | [`Done`](xml-structures.md#xml-done)                                                                      | `void`                                                             |   ✅   |

## Команды

### `ClassDefaultRequisiteGet`

Возвращает реквизит класса по умолчанию.

**Запрос**

```xml
<Request>
  <ClassDefaultRequisiteGet SessionID="session-id" ClassID="class-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@ClassID`   | `string` |  `0..1`   | Идентификатор класса. |

**Успешный ответ**

```xml
<Response>
  <Result Value="text"/>
</Response>
```

| XML      | Тип XML  | Кратность | Назначение / формат                                |
| -------- | -------- | :-------: | -------------------------------------------------- |
| `@Value` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-classdefaultrequisiteget) и [ответа](#xml-result-ответ-на-classdefaultrequisiteget).

### `ObjectBackwardReferencesGet`

Возвращает ссылки других объектов на указанный объект.

**Запрос**

```xml
<Request>
  <ObjectBackwardReferencesGet
    SessionID="session-id" ObjectID="object-id" ClassID="class-id"
    ReferenceClassID="text"/>
</Request>
```

| XML                 | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                 |
| ------------------- | -------- | ---------------- | :-------: | --------------------------------------------------- |
| `@SessionID`        | `string` | `string`         |  `0..1`   | Идентификатор сессии.                               |
| `@ObjectID`         | `string` | `number`         |  `0..1`   | Идентификатор объекта.                              |
| `@ClassID`          | `string` | `string`         |  `0..1`   | Короткое имя класса, к которому принадлежит объект. |
| `@ReferenceClassID` | `string` | —                |  `0..1`   |                                                     |

**Успешный ответ**

```xml
<Response>
  <BackwardReferences>
    <BackwardReference ClassID="class-id" ClassName="text" Qual="text" QualName="text"/>
  </BackwardReferences>
</Response>
```

| XML                 | Тип XML                                       | Тип в Typescript             | Кратность | Назначение / формат                         |
| ------------------- | --------------------------------------------- | ---------------------------- | :-------: | ------------------------------------------- |
| `BackwardReference` | [`BackwardReference`](#xml-backwardreference) | `models.BackwardReference[]` |  `0..*`   | Массив обратных ссылок (может быть пустым). |

Поля вложенных элементов: [`BackwardReferences`](#xml-backwardreferences).

Структура [запроса](#xml-objectbackwardreferencesget) и [ответа](#xml-backwardreferences).

### `ObjectClassAndArchiveKeyGet`

Возвращает класс объекта и его архивный ключ.

**Запрос**

```xml
<Request>
  <ObjectClassAndArchiveKeyGet
    SessionID="session-id" ObjectID="object-id" BaseClassID="text"/>
</Request>
```

| XML            | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                |
| -------------- | -------- | ---------------- | :-------: | -------------------------------------------------- |
| `@SessionID`   | `string` | `string`         |  `0..1`   | Идентификатор сессии.                              |
| `@ObjectID`    | `string` | `number`         |  `0..1`   | Идентификатор объекта.                             |
| `@BaseClassID` | `string` | `string`         |  `0..1`   | Короткое имя базового класса, например `DOCUMENT`. |

**Успешный ответ**

```xml
<Response>
  <ObjectClassAndArchiveKey ClassID="class-id" ArchiveKey="text"/>
</Response>
```

| XML           | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат   |
| ------------- | -------- | --------------------- | :-------: | --------------------- |
| `@ClassID`    | `string` | `string \| undefined` |  `0..1`   | Идентификатор класса. |
| `@ArchiveKey` | `string` | `string \| undefined` |  `0..1`   | Ключ архива.          |

Структура [запроса](#xml-objectclassandarchivekeyget) и [ответа](#xml-objectclassandarchivekey).

### `ObjectClassGet`

Возвращает класс объекта.

**Запрос**

```xml
<Request>
  <ObjectClassGet SessionID="session-id" ObjectID="object-id" BaseClassID="text"/>
</Request>
```

| XML            | Тип XML  | Кратность | Назначение / формат            |
| -------------- | -------- | :-------: | ------------------------------ |
| `@SessionID`   | `string` |  `0..1`   | Идентификатор сессии.          |
| `@ObjectID`    | `string` |  `0..1`   | Идентификатор объекта.         |
| `@BaseClassID` | `string` |  `0..1`   | Идентификатор базового класса. |

**Успешный ответ**

```xml
<Response>
  <ObjectClass ID="text"/>
</Response>
```

| XML   | Тип XML  | Кратность | Назначение / формат                                |
| ----- | -------- | :-------: | -------------------------------------------------- |
| `@ID` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-objectclassget) и [ответа](#xml-objectclass).

### `ObjectDefaultRequisiteValueGet`

Возвращает значение реквизита объекта по умолчанию.

**Запрос**

```xml
<Request>
  <ObjectDefaultRequisiteValueGet
    SessionID="session-id" ObjectID="object-id" ClassID="class-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат    |
| ------------ | -------- | :-------: | ---------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии.  |
| `@ObjectID`  | `string` |  `0..1`   | Идентификатор объекта. |
| `@ClassID`   | `string` |  `0..1`   | Идентификатор класса.  |

**Успешный ответ**

```xml
<Response>
  <Result Value="text"/>
</Response>
```

| XML      | Тип XML  | Кратность | Назначение / формат                                |
| -------- | -------- | :-------: | -------------------------------------------------- |
| `@Value` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-objectdefaultrequisitevalueget) и [ответа](#xml-result-ответ-на-objectdefaultrequisitevalueget).

### `ObjectEditValidate`

Проверяет возможность редактирования объекта.

**Запрос**

```xml
<Request>
  <ObjectEditValidate
    SessionID="session-id" ClassID="class-id" Qual="text" Data="text"
    ObjectID="object-id" CollectionID="text" DoCommit="true"/>
</Request>
```

| XML             | Тип XML                               | Кратность | Назначение / формат      |
| --------------- | ------------------------------------- | :-------: | ------------------------ |
| `@SessionID`    | `string`                              |  `0..1`   | Идентификатор сессии.    |
| `@ClassID`      | `string`                              |  `0..1`   | Идентификатор класса.    |
| `@Qual`         | `string`                              |  `0..1`   |                          |
| `@Data`         | `string`                              |  `0..1`   |                          |
| `@ObjectID`     | `string`                              |  `0..1`   | Идентификатор объекта.   |
| `@CollectionID` | `string`                              |  `0..1`   | Идентификатор коллекции. |
| `@DoCommit`     | `boolean` (формат зависит от сервера) |  `0..1`   |                          |

**Успешный ответ**

```xml
<Response>
  <Object ID="text" ClassID="class-id"/>
</Response>
```

| XML        | Тип XML  | Кратность | Назначение / формат   |
| ---------- | -------- | :-------: | --------------------- |
| `@ID`      | `string` |  `0..1`   |                       |
| `@ClassID` | `string` |  `0..1`   | Идентификатор класса. |

Структура [запроса](#xml-objecteditvalidate) и [ответа](#xml-object-ответ-на-objecteditvalidate).

### `ObjectLockInformationGet`

Возвращает сведения о блокировке объекта.

**Запрос**

```xml
<Request>
  <ObjectLockInformationGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <ObjectLockInformationGet
    LockInfoIsUsed="true" LockInfo="text" BlockedObjectID="text"
    BlockedObjectType="text" BlockedObjectClassID="text" BlockingTime="text"
    SessionID="session-id" UserSessionID="text" OSUser="text" OracleUser="text"
    LockOpenUser="text"/>
</Response>
```

| XML                     | Тип XML                               | Кратность | Назначение / формат                                                      |
| ----------------------- | ------------------------------------- | :-------: | ------------------------------------------------------------------------ |
| `@LockInfoIsUsed`       | `boolean` (формат зависит от сервера) |    `1`    |                                                                          |
| `@LockInfo`             | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@BlockedObjectID`      | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@BlockedObjectType`    | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@BlockedObjectClassID` | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@BlockingTime`         | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@SessionID`            | `string`                              |    `1`    | Идентификатор сессии. Если значение не задано, передаётся пустая строка. |
| `@UserSessionID`        | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@OSUser`               | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@OracleUser`           | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@LockOpenUser`         | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |

Структура [запроса](#xml-objectlockinformationget-запрос) и [ответа](#xml-objectlockinformationget-ответ).

### `ObjectRequisiteValueGet`

Возвращает значение реквизита объекта.

**Запрос**

```xml
<Request>
  <ObjectRequisiteValueGet
    SessionID="session-id" ObjectID="object-id" Qualificator="text" ClassID="class-id"
    MethodID="method-id" ReferenceQualificator="text" ReferenceClassID="text"
    ReferenceMethodID="text" DateValue="true"/>
</Request>
```

| XML                      | Тип XML                               | Кратность | Назначение / формат    |
| ------------------------ | ------------------------------------- | :-------: | ---------------------- |
| `@SessionID`             | `string`                              |  `0..1`   | Идентификатор сессии.  |
| `@ObjectID`              | `string`                              |  `0..1`   | Идентификатор объекта. |
| `@Qualificator`          | `string`                              |  `0..1`   |                        |
| `@ClassID`               | `string`                              |  `0..1`   | Идентификатор класса.  |
| `@MethodID`              | `string`                              |  `0..1`   | Идентификатор метода.  |
| `@ReferenceQualificator` | `string`                              |  `0..1`   |                        |
| `@ReferenceClassID`      | `string`                              |  `0..1`   |                        |
| `@ReferenceMethodID`     | `string`                              |  `0..1`   |                        |
| `@DateValue`             | `boolean` (формат зависит от сервера) |  `0..1`   |                        |

**Успешный ответ**

```xml
<Response>
  <Result Value="text"/>
</Response>
```

| XML      | Тип XML  | Кратность | Назначение / формат                                |
| -------- | -------- | :-------: | -------------------------------------------------- |
| `@Value` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-objectrequisitevalueget) и [ответа](#xml-result-ответ-на-objectrequisitevalueget).

### `ObjectStatesHistoryGet`

Возвращает историю состояний объекта.

**Запрос**

```xml
<Request>
  <ObjectStatesHistoryGet
    SessionID="session-id" ObjectID="object-id" ClassID="class-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат    |
| ------------ | -------- | :-------: | ---------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии.  |
| `@ObjectID`  | `string` |  `0..1`   | Идентификатор объекта. |
| `@ClassID`   | `string` |  `0..1`   | Идентификатор класса.  |

**Успешный ответ**

```xml
<Response>
  <StatesHistory>
    <StatesHistoryItem
      Time="01/01/2026 00:00:00" StateName="text" UserName="text" UserID="text"/>
  </StatesHistory>
</Response>
```

| XML                 | Тип XML                                       | Кратность | Назначение / формат |
| ------------------- | --------------------------------------------- | :-------: | ------------------- |
| `StatesHistoryItem` | [`StatesHistoryItem`](#xml-stateshistoryitem) |  `0..*`   |                     |

Поля вложенных элементов: [`StatesHistory`](#xml-stateshistory).

Структура [запроса](#xml-objectstateshistoryget) и [ответа](#xml-stateshistory).

### `ObjectValuesHistoryGet`

Возвращает историю значений объекта.

**Запрос**

```xml
<Request>
  <ObjectValuesHistoryGet
    SessionID="session-id" ObjectID="object-id" Qual="text" ClassID="class-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат    |
| ------------ | -------- | :-------: | ---------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии.  |
| `@ObjectID`  | `string` |  `0..1`   | Идентификатор объекта. |
| `@Qual`      | `string` |  `0..1`   |                        |
| `@ClassID`   | `string` |  `0..1`   | Идентификатор класса.  |

**Успешный ответ**

```xml
<Response>
  <ValuesHistory>
    <ValuesHistoryItem
      Time="01/01/2026 00:00:00" Value="text" UserName="text" UserID="text"/>
  </ValuesHistory>
</Response>
```

| XML                 | Тип XML                                       | Кратность | Назначение / формат |
| ------------------- | --------------------------------------------- | :-------: | ------------------- |
| `ValuesHistoryItem` | [`ValuesHistoryItem`](#xml-valueshistoryitem) |  `0..*`   |                     |

Поля вложенных элементов: [`ValuesHistory`](#xml-valueshistory).

Структура [запроса](#xml-objectvalueshistoryget) и [ответа](#xml-valueshistory).

### `ObjectsLock`

Блокирует объекты.

**Запрос**

```xml
<Request>
  <ObjectsLock SessionID="session-id">
    <Object ID="text" ClassID="class-id"/>
  </ObjectsLock>
</Request>
```

| XML          | Тип XML                                                               | Тип в Typescript  | Кратность | Назначение / формат                          |
| ------------ | --------------------------------------------------------------------- | ----------------- | :-------: | -------------------------------------------- |
| `@SessionID` | `string`                                                              | `string`          |  `0..1`   | Идентификатор сессии.                        |
| `Object`     | [`Object` (объект для блокировки)](#xml-object-объект-для-блокировки) | `models.Object[]` |  `0..*`   | Объекты для блокировки (один или несколько). |

**Успешный ответ**

```xml
<Response>
  <LockResult Message="text"/>
</Response>
```

| XML        | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                               |
| ---------- | -------- | --------------------- | :-------: | ------------------------------------------------- |
| `@Message` | `string` | `string \| undefined` |  `0..1`   | Сообщение об ошибке (если блокировка не удалась). |

Структура [запроса](#xml-objectslock) и [ответа](#xml-lockresult).

### `ObjectsRelock`

Повторно блокирует объекты.

**Запрос**

```xml
<Request>
  <ObjectsRelock
    SessionID="session-id" MethodID="method-id" ClassID="class-id" Self="1" Info="text">
    <Object ID="text" ClassID="class-id"/>
  </ObjectsRelock>
</Request>
```

| XML          | Тип XML                                                               | Кратность | Назначение / формат   |
| ------------ | --------------------------------------------------------------------- | :-------: | --------------------- |
| `@SessionID` | `string`                                                              |  `0..1`   | Идентификатор сессии. |
| `Object`     | [`Object` (объект для блокировки)](#xml-object-объект-для-блокировки) |  `0..*`   |                       |
| `@MethodID`  | `string`                                                              |  `0..1`   | Идентификатор метода. |
| `@ClassID`   | `string`                                                              |  `0..1`   | Идентификатор класса. |
| `@Self`      | `int`                                                                 |    `1`    |                       |
| `@Info`      | `string`                                                              |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Структура [запроса](#xml-objectsrelock) и [ответа](xml-structures.md#xml-done).

### `ObjectsUnlock`

Снимает блокировку с объектов.

**Запрос**

```xml
<Request>
  <ObjectsUnlock SessionID="session-id" ClearAllLocks="true"/>
</Request>
```

| XML              | Тип XML                               | Тип в Typescript       | Кратность | Назначение / формат                                                               |
| ---------------- | ------------------------------------- | ---------------------- | :-------: | --------------------------------------------------------------------------------- |
| `@SessionID`     | `string`                              | `string`               |  `0..1`   | Идентификатор сессии.                                                             |
| `@ClearAllLocks` | `boolean` (формат зависит от сервера) | `boolean \| undefined` |  `0..1`   | `true` снимает блокировки всех сессий; `false` снимает блокировки текущей сессии. |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Структура [запроса](#xml-objectsunlock) и [ответа](xml-structures.md#xml-done).

## XML-структуры

<a name="xml-backwardreference"></a>

### `BackwardReference`

```xml
<BackwardReference ClassID="class-id" ClassName="text" Qual="text" QualName="text"/>
```

[`xml.BackwardReference`](../../src/xml/responses.ts). Обратная ссылка на экземпляр.

```ts
export interface BackwardReference {
  "@ClassID": string;
  "@ClassName": string;
  "@Qual": string;
  "@QualName": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@ClassID`   | `string` | `string`         |  `0..1`   | Идентификатор класса. |
| `@ClassName` | `string` | `string`         |  `0..1`   | Полное имя ТБП.       |
| `@Qual`      | `string` | `string`         |  `0..1`   | Квалификатор.         |
| `@QualName`  | `string` | `string`         |  `0..1`   | Имя квалификатора.    |

<a name="xml-classdefaultrequisiteget"></a>

### `ClassDefaultRequisiteGet`

```xml
<ClassDefaultRequisiteGet SessionID="session-id" ClassID="class-id"/>
```

Возвращает реквизит класса по умолчанию.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@ClassID`   | `string` |  `0..1`   | Идентификатор класса. |

<a name="xml-result-ответ-на-classdefaultrequisiteget"></a>

### `Result` (ответ на ClassDefaultRequisiteGet)

```xml
<Result Value="text"/>
```

Отдельного типа в библиотеке нет.

| XML      | Тип XML  | Кратность | Назначение / формат                                |
| -------- | -------- | :-------: | -------------------------------------------------- |
| `@Value` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-lockresult"></a>

### `LockResult`

```xml
<LockResult Message="text"/>
```

[`xml.LockResult`](../../src/xml/responses.ts). Результат блокировки экземпляра.

```ts
export interface LockResult {
  "@Message"?: string;
}
```

| XML        | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                               |
| ---------- | -------- | --------------------- | :-------: | ------------------------------------------------- |
| `@Message` | `string` | `string \| undefined` |  `0..1`   | Сообщение об ошибке (если блокировка не удалась). |

<a name="xml-objectbackwardreferencesget"></a>

### `ObjectBackwardReferencesGet`

```xml
<ObjectBackwardReferencesGet
  SessionID="session-id" ObjectID="object-id" ClassID="class-id"
  ReferenceClassID="text"/>
```

Возвращает ссылки других объектов на указанный объект.

[`xml.ObjectBackwardReferencesGet`](../../src/xml/requests.ts). Запрос обратных ссылок на экземпляр.

```ts
export interface ObjectBackwardReferencesGet {
  "@SessionID": string;
  "@ObjectID": number;
  "@ClassID": string;
}
```

| XML                 | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                 |
| ------------------- | -------- | ---------------- | :-------: | --------------------------------------------------- |
| `@SessionID`        | `string` | `string`         |  `0..1`   | Идентификатор сессии.                               |
| `@ObjectID`         | `string` | `number`         |  `0..1`   | Идентификатор объекта.                              |
| `@ClassID`          | `string` | `string`         |  `0..1`   | Короткое имя класса, к которому принадлежит объект. |
| `@ReferenceClassID` | `string` | —                |  `0..1`   |                                                     |

<a name="xml-backwardreferences"></a>

### `BackwardReferences`

```xml
<BackwardReferences>
  <BackwardReference><!-- структура: BackwardReference --></BackwardReference>
</BackwardReferences>
```

[`xml.BackwardReferences`](../../src/xml/responses.ts). Список обратных ссылок.

```ts
export interface BackwardReferences {
  BackwardReference?: BackwardReference | BackwardReference[];
}
```

| XML                 | Тип XML                                       | Тип в Typescript             | Кратность | Назначение / формат                         |
| ------------------- | --------------------------------------------- | ---------------------------- | :-------: | ------------------------------------------- |
| `BackwardReference` | [`BackwardReference`](#xml-backwardreference) | `models.BackwardReference[]` |  `0..*`   | Массив обратных ссылок (может быть пустым). |

<a name="xml-objectclassandarchivekeyget"></a>

### `ObjectClassAndArchiveKeyGet`

```xml
<ObjectClassAndArchiveKeyGet
  SessionID="session-id" ObjectID="object-id" BaseClassID="text"/>
```

Возвращает класс объекта и его архивный ключ.

[`xml.ObjectClassAndArchiveKeyGet`](../../src/xml/requests.ts). Запрос ТБП и ключа архива для экземпляра.

```ts
export interface ObjectClassAndArchiveKeyGet {
  "@SessionID": string;
  "@ObjectID": number;
  "@BaseClassID": string;
}
```

| XML            | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                |
| -------------- | -------- | ---------------- | :-------: | -------------------------------------------------- |
| `@SessionID`   | `string` | `string`         |  `0..1`   | Идентификатор сессии.                              |
| `@ObjectID`    | `string` | `number`         |  `0..1`   | Идентификатор объекта.                             |
| `@BaseClassID` | `string` | `string`         |  `0..1`   | Короткое имя базового класса, например `DOCUMENT`. |

<a name="xml-objectclassandarchivekey"></a>

### `ObjectClassAndArchiveKey`

```xml
<ObjectClassAndArchiveKey ClassID="class-id" ArchiveKey="text"/>
```

[`xml.ObjectClassAndArchiveKey`](../../src/xml/responses.ts). Идентификатор ТБП и ключ архива экземпляра.

```ts
export interface ObjectClassAndArchiveKey {
  "@ClassID"?: string;
  "@ArchiveKey"?: string;
}
```

| XML           | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат   |
| ------------- | -------- | --------------------- | :-------: | --------------------- |
| `@ClassID`    | `string` | `string \| undefined` |  `0..1`   | Идентификатор класса. |
| `@ArchiveKey` | `string` | `string \| undefined` |  `0..1`   | Ключ архива.          |

<a name="xml-objectclassget"></a>

### `ObjectClassGet`

```xml
<ObjectClassGet SessionID="session-id" ObjectID="object-id" BaseClassID="text"/>
```

Возвращает класс объекта.

Отдельного типа в библиотеке нет.

| XML            | Тип XML  | Кратность | Назначение / формат            |
| -------------- | -------- | :-------: | ------------------------------ |
| `@SessionID`   | `string` |  `0..1`   | Идентификатор сессии.          |
| `@ObjectID`    | `string` |  `0..1`   | Идентификатор объекта.         |
| `@BaseClassID` | `string` |  `0..1`   | Идентификатор базового класса. |

<a name="xml-objectclass"></a>

### `ObjectClass`

```xml
<ObjectClass ID="text"/>
```

Отдельного типа в библиотеке нет.

| XML   | Тип XML  | Кратность | Назначение / формат                                |
| ----- | -------- | :-------: | -------------------------------------------------- |
| `@ID` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-objectdefaultrequisitevalueget"></a>

### `ObjectDefaultRequisiteValueGet`

```xml
<ObjectDefaultRequisiteValueGet
  SessionID="session-id" ObjectID="object-id" ClassID="class-id"/>
```

Возвращает значение реквизита объекта по умолчанию.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат    |
| ------------ | -------- | :-------: | ---------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии.  |
| `@ObjectID`  | `string` |  `0..1`   | Идентификатор объекта. |
| `@ClassID`   | `string` |  `0..1`   | Идентификатор класса.  |

<a name="xml-result-ответ-на-objectdefaultrequisitevalueget"></a>

### `Result` (ответ на ObjectDefaultRequisiteValueGet)

```xml
<Result Value="text"/>
```

Отдельного типа в библиотеке нет.

| XML      | Тип XML  | Кратность | Назначение / формат                                |
| -------- | -------- | :-------: | -------------------------------------------------- |
| `@Value` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-objecteditvalidate"></a>

### `ObjectEditValidate`

```xml
<ObjectEditValidate
  SessionID="session-id" ClassID="class-id" Qual="text" Data="text"
  ObjectID="object-id" CollectionID="text" DoCommit="true"/>
```

Проверяет возможность редактирования объекта.

Отдельного типа в библиотеке нет.

| XML             | Тип XML                               | Кратность | Назначение / формат      |
| --------------- | ------------------------------------- | :-------: | ------------------------ |
| `@SessionID`    | `string`                              |  `0..1`   | Идентификатор сессии.    |
| `@ClassID`      | `string`                              |  `0..1`   | Идентификатор класса.    |
| `@Qual`         | `string`                              |  `0..1`   |                          |
| `@Data`         | `string`                              |  `0..1`   |                          |
| `@ObjectID`     | `string`                              |  `0..1`   | Идентификатор объекта.   |
| `@CollectionID` | `string`                              |  `0..1`   | Идентификатор коллекции. |
| `@DoCommit`     | `boolean` (формат зависит от сервера) |  `0..1`   |                          |

<a name="xml-object-ответ-на-objecteditvalidate"></a>

### `Object` (ответ на ObjectEditValidate)

```xml
<Object ID="text" ClassID="class-id"/>
```

Отдельного типа в библиотеке нет.

| XML        | Тип XML  | Кратность | Назначение / формат   |
| ---------- | -------- | :-------: | --------------------- |
| `@ID`      | `string` |  `0..1`   |                       |
| `@ClassID` | `string` |  `0..1`   | Идентификатор класса. |

<a name="xml-object-объект-для-блокировки"></a>

### `Object` (объект для блокировки)

```xml
<Object ID="text" ClassID="class-id"/>
```

[`xml.Object`](../../src/xml/requests.ts). Описание экземпляра для блокировки.

```ts
export interface Object {
  "@ID": string;
  "@ClassID": string;
}
```

| XML        | Тип XML  | Тип в Typescript | Кратность | Назначение / формат       |
| ---------- | -------- | ---------------- | :-------: | ------------------------- |
| `@ID`      | `string` | `string`         |  `0..1`   | Идентификатор экземпляра. |
| `@ClassID` | `string` | `string`         |  `0..1`   | Идентификатор класса.     |

<a name="xml-objectlockinformationget-запрос"></a>

### `ObjectLockInformationGet` (запрос)

```xml
<ObjectLockInformationGet SessionID="session-id"/>
```

Возвращает сведения о блокировке объекта.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |

<a name="xml-objectlockinformationget-ответ"></a>

### `ObjectLockInformationGet` (ответ)

```xml
<ObjectLockInformationGet
  LockInfoIsUsed="true" LockInfo="text" BlockedObjectID="text"
  BlockedObjectType="text" BlockedObjectClassID="text" BlockingTime="text"
  SessionID="session-id" UserSessionID="text" OSUser="text" OracleUser="text"
  LockOpenUser="text"/>
```

Отдельного типа в библиотеке нет.

| XML                     | Тип XML                               | Кратность | Назначение / формат                                                      |
| ----------------------- | ------------------------------------- | :-------: | ------------------------------------------------------------------------ |
| `@LockInfoIsUsed`       | `boolean` (формат зависит от сервера) |    `1`    |                                                                          |
| `@LockInfo`             | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@BlockedObjectID`      | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@BlockedObjectType`    | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@BlockedObjectClassID` | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@BlockingTime`         | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@SessionID`            | `string`                              |    `1`    | Идентификатор сессии. Если значение не задано, передаётся пустая строка. |
| `@UserSessionID`        | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@OSUser`               | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@OracleUser`           | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@LockOpenUser`         | `string`                              |    `1`    | Если значение не задано, передаётся пустая строка.                       |

<a name="xml-objectrequisitevalueget"></a>

### `ObjectRequisiteValueGet`

```xml
<ObjectRequisiteValueGet
  SessionID="session-id" ObjectID="object-id" Qualificator="text" ClassID="class-id"
  MethodID="method-id" ReferenceQualificator="text" ReferenceClassID="text"
  ReferenceMethodID="text" DateValue="true"/>
```

Возвращает значение реквизита объекта.

Отдельного типа в библиотеке нет.

| XML                      | Тип XML                               | Кратность | Назначение / формат    |
| ------------------------ | ------------------------------------- | :-------: | ---------------------- |
| `@SessionID`             | `string`                              |  `0..1`   | Идентификатор сессии.  |
| `@ObjectID`              | `string`                              |  `0..1`   | Идентификатор объекта. |
| `@Qualificator`          | `string`                              |  `0..1`   |                        |
| `@ClassID`               | `string`                              |  `0..1`   | Идентификатор класса.  |
| `@MethodID`              | `string`                              |  `0..1`   | Идентификатор метода.  |
| `@ReferenceQualificator` | `string`                              |  `0..1`   |                        |
| `@ReferenceClassID`      | `string`                              |  `0..1`   |                        |
| `@ReferenceMethodID`     | `string`                              |  `0..1`   |                        |
| `@DateValue`             | `boolean` (формат зависит от сервера) |  `0..1`   |                        |

<a name="xml-result-ответ-на-objectrequisitevalueget"></a>

### `Result` (ответ на ObjectRequisiteValueGet)

```xml
<Result Value="text"/>
```

Отдельного типа в библиотеке нет.

| XML      | Тип XML  | Кратность | Назначение / формат                                |
| -------- | -------- | :-------: | -------------------------------------------------- |
| `@Value` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-objectstateshistoryget"></a>

### `ObjectStatesHistoryGet`

```xml
<ObjectStatesHistoryGet SessionID="session-id" ObjectID="object-id" ClassID="class-id"/>
```

Возвращает историю состояний объекта.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат    |
| ------------ | -------- | :-------: | ---------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии.  |
| `@ObjectID`  | `string` |  `0..1`   | Идентификатор объекта. |
| `@ClassID`   | `string` |  `0..1`   | Идентификатор класса.  |

<a name="xml-stateshistory"></a>

### `StatesHistory`

```xml
<StatesHistory>
  <StatesHistoryItem><!-- структура: StatesHistoryItem --></StatesHistoryItem>
</StatesHistory>
```

Отдельного типа в библиотеке нет.

| XML                 | Тип XML                                       | Кратность | Назначение / формат |
| ------------------- | --------------------------------------------- | :-------: | ------------------- |
| `StatesHistoryItem` | [`StatesHistoryItem`](#xml-stateshistoryitem) |  `0..*`   |                     |

<a name="xml-stateshistoryitem"></a>

### `StatesHistoryItem`

```xml
<StatesHistoryItem
  Time="01/01/2026 00:00:00" StateName="text" UserName="text" UserID="text"/>
```

Отдельного типа в библиотеке нет.

| XML          | Тип XML                          | Кратность | Назначение / формат                                |
| ------------ | -------------------------------- | :-------: | -------------------------------------------------- |
| `@Time`      | `string` (`dd/MM/yyyy HH:mm:ss`) |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@StateName` | `string`                         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@UserName`  | `string`                         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@UserID`    | `string`                         |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-objectvalueshistoryget"></a>

### `ObjectValuesHistoryGet`

```xml
<ObjectValuesHistoryGet
  SessionID="session-id" ObjectID="object-id" Qual="text" ClassID="class-id"/>
```

Возвращает историю значений объекта.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат    |
| ------------ | -------- | :-------: | ---------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии.  |
| `@ObjectID`  | `string` |  `0..1`   | Идентификатор объекта. |
| `@Qual`      | `string` |  `0..1`   |                        |
| `@ClassID`   | `string` |  `0..1`   | Идентификатор класса.  |

<a name="xml-valueshistory"></a>

### `ValuesHistory`

```xml
<ValuesHistory>
  <ValuesHistoryItem><!-- структура: ValuesHistoryItem --></ValuesHistoryItem>
</ValuesHistory>
```

Отдельного типа в библиотеке нет.

| XML                 | Тип XML                                       | Кратность | Назначение / формат |
| ------------------- | --------------------------------------------- | :-------: | ------------------- |
| `ValuesHistoryItem` | [`ValuesHistoryItem`](#xml-valueshistoryitem) |  `0..*`   |                     |

<a name="xml-valueshistoryitem"></a>

### `ValuesHistoryItem`

```xml
<ValuesHistoryItem
  Time="01/01/2026 00:00:00" Value="text" UserName="text" UserID="text"/>
```

Отдельного типа в библиотеке нет.

| XML         | Тип XML                          | Кратность | Назначение / формат                                |
| ----------- | -------------------------------- | :-------: | -------------------------------------------------- |
| `@Time`     | `string` (`dd/MM/yyyy HH:mm:ss`) |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@Value`    | `string`                         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@UserName` | `string`                         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@UserID`   | `string`                         |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-objectslock"></a>

### `ObjectsLock`

```xml
<ObjectsLock SessionID="session-id">
  <Object><!-- структура: Object (объект для блокировки) --></Object>
</ObjectsLock>
```

Блокирует объекты.

[`xml.ObjectsLock`](../../src/xml/requests.ts). Запрос на блокировку одного или нескольких экземпляров.

```ts
export interface ObjectsLock {
  "@SessionID": string;
  Object: Object | Object[];
}
```

| XML          | Тип XML                                                               | Тип в Typescript  | Кратность | Назначение / формат                          |
| ------------ | --------------------------------------------------------------------- | ----------------- | :-------: | -------------------------------------------- |
| `@SessionID` | `string`                                                              | `string`          |  `0..1`   | Идентификатор сессии.                        |
| `Object`     | [`Object` (объект для блокировки)](#xml-object-объект-для-блокировки) | `models.Object[]` |  `0..*`   | Объекты для блокировки (один или несколько). |

<a name="xml-objectsrelock"></a>

### `ObjectsRelock`

```xml
<ObjectsRelock
  SessionID="session-id" MethodID="method-id" ClassID="class-id" Self="1" Info="text">
  <Object><!-- структура: Object (объект для блокировки) --></Object>
</ObjectsRelock>
```

Повторно блокирует объекты.

Отдельного типа в библиотеке нет.

| XML          | Тип XML                                                               | Кратность | Назначение / формат   |
| ------------ | --------------------------------------------------------------------- | :-------: | --------------------- |
| `@SessionID` | `string`                                                              |  `0..1`   | Идентификатор сессии. |
| `Object`     | [`Object` (объект для блокировки)](#xml-object-объект-для-блокировки) |  `0..*`   |                       |
| `@MethodID`  | `string`                                                              |  `0..1`   | Идентификатор метода. |
| `@ClassID`   | `string`                                                              |  `0..1`   | Идентификатор класса. |
| `@Self`      | `int`                                                                 |    `1`    |                       |
| `@Info`      | `string`                                                              |  `0..1`   |                       |

<a name="xml-objectsunlock"></a>

### `ObjectsUnlock`

```xml
<ObjectsUnlock SessionID="session-id" ClearAllLocks="true"/>
```

Снимает блокировку с объектов.

[`xml.ObjectsUnlock`](../../src/xml/requests.ts). Запрос на разблокировку экземпляров.

```ts
export interface ObjectsUnlock {
  "@SessionID": string;
  "@ClearAllLocks": boolean;
}
```

| XML              | Тип XML                               | Тип в Typescript       | Кратность | Назначение / формат                                                               |
| ---------------- | ------------------------------------- | ---------------------- | :-------: | --------------------------------------------------------------------------------- |
| `@SessionID`     | `string`                              | `string`               |  `0..1`   | Идентификатор сессии.                                                             |
| `@ClearAllLocks` | `boolean` (формат зависит от сервера) | `boolean \| undefined` |  `0..1`   | `true` снимает блокировки всех сессий; `false` снимает блокировки текущей сессии. |
