# Классы, типы и справочники

[Содержание протокола](../protocol.md)

## Поддержка в TypeScript

| Запрос XML                                                        | Метод `Client`                                      | Успешный ответ XML                                      | Результат `Client`                                             | Статус |
| ----------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------- | -------------------------------------------------------------- | :----: |
| [`ClassAttributesGet`](#xml-classattributesget)                   | —                                                   | [`ClassAttributes`](#xml-classattributes)               | —                                                              | ❌      |
| [`ClassChildrenGet`](#xml-classchildrenget)                       | [`classChildrenGet`](../../src/client.ts)           | [`ChildClasses`](#xml-childclasses)                     | [`models.ChildClass[]`](../../src/models/responses.ts)         | ✅      |
| [`ClassGet`](#xml-classget)                                       | [`classGet`](../../src/client.ts)                   | [`Class` (описание класса)](#xml-class-описание-класса) | [`models.Class`](../../src/models/responses.ts) `\| undefined` | ⚠️     |
| [`ClassNeedCollectionIDCheck`](#xml-classneedcollectionidcheck)   | [`classNeedCollectionIdCheck`](../../src/client.ts) | [`CheckResult`](xml-structures.md#xml-checkresult)      | `boolean`                                                      | ⚠️     |
| [`ClassStatesGet`](#xml-classstatesget)                           | [`classStatesGet`](../../src/client.ts)             | [`States`](#xml-states)                                 | [`models.State[]`](../../src/models/responses.ts)              | ✅      |
| [`ClassTransitionsGet`](#xml-classtransitionsget)                 | [`classTransitionsGet`](../../src/client.ts)        | [`Transitions`](#xml-transitions)                       | [`models.Transition[]`](../../src/models/responses.ts)         | ✅      |
| [`ClassesGet`](#xml-classesget)                                   | [`classesGet`](../../src/client.ts)                 | [`Classes`](#xml-classes)                               | [`models.Class[]`](../../src/models/responses.ts)              | ⚠️     |
| [`ClassesBelongHierarchyCheck`](#xml-classesbelonghierarchycheck) | —                                                   | [`CheckResult`](xml-structures.md#xml-checkresult)      | —                                                              | ❌      |
| [`GuidesGet`](#xml-guidesget)                                     | [`guidesGet`](../../src/client.ts)                  | [`Guides`](#xml-guides)                                 | [`models.Class[]`](../../src/models/responses.ts)              | ⚠️     |
| [`GuidesGroupsGet`](#xml-guidesgroupsget)                         | [`guidesGroupsGet`](../../src/client.ts)            | [`GuidesGroups`](#xml-guidesgroups)                     | [`models.GuidesGroup[]`](../../src/models/responses.ts)        | ✅      |
| [`TypeValidatorScriptGet`](#xml-typevalidatorscriptget)           | —                                                   | [`TypeValidatorScript`](#xml-typevalidatorscript)       | —                                                              | ❌      |
| [`TypesGet`](#xml-typesget)                                       | [`typesGet`](../../src/client.ts)                   | [`Types`](#xml-types)                                   | [`models.Class[]`](../../src/models/responses.ts)              | ⚠️     |

## Команды

### `ClassAttributesGet`

Возвращает атрибуты класса.

**Запрос**

```xml
<Request>
  <ClassAttributesGet SessionID="session-id" ClassID="class-id" CheckParents="true"/>
</Request>
```

| XML             | Тип XML                               | Кратность | Назначение / формат   |
| --------------- | ------------------------------------- | :-------: | --------------------- |
| `@SessionID`    | `string`                              | `0..1`    | Идентификатор сессии. |
| `@ClassID`      | `string`                              | `0..1`    | Идентификатор класса. |
| `@CheckParents` | `boolean` (формат зависит от сервера) | `0..1`    |                       |

**Успешный ответ**

```xml
<Response>
  <ClassAttributes>
    <ClassAttribute ID="text" ClassID="class-id"/>
  </ClassAttributes>
</Response>
```

| XML              | Тип XML                                 | Кратность | Назначение / формат |
| ---------------- | --------------------------------------- | :-------: | ------------------- |
| `ClassAttribute` | [`ClassAttribute`](#xml-classattribute) | `0..*`    |                     |

Поля вложенных элементов: [`ClassAttributes`](#xml-classattributes).

Структура [запроса](#xml-classattributesget) и [ответа](#xml-classattributes).

### `ClassChildrenGet`

Возвращает дочерние классы.

**Запрос**

```xml
<Request>
  <ClassChildrenGet SessionID="session-id" ClassID="class-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                |
| ------------ | -------- | ---------------- | :-------: | ---------------------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии.              |
| `@ClassID`   | `string` | `string`         | `0..1`    | Короткое имя родительского класса. |

**Успешный ответ**

```xml
<Response>
  <ChildClasses>
    <ChildClass ID="text"/>
  </ChildClasses>
</Response>
```

| XML          | Тип XML                         | Тип в Typescript                          | Кратность | Назначение / формат |
| ------------ | ------------------------------- | ----------------------------------------- | :-------: | ------------------- |
| `ChildClass` | [`ChildClass`](#xml-childclass) | `models.ChildClass[]`                     | `0..*`    | Массив дочерних классов (может быть пустым). |

Поля вложенных элементов: [`ChildClasses`](#xml-childclasses).

Структура [запроса](#xml-classchildrenget) и [ответа](#xml-childclasses).

### `ClassGet`

Возвращает описание класса.

**Запрос**

```xml
<Request>
  <ClassGet SessionID="session-id" ClassID="class-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |
| `@ClassID`   | `string` | `string`         | `0..1`    | Короткое имя класса.  |

**Успешный ответ**

```xml
<Response>
  <Class
    ID="text" Name="text" BaseClassID="text" TargetClassID="text"
    TargetClassViewID="text" ValidatorID="text" EntityID="text" MenuCaption="text"
    IsKernelType="text" ClassInterface="text" PadStyle="text" PadChar="text"
    MinValue="text" MaxValue="text" DefaultValue="text" InputMask="text" PadLength="1"
    DataSize="1" DataPrecision="1" DataPrecisionMin="1" IsAccessible="text"
    Properties="text" Flags="text"/>
</Response>
```

| XML                  | Тип XML  | Тип в Typescript       | Кратность | Назначение / формат                                                               |
| -------------------- | -------- | ---------------------- | :-------: | --------------------------------------------------------------------------------- |
| `@ID`                | `string` | `string`               | `1`       | Если значение не задано, передаётся пустая строка.                                |
| `@Name`              | `string` | `string`               | `1`       | Если значение не задано, передаётся пустая строка.                                |
| `@BaseClassID`       | `string` | `models.BaseClassID`   | `1`       | Идентификатор базового класса. Если значение не задано, передаётся пустая строка. |
| `@TargetClassID`     | `string` | —                      | `0..1`    | Идентификатор целевого класса.                                                    |
| `@TargetClassViewID` | `string` | —                      | `0..1`    |                                                                                   |
| `@ValidatorID`       | `string` | —                      | `0..1`    |                                                                                   |
| `@EntityID`          | `string` | `string`               | `0..1`    |                                                                                   |
| `@MenuCaption`       | `string` | `string \| undefined`  | `0..1`    |                                                                                   |
| `@IsKernelType`      | `string` | `boolean`              | `0..1`    |                                                                                   |
| `@ClassInterface`    | `string` | `string`               | `0..1`    |                                                                                   |
| `@PadStyle`          | `string` | —                      | `0..1`    |                                                                                   |
| `@PadChar`           | `string` | —                      | `0..1`    |                                                                                   |
| `@MinValue`          | `string` | —                      | `0..1`    |                                                                                   |
| `@MaxValue`          | `string` | —                      | `0..1`    |                                                                                   |
| `@DefaultValue`      | `string` | —                      | `0..1`    |                                                                                   |
| `@InputMask`         | `string` | —                      | `0..1`    |                                                                                   |
| `@PadLength`         | `int`    | `string \| undefined`  | `0..1`    |                                                                                   |
| `@DataSize`          | `int`    | `string \| undefined`  | `0..1`    |                                                                                   |
| `@DataPrecision`     | `int`    | `string \| undefined`  | `0..1`    |                                                                                   |
| `@DataPrecisionMin`  | `int`    | —                      | `0..1`    |                                                                                   |
| `@IsAccessible`      | `string` | `boolean \| undefined` | `0..1`    |                                                                                   |
| `@Properties`        | `string` | `string \| undefined`  | `0..1`    |                                                                                   |
| `@Flags`             | `string` | `string`               | `0..1`    |                                                                                   |

Структура [запроса](#xml-classget) и [ответа](#xml-class-описание-класса).

### `ClassNeedCollectionIDCheck`

Проверяет, нужен ли идентификатор коллекции для класса.

**Запрос**

```xml
<Request>
  <ClassNeedCollectionIDCheck
    SessionID="session-id" ClassID="class-id" CheckChilds="text"/>
</Request>
```

| XML            | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| -------------- | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID`   | `string` | `string`         | `0..1`    | Идентификатор сессии. |
| `@ClassID`     | `string` | `string`         | `0..1`    | Короткое имя класса.  |
| `@CheckChilds` | `string` | —                | `0..1`    |                       |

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

Структура [запроса](#xml-classneedcollectionidcheck) и [ответа](xml-structures.md#xml-checkresult).

### `ClassStatesGet`

Возвращает состояния класса.

**Запрос**

```xml
<Request>
  <ClassStatesGet SessionID="session-id" ClassID="class-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |
| `@ClassID`   | `string` | `string`         | `0..1`    | Короткое имя класса.  |

**Успешный ответ**

```xml
<Response>
  <States>
    <State ID="text" Name="text" IndexUse="1"/>
  </States>
</Response>
```

Список состояний класса.

| XML     | Тип XML               | Тип в Typescript                | Кратность | Назначение / формат |
| ------- | --------------------- | ------------------------------- | :-------: | ------------------- |
| `State` | [`State`](#xml-state) | `models.State[]`                | `0..*`    | Массив состояний (может быть пустым). |

Поля вложенных элементов: [`States`](#xml-states).

Структура [запроса](#xml-classstatesget) и [ответа](#xml-states).

### `ClassTransitionsGet`

Возвращает переходы между состояниями класса.

**Запрос**

```xml
<Request>
  <ClassTransitionsGet SessionID="session-id" ClassID="class-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |
| `@ClassID`   | `string` | `string`         | `0..1`    | Короткое имя класса.  |

**Успешный ответ**

```xml
<Response>
  <Transitions>
    <Transition
      ID="text" Name="text" MethodShortName="text" InitialStateID="text"
      FinalStateID="text"/>
  </Transitions>
</Response>
```

| XML          | Тип XML                         | Тип в Typescript                          | Кратность | Назначение / формат |
| ------------ | ------------------------------- | ----------------------------------------- | :-------: | ------------------- |
| `Transition` | [`Transition`](#xml-transition) | `models.Transition[]`                     | `0..*`    | Массив переходов (может быть пустым). |

Поля вложенных элементов: [`Transitions`](#xml-transitions).

Структура [запроса](#xml-classtransitionsget) и [ответа](#xml-transitions).

### `ClassesGet`

Возвращает список классов.

**Запрос**

```xml
<Request>
  <ClassesGet SessionID="session-id">
    <ClassInfo ClassID="class-id"/>
  </ClassesGet>
</Request>
```

| XML          | Тип XML                       | Тип в Typescript           | Кратность | Назначение / формат           |
| ------------ | ----------------------------- | -------------------------- | :-------: | ----------------------------- |
| `@SessionID` | `string`                      | `string`                   | `0..1`    | Идентификатор сессии.         |
| `ClassInfo`  | [`ClassInfo`](#xml-classinfo) | `string[]`                 | `0..*`    | Список коротких имён классов. |

**Успешный ответ**

```xml
<Response>
  <Classes>
    <Class
      ID="text" Name="text" BaseClassID="text" TargetClassID="text"
      TargetClassViewID="text" ValidatorID="text" EntityID="text" MenuCaption="text"
      IsKernelType="text" ClassInterface="text" PadStyle="text" PadChar="text"
      MinValue="text" MaxValue="text" DefaultValue="text" InputMask="text"
      PadLength="1" DataSize="1" DataPrecision="1" DataPrecisionMin="1"
      IsAccessible="text" Properties="text" Flags="text"/>
  </Classes>
</Response>
```

| XML     | Тип XML                                                 | Тип в Typescript                | Кратность | Назначение / формат |
| ------- | ------------------------------------------------------- | ------------------------------- | :-------: | ------------------- |
| `Class` | [`Class` (описание класса)](#xml-class-описание-класса) | `models.Class[]`                | `0..*`    | Массив классов (может быть пустым). |

Поля вложенных элементов: [`Classes`](#xml-classes).

Структура [запроса](#xml-classesget) и [ответа](#xml-classes).

### `ClassesBelongHierarchyCheck`

Проверяет принадлежность классов к иерархии.

**Запрос**

```xml
<Request>
  <ClassesBelongHierarchyCheck SessionID="session-id" ClassID1="text" ClassID2="text"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@ClassID1`  | `string` | `0..1`    |                       |
| `@ClassID2`  | `string` | `0..1`    |                       |

**Успешный ответ**

```xml
<Response>
  <CheckResult Value="text"/>
</Response>
```

Результат проверки.

| XML      | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                                                                           |
| -------- | -------- | ---------------- | :-------: | ------------------------------------------------------------------------------------------------------------- |
| `@Value` | `string` | —                | `1`       | Результат проверки. Возможные значения зависят от команды. Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-classesbelonghierarchycheck) и [ответа](xml-structures.md#xml-checkresult).

### `GuidesGet`

Возвращает справочники.

**Запрос**

```xml
<Request>
  <GuidesGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <Guides>
    <Class
      ID="text" Name="text" BaseClassID="text" TargetClassID="text"
      TargetClassViewID="text" ValidatorID="text" EntityID="text" MenuCaption="text"
      IsKernelType="text" ClassInterface="text" PadStyle="text" PadChar="text"
      MinValue="text" MaxValue="text" DefaultValue="text" InputMask="text"
      PadLength="1" DataSize="1" DataPrecision="1" DataPrecisionMin="1"
      IsAccessible="text" Properties="text" Flags="text" GroupID="text"/>
  </Guides>
</Response>
```

| XML     | Тип XML                                                           | Тип в Typescript                | Кратность | Назначение / формат |
| ------- | ----------------------------------------------------------------- | ------------------------------- | :-------: | ------------------- |
| `Class` | [`Class` (описание справочника)](#xml-class-описание-справочника) | `models.Class[]`                | `0..*`    | Массив классов-справочников (может быть пустым). |

Поля вложенных элементов: [`Guides`](#xml-guides).

Структура [запроса](#xml-guidesget) и [ответа](#xml-guides).

### `GuidesGroupsGet`

Возвращает группы справочников.

**Запрос**

```xml
<Request>
  <GuidesGroupsGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <GuidesGroups>
    <GuidesGroup ID="text" Name="text"/>
  </GuidesGroups>
</Response>
```

| XML           | Тип XML                           | Тип в Typescript                            | Кратность | Назначение / формат |
| ------------- | --------------------------------- | ------------------------------------------- | :-------: | ------------------- |
| `GuidesGroup` | [`GuidesGroup`](#xml-guidesgroup) | `models.GuidesGroup[]`                      | `0..*`    | Массив групп (может быть пустым). |

Поля вложенных элементов: [`GuidesGroups`](#xml-guidesgroups).

Структура [запроса](#xml-guidesgroupsget) и [ответа](#xml-guidesgroups).

### `TypeValidatorScriptGet`

Возвращает скрипт проверки значения типа.

**Запрос**

```xml
<Request>
  <TypeValidatorScriptGet SessionID="session-id" TypeValidatorID="text"/>
</Request>
```

| XML                | Тип XML  | Кратность | Назначение / формат   |
| ------------------ | -------- | :-------: | --------------------- |
| `@SessionID`       | `string` | `0..1`    | Идентификатор сессии. |
| `@TypeValidatorID` | `string` | `0..1`    |                       |

**Успешный ответ**

```xml
<Response>
  <TypeValidatorScript Text="text"/>
</Response>
```

| XML     | Тип XML  | Кратность | Назначение / формат                                |
| ------- | -------- | :-------: | -------------------------------------------------- |
| `@Text` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-typevalidatorscriptget) и [ответа](#xml-typevalidatorscript).

### `TypesGet`

Возвращает список типов.

**Запрос**

```xml
<Request>
  <TypesGet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <Types>
    <Class
      ID="text" Name="text" BaseClassID="text" TargetClassID="text"
      TargetClassViewID="text" ValidatorID="text" EntityID="text" MenuCaption="text"
      IsKernelType="text" ClassInterface="text" PadStyle="text" PadChar="text"
      MinValue="text" MaxValue="text" DefaultValue="text" InputMask="text"
      PadLength="1" DataSize="1" DataPrecision="1" DataPrecisionMin="1"
      IsAccessible="text" Properties="text" Flags="text"/>
  </Types>
</Response>
```

| XML     | Тип XML                                             | Тип в Typescript                | Кратность | Назначение / формат |
| ------- | --------------------------------------------------- | ------------------------------- | :-------: | ------------------- |
| `Class` | [`Class` (описание типа)](#xml-class-описание-типа) | `models.Class[]`                | `0..*`    | Массив классов (может быть пустым). |

Поля вложенных элементов: [`Types`](#xml-types).

Структура [запроса](#xml-typesget) и [ответа](#xml-types).

## XML-структуры

<a name="xml-class-описание-класса"></a>

### `Class` (описание класса)

```xml
<Class
  ID="text" Name="text" BaseClassID="text" TargetClassID="text"
  TargetClassViewID="text" ValidatorID="text" EntityID="text" MenuCaption="text"
  IsKernelType="text" ClassInterface="text" PadStyle="text" PadChar="text"
  MinValue="text" MaxValue="text" DefaultValue="text" InputMask="text" PadLength="1"
  DataSize="1" DataPrecision="1" DataPrecisionMin="1" IsAccessible="text"
  Properties="text" Flags="text"/>
```

Описание класса.

[`xml.Class`](../../src/xml/responses.ts). Описание ТБП (типа).

```ts
export interface Class {
  "@ID": string;
  "@Name": string;
  "@BaseClassID": BaseClassID;
  "@EntityID": string;
  "@IsKernelType": string;
  "@ClassInterface": string;
  "@Flags": string;
  "@MenuCaption"?: string;
  "@IsAccessible"?: string;
  "@PadLength"?: string;
  "@DataSize"?: string;
  "@DataPrecision"?: string;
  "@Properties"?: string;
  "@GroupID"?: string;
}
```

Клиент сохраняет `@Flags` строкой в `models.Class.flags`. Поле `groupId?: string`
соответствует атрибуту `@GroupID`, который может присутствовать в описании справочника.

| XML                  | Тип XML  | Тип в Typescript       | Кратность | Назначение / формат                                                               |
| -------------------- | -------- | ---------------------- | :-------: | --------------------------------------------------------------------------------- |
| `@ID`                | `string` | `string`               | `1`       | Если значение не задано, передаётся пустая строка.                                |
| `@Name`              | `string` | `string`               | `1`       | Если значение не задано, передаётся пустая строка.                                |
| `@BaseClassID`       | `string` | `models.BaseClassID`   | `1`       | Идентификатор базового класса. Если значение не задано, передаётся пустая строка. |
| `@TargetClassID`     | `string` | —                      | `0..1`    | Идентификатор целевого класса.                                                    |
| `@TargetClassViewID` | `string` | —                      | `0..1`    |                                                                                   |
| `@ValidatorID`       | `string` | —                      | `0..1`    |                                                                                   |
| `@EntityID`          | `string` | `string`               | `0..1`    | Идентификатор сущности.                                                           |
| `@MenuCaption`       | `string` | `string \| undefined`  | `0..1`    | Заголовок в меню.                                                                 |
| `@IsKernelType`      | `string` | `boolean`              | `0..1`    | Признак типа ядра (`0` или `1`).                                                  |
| `@ClassInterface`    | `string` | `string`               | `0..1`    | Интерфейс класса.                                                                 |
| `@PadStyle`          | `string` | —                      | `0..1`    |                                                                                   |
| `@PadChar`           | `string` | —                      | `0..1`    |                                                                                   |
| `@MinValue`          | `string` | —                      | `0..1`    |                                                                                   |
| `@MaxValue`          | `string` | —                      | `0..1`    |                                                                                   |
| `@DefaultValue`      | `string` | —                      | `0..1`    |                                                                                   |
| `@InputMask`         | `string` | —                      | `0..1`    |                                                                                   |
| `@PadLength`         | `int`    | `string \| undefined`  | `0..1`    | Длина отступа.                                                                    |
| `@DataSize`          | `int`    | `string \| undefined`  | `0..1`    | Размер данных.                                                                    |
| `@DataPrecision`     | `int`    | `string \| undefined`  | `0..1`    | Точность данных.                                                                  |
| `@DataPrecisionMin`  | `int`    | —                      | `0..1`    |                                                                                   |
| `@IsAccessible`      | `string` | `boolean \| undefined` | `0..1`    | Признак доступности (`0` или `1`).                                                |
| `@Properties`        | `string` | `string \| undefined`  | `0..1`    | Свойства.                                                                         |
| `@Flags`             | `string` | `string`               | `0..1`    | Флаги (строка из 25 символов).                                                    |

<a name="xml-childclass"></a>

### `ChildClass`

```xml
<ChildClass ID="text"/>
```

[`xml.ChildClass`](../../src/xml/responses.ts). Дочерний ТБП.

```ts
export interface ChildClass {
  "@ID": string;
}
```

| XML   | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                |
| ----- | -------- | ---------------- | :-------: | -------------------------------------------------- |
| `@ID` | `string` | `string`         | `1`       | Если значение не задано, передаётся пустая строка. |

<a name="xml-classattribute"></a>

### `ClassAttribute`

```xml
<ClassAttribute ID="text" ClassID="class-id"/>
```

Отдельного типа в библиотеке нет.

| XML        | Тип XML  | Кратность | Назначение / формат                                                      |
| ---------- | -------- | :-------: | ------------------------------------------------------------------------ |
| `@ID`      | `string` | `1`       | Если значение не задано, передаётся пустая строка.                       |
| `@ClassID` | `string` | `1`       | Идентификатор класса. Если значение не задано, передаётся пустая строка. |

<a name="xml-classattributesget"></a>

### `ClassAttributesGet`

```xml
<ClassAttributesGet SessionID="session-id" ClassID="class-id" CheckParents="true"/>
```

Возвращает атрибуты класса.

Отдельного типа в библиотеке нет.

| XML             | Тип XML                               | Кратность | Назначение / формат   |
| --------------- | ------------------------------------- | :-------: | --------------------- |
| `@SessionID`    | `string`                              | `0..1`    | Идентификатор сессии. |
| `@ClassID`      | `string`                              | `0..1`    | Идентификатор класса. |
| `@CheckParents` | `boolean` (формат зависит от сервера) | `0..1`    |                       |

<a name="xml-classattributes"></a>

### `ClassAttributes`

```xml
<ClassAttributes>
  <ClassAttribute><!-- структура: ClassAttribute --></ClassAttribute>
</ClassAttributes>
```

Отдельного типа в библиотеке нет.

| XML              | Тип XML                                 | Кратность | Назначение / формат |
| ---------------- | --------------------------------------- | :-------: | ------------------- |
| `ClassAttribute` | [`ClassAttribute`](#xml-classattribute) | `0..*`    |                     |

<a name="xml-classchildrenget"></a>

### `ClassChildrenGet`

```xml
<ClassChildrenGet SessionID="session-id" ClassID="class-id"/>
```

Возвращает дочерние классы.

[`xml.ClassChildrenGet`](../../src/xml/requests.ts). Запрос дочерних ТБП.

```ts
export interface ClassChildrenGet {
  "@SessionID": string;
  "@ClassID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                |
| ------------ | -------- | ---------------- | :-------: | ---------------------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии.              |
| `@ClassID`   | `string` | `string`         | `0..1`    | Короткое имя родительского класса. |

<a name="xml-childclasses"></a>

### `ChildClasses`

```xml
<ChildClasses>
  <ChildClass><!-- структура: ChildClass --></ChildClass>
</ChildClasses>
```

[`xml.ChildClasses`](../../src/xml/responses.ts). Список дочерних ТБП.

```ts
export interface ChildClasses {
  ChildClass?: ChildClass | ChildClass[];
}
```

| XML          | Тип XML                         | Тип в Typescript                          | Кратность | Назначение / формат |
| ------------ | ------------------------------- | ----------------------------------------- | :-------: | ------------------- |
| `ChildClass` | [`ChildClass`](#xml-childclass) | `models.ChildClass[]`                     | `0..*`    | Массив дочерних классов (может быть пустым). |

<a name="xml-classget"></a>

### `ClassGet`

```xml
<ClassGet SessionID="session-id" ClassID="class-id"/>
```

Возвращает описание класса.

[`xml.ClassGet`](../../src/xml/requests.ts). Запрос на получение информации об ТБП.

```ts
export interface ClassGet {
  "@SessionID": string;
  "@ClassID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |
| `@ClassID`   | `string` | `string`         | `0..1`    | Короткое имя класса.  |

<a name="xml-classneedcollectionidcheck"></a>

### `ClassNeedCollectionIDCheck`

```xml
<ClassNeedCollectionIDCheck
  SessionID="session-id" ClassID="class-id" CheckChilds="text"/>
```

Проверяет, нужен ли идентификатор коллекции для класса.

[`xml.ClassNeedCollectionIDCheck`](../../src/xml/requests.ts). Запрос проверки необходимости `CollectionID` для ТБП.

```ts
export interface ClassNeedCollectionIDCheck {
  "@SessionID": string;
  "@ClassID": string;
}
```

| XML            | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| -------------- | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID`   | `string` | `string`         | `0..1`    | Идентификатор сессии. |
| `@ClassID`     | `string` | `string`         | `0..1`    | Короткое имя класса.  |
| `@CheckChilds` | `string` | —                | `0..1`    |                       |

<a name="xml-classstatesget"></a>

### `ClassStatesGet`

```xml
<ClassStatesGet SessionID="session-id" ClassID="class-id"/>
```

Возвращает состояния класса.

[`xml.ClassStatesGet`](../../src/xml/requests.ts). Запрос состояний ТБП.

```ts
export interface ClassStatesGet {
  "@SessionID": string;
  "@ClassID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |
| `@ClassID`   | `string` | `string`         | `0..1`    | Короткое имя класса.  |

<a name="xml-states"></a>

### `States`

```xml
<States>
  <State><!-- структура: State --></State>
</States>
```

[`xml.States`](../../src/xml/responses.ts). Список состояний.

```ts
export interface States {
  State?: State | State[];
}
```

| XML     | Тип XML               | Тип в Typescript                | Кратность | Назначение / формат |
| ------- | --------------------- | ------------------------------- | :-------: | ------------------- |
| `State` | [`State`](#xml-state) | `models.State[]`                | `0..*`    | Массив состояний (может быть пустым). |

<a name="xml-classtransitionsget"></a>

### `ClassTransitionsGet`

```xml
<ClassTransitionsGet SessionID="session-id" ClassID="class-id"/>
```

Возвращает переходы между состояниями класса.

[`xml.ClassTransitionsGet`](../../src/xml/requests.ts). Запрос переходов состояний ТБП.

```ts
export interface ClassTransitionsGet {
  "@SessionID": string;
  "@ClassID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |
| `@ClassID`   | `string` | `string`         | `0..1`    | Короткое имя класса.  |

<a name="xml-transitions"></a>

### `Transitions`

```xml
<Transitions>
  <Transition><!-- структура: Transition --></Transition>
</Transitions>
```

[`xml.Transitions`](../../src/xml/responses.ts). Список переходов.

```ts
export interface Transitions {
  Transition?: Transition | Transition[];
}
```

| XML          | Тип XML                         | Тип в Typescript                          | Кратность | Назначение / формат |
| ------------ | ------------------------------- | ----------------------------------------- | :-------: | ------------------- |
| `Transition` | [`Transition`](#xml-transition) | `models.Transition[]`                     | `0..*`    | Массив переходов (может быть пустым). |

<a name="xml-classesget"></a>

### `ClassesGet`

```xml
<ClassesGet SessionID="session-id">
  <ClassInfo><!-- структура: ClassInfo --></ClassInfo>
</ClassesGet>
```

Возвращает список классов.

[`xml.ClassesGet`](../../src/xml/requests.ts). Запрос на получение списка ТБП.

```ts
export interface ClassesGet {
  "@SessionID": string;
  ClassInfo: ClassInfo | ClassInfo[];
}
```

| XML          | Тип XML                       | Тип в Typescript           | Кратность | Назначение / формат           |
| ------------ | ----------------------------- | -------------------------- | :-------: | ----------------------------- |
| `@SessionID` | `string`                      | `string`                   | `0..1`    | Идентификатор сессии.         |
| `ClassInfo`  | [`ClassInfo`](#xml-classinfo) | `string[]`                 | `0..*`    | Список коротких имён классов. |

<a name="xml-classesbelonghierarchycheck"></a>

### `ClassesBelongHierarchyCheck`

```xml
<ClassesBelongHierarchyCheck SessionID="session-id" ClassID1="text" ClassID2="text"/>
```

Проверяет принадлежность классов к иерархии.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@ClassID1`  | `string` | `0..1`    |                       |
| `@ClassID2`  | `string` | `0..1`    |                       |

<a name="xml-classes"></a>

### `Classes`

```xml
<Classes>
  <Class><!-- структура: Class (описание класса) --></Class>
</Classes>
```

[`xml.Classes`](../../src/xml/responses.ts). Список классов.

```ts
export interface Classes {
  Class?: Class | Class[];
}
```

| XML     | Тип XML                                                 | Тип в Typescript                | Кратность | Назначение / формат |
| ------- | ------------------------------------------------------- | ------------------------------- | :-------: | ------------------- |
| `Class` | [`Class` (описание класса)](#xml-class-описание-класса) | `models.Class[]`                | `0..*`    | Массив классов (может быть пустым). |

<a name="xml-class-описание-справочника"></a>

### `Class` (описание справочника)

```xml
<Class
  ID="text" Name="text" BaseClassID="text" TargetClassID="text"
  TargetClassViewID="text" ValidatorID="text" EntityID="text" MenuCaption="text"
  IsKernelType="text" ClassInterface="text" PadStyle="text" PadChar="text"
  MinValue="text" MaxValue="text" DefaultValue="text" InputMask="text" PadLength="1"
  DataSize="1" DataPrecision="1" DataPrecisionMin="1" IsAccessible="text"
  Properties="text" Flags="text" GroupID="text"/>
```

Описание класса справочника.

[`xml.Class`](../../src/xml/responses.ts). Описание ТБП (типа).

```ts
export interface Class {
  "@ID": string;
  "@Name": string;
  "@BaseClassID": BaseClassID;
  "@EntityID": string;
  "@IsKernelType": string;
  "@ClassInterface": string;
  "@Flags": string;
  "@MenuCaption"?: string;
  "@IsAccessible"?: string;
  "@PadLength"?: string;
  "@DataSize"?: string;
  "@DataPrecision"?: string;
  "@Properties"?: string;
  "@GroupID"?: string;
}
```

Элемент описан типом `xml.Class`, как и в ответе `ClassGet`.

| XML                  | Тип XML  | Тип в Typescript       | Кратность | Назначение / формат                                                               |
| -------------------- | -------- | ---------------------- | :-------: | --------------------------------------------------------------------------------- |
| `@ID`                | `string` | `string`               | `1`       | Если значение не задано, передаётся пустая строка.                                |
| `@Name`              | `string` | `string`               | `1`       | Если значение не задано, передаётся пустая строка.                                |
| `@BaseClassID`       | `string` | `models.BaseClassID`   | `1`       | Идентификатор базового класса. Если значение не задано, передаётся пустая строка. |
| `@TargetClassID`     | `string` | —                      | `0..1`    | Идентификатор целевого класса.                                                    |
| `@TargetClassViewID` | `string` | —                      | `0..1`    |                                                                                   |
| `@ValidatorID`       | `string` | —                      | `0..1`    |                                                                                   |
| `@EntityID`          | `string` | `string`               | `0..1`    | Идентификатор сущности.                                                           |
| `@MenuCaption`       | `string` | `string \| undefined`  | `0..1`    | Заголовок в меню.                                                                 |
| `@IsKernelType`      | `string` | `boolean`              | `0..1`    | Признак типа ядра (`0` или `1`).                                                  |
| `@ClassInterface`    | `string` | `string`               | `0..1`    | Интерфейс класса.                                                                 |
| `@PadStyle`          | `string` | —                      | `0..1`    |                                                                                   |
| `@PadChar`           | `string` | —                      | `0..1`    |                                                                                   |
| `@MinValue`          | `string` | —                      | `0..1`    |                                                                                   |
| `@MaxValue`          | `string` | —                      | `0..1`    |                                                                                   |
| `@DefaultValue`      | `string` | —                      | `0..1`    |                                                                                   |
| `@InputMask`         | `string` | —                      | `0..1`    |                                                                                   |
| `@PadLength`         | `int`    | `string \| undefined`  | `0..1`    | Длина отступа.                                                                    |
| `@DataSize`          | `int`    | `string \| undefined`  | `0..1`    | Размер данных.                                                                    |
| `@DataPrecision`     | `int`    | `string \| undefined`  | `0..1`    | Точность данных.                                                                  |
| `@DataPrecisionMin`  | `int`    | —                      | `0..1`    |                                                                                   |
| `@IsAccessible`      | `string` | `boolean \| undefined` | `0..1`    | Признак доступности (`0` или `1`).                                                |
| `@Properties`        | `string` | `string \| undefined`  | `0..1`    | Свойства.                                                                         |
| `@Flags`             | `string` | `string`               | `0..1`    | Флаги (строка из 25 символов).                                                    |
| `@GroupID`           | `string` | `string \| undefined`  | `0..1`    | Идентификатор группы.                                                             |

<a name="xml-guidesget"></a>

### `GuidesGet`

```xml
<GuidesGet SessionID="session-id"/>
```

Возвращает справочники.

[`xml.GuidesGet`](../../src/xml/requests.ts). Запрос списка справочников.

```ts
export interface GuidesGet {
  "@SessionID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |

<a name="xml-guidesgroup"></a>

### `GuidesGroup`

```xml
<GuidesGroup ID="text" Name="text"/>
```

[`xml.GuidesGroup`](../../src/xml/responses.ts). Группа справочников.

```ts
export interface GuidesGroup {
  "@ID": string;
  "@Name": string;
}
```

| XML     | Тип XML  | Тип в Typescript | Кратность | Назначение / формат |
| ------- | -------- | ---------------- | :-------: | ------------------- |
| `@ID`   | `string` | `string`         | `0..1`    | Идентификатор группы. |
| `@Name` | `string` | `string`         | `0..1`    | Название группы.    |

<a name="xml-guidesgroupsget"></a>

### `GuidesGroupsGet`

```xml
<GuidesGroupsGet SessionID="session-id"/>
```

Возвращает группы справочников.

[`xml.GuidesGroupsGet`](../../src/xml/requests.ts). Запрос групп справочников.

```ts
export interface GuidesGroupsGet {
  "@SessionID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |

<a name="xml-guidesgroups"></a>

### `GuidesGroups`

```xml
<GuidesGroups>
  <GuidesGroup><!-- структура: GuidesGroup --></GuidesGroup>
</GuidesGroups>
```

[`xml.GuidesGroups`](../../src/xml/responses.ts). Список групп справочников.

```ts
export interface GuidesGroups {
  GuidesGroup?: GuidesGroup | GuidesGroup[];
}
```

| XML           | Тип XML                           | Тип в Typescript                            | Кратность | Назначение / формат |
| ------------- | --------------------------------- | ------------------------------------------- | :-------: | ------------------- |
| `GuidesGroup` | [`GuidesGroup`](#xml-guidesgroup) | `models.GuidesGroup[]`                      | `0..*`    | Массив групп (может быть пустым). |

<a name="xml-guides"></a>

### `Guides`

```xml
<Guides>
  <Class><!-- структура: Class (описание справочника) --></Class>
</Guides>
```

[`xml.Guides`](../../src/xml/responses.ts). Список справочников.

```ts
export interface Guides {
  Class?: Class | Class[];
}
```

| XML     | Тип XML                                                           | Тип в Typescript                | Кратность | Назначение / формат |
| ------- | ----------------------------------------------------------------- | ------------------------------- | :-------: | ------------------- |
| `Class` | [`Class` (описание справочника)](#xml-class-описание-справочника) | `models.Class[]`                | `0..*`    | Массив классов-справочников (может быть пустым). |

<a name="xml-state"></a>

### `State`

```xml
<State ID="text" Name="text" IndexUse="1"/>
```

[`xml.State`](../../src/xml/responses.ts). Состояние ТБП.

```ts
export interface State {
  "@ID": string;
  "@Name": string;
  "@IndexUse": string;
}
```

| XML         | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                                                                                        |
| ----------- | -------- | ---------------- | :-------: | -------------------------------------------------------------------------------------------------------------------------- |
| `@ID`       | `string` | `string`         | `1`       | Идентификатор состояния. Если значение не задано, передаётся пустая строка.                                                |
| `@Name`     | `string` | `string`         | `1`       | Название состояния. Если значение не задано, передаётся пустая строка.                                                     |
| `@IndexUse` | `string` | `string`         | `1`       | `"1"`, если фильтр класса поддерживает проверку на `NULL`, иначе `"0"`. Если значение не задано, передаётся пустая строка. |

<a name="xml-transition"></a>

### `Transition`

```xml
<Transition
  ID="text" Name="text" MethodShortName="text" InitialStateID="text"
  FinalStateID="text"/>
```

[`xml.Transition`](../../src/xml/responses.ts). Переход состояний ТБП.

```ts
export interface Transition {
  "@ID": string;
  "@Name": string;
  "@MethodShortName"?: string;
  "@InitialStateID": string;
  "@FinalStateID": string;
}
```

| XML                | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                                |
| ------------------ | -------- | --------------------- | :-------: | -------------------------------------------------- |
| `@ID`              | `string` | `string`              | `1`       | Если значение не задано, передаётся пустая строка. |
| `@Name`            | `string` | `string`              | `1`       | Если значение не задано, передаётся пустая строка. |
| `@MethodShortName` | `string` | `string \| undefined` | `1`       | Если значение не задано, передаётся пустая строка. |
| `@InitialStateID`  | `string` | `string`              | `1`       | Если значение не задано, передаётся пустая строка. |
| `@FinalStateID`    | `string` | `string`              | `1`       | Если значение не задано, передаётся пустая строка. |

<a name="xml-class-описание-типа"></a>

### `Class` (описание типа)

```xml
<Class
  ID="text" Name="text" BaseClassID="text" TargetClassID="text"
  TargetClassViewID="text" ValidatorID="text" EntityID="text" MenuCaption="text"
  IsKernelType="text" ClassInterface="text" PadStyle="text" PadChar="text"
  MinValue="text" MaxValue="text" DefaultValue="text" InputMask="text" PadLength="1"
  DataSize="1" DataPrecision="1" DataPrecisionMin="1" IsAccessible="text"
  Properties="text" Flags="text"/>
```

Описание типа.

[`xml.Class`](../../src/xml/responses.ts). Описание ТБП (типа).

```ts
export interface Class {
  "@ID": string;
  "@Name": string;
  "@BaseClassID": BaseClassID;
  "@EntityID": string;
  "@IsKernelType": string;
  "@ClassInterface": string;
  "@Flags": string;
  "@MenuCaption"?: string;
  "@IsAccessible"?: string;
  "@PadLength"?: string;
  "@DataSize"?: string;
  "@DataPrecision"?: string;
  "@Properties"?: string;
  "@GroupID"?: string;
}
```

Элемент описан типом `xml.Class`, как и в ответе `ClassGet`.
При чтении справочников клиент переносит `@GroupID` в `models.Class.groupId`.

| XML                  | Тип XML  | Тип в Typescript       | Кратность | Назначение / формат                                                               |
| -------------------- | -------- | ---------------------- | :-------: | --------------------------------------------------------------------------------- |
| `@ID`                | `string` | `string`               | `1`       | Если значение не задано, передаётся пустая строка.                                |
| `@Name`              | `string` | `string`               | `1`       | Если значение не задано, передаётся пустая строка.                                |
| `@BaseClassID`       | `string` | `models.BaseClassID`   | `1`       | Идентификатор базового класса. Если значение не задано, передаётся пустая строка. |
| `@TargetClassID`     | `string` | —                      | `0..1`    | Идентификатор целевого класса.                                                    |
| `@TargetClassViewID` | `string` | —                      | `0..1`    |                                                                                   |
| `@ValidatorID`       | `string` | —                      | `0..1`    |                                                                                   |
| `@EntityID`          | `string` | `string`               | `0..1`    | Идентификатор сущности.                                                           |
| `@MenuCaption`       | `string` | `string \| undefined`  | `0..1`    | Заголовок в меню.                                                                 |
| `@IsKernelType`      | `string` | `boolean`              | `0..1`    | Признак типа ядра (`0` или `1`).                                                  |
| `@ClassInterface`    | `string` | `string`               | `0..1`    | Интерфейс класса.                                                                 |
| `@PadStyle`          | `string` | —                      | `0..1`    |                                                                                   |
| `@PadChar`           | `string` | —                      | `0..1`    |                                                                                   |
| `@MinValue`          | `string` | —                      | `0..1`    |                                                                                   |
| `@MaxValue`          | `string` | —                      | `0..1`    |                                                                                   |
| `@DefaultValue`      | `string` | —                      | `0..1`    |                                                                                   |
| `@InputMask`         | `string` | —                      | `0..1`    |                                                                                   |
| `@PadLength`         | `int`    | `string \| undefined`  | `0..1`    | Длина отступа.                                                                    |
| `@DataSize`          | `int`    | `string \| undefined`  | `0..1`    | Размер данных.                                                                    |
| `@DataPrecision`     | `int`    | `string \| undefined`  | `0..1`    | Точность данных.                                                                  |
| `@DataPrecisionMin`  | `int`    | —                      | `0..1`    |                                                                                   |
| `@IsAccessible`      | `string` | `boolean \| undefined` | `0..1`    | Признак доступности (`0` или `1`).                                                |
| `@Properties`        | `string` | `string \| undefined`  | `0..1`    | Свойства.                                                                         |
| `@Flags`             | `string` | `string`               | `0..1`    | Флаги (строка из 25 символов).                                                    |

<a name="xml-typevalidatorscriptget"></a>

### `TypeValidatorScriptGet`

```xml
<TypeValidatorScriptGet SessionID="session-id" TypeValidatorID="text"/>
```

Возвращает скрипт проверки значения типа.

Отдельного типа в библиотеке нет.

| XML                | Тип XML  | Кратность | Назначение / формат   |
| ------------------ | -------- | :-------: | --------------------- |
| `@SessionID`       | `string` | `0..1`    | Идентификатор сессии. |
| `@TypeValidatorID` | `string` | `0..1`    |                       |

<a name="xml-typevalidatorscript"></a>

### `TypeValidatorScript`

```xml
<TypeValidatorScript Text="text"/>
```

Отдельного типа в библиотеке нет.

| XML     | Тип XML  | Кратность | Назначение / формат                                |
| ------- | -------- | :-------: | -------------------------------------------------- |
| `@Text` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |

<a name="xml-typesget"></a>

### `TypesGet`

```xml
<TypesGet SessionID="session-id"/>
```

Возвращает список типов.

[`xml.TypesGet`](../../src/xml/requests.ts). Запрос списка всех ТБП (не справочников) системы.

```ts
export interface TypesGet {
  "@SessionID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |

<a name="xml-types"></a>

### `Types`

```xml
<Types>
  <Class><!-- структура: Class (описание типа) --></Class>
</Types>
```

[`xml.Types`](../../src/xml/responses.ts). Список ТБП (не справочников).

```ts
export interface Types {
  Class?: Class | Class[];
}
```

| XML     | Тип XML                                             | Тип в Typescript                | Кратность | Назначение / формат |
| ------- | --------------------------------------------------- | ------------------------------- | :-------: | ------------------- |
| `Class` | [`Class` (описание типа)](#xml-class-описание-типа) | `models.Class[]`                | `0..*`    | Массив классов (может быть пустым). |

<a name="xml-classinfo"></a>

### `ClassInfo`

```xml
<ClassInfo ClassID="class-id"/>
```

[`xml.ClassInfo`](../../src/xml/requests.ts). Информация о ТБП для запроса списка ТБП.

```ts
export interface ClassInfo {
  "@ClassID": string;
}
```

| XML        | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ---------- | -------- | ---------------- | :-------: | --------------------- |
| `@ClassID` | `string` | `string`         | `0..1`    | Идентификатор класса. |
