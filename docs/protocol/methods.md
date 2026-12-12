# Методы

[Содержание протокола](../protocol.md)

## Поддержка в TypeScript

| Запрос XML                                                                                  | Метод `Client`                                 | Успешный ответ XML                                                                              | Результат `Client`                                          | Статус |
| ------------------------------------------------------------------------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | :----: |
| [`ChangesRollback`](#xml-changesrollback)                                                   | —                                              | [`Done`](xml-structures.md#xml-done)                                                            | —                                                           |   ❌   |
| [`ClassMethodsGet`](#xml-classmethodsget)                                                   | [`classMethodsGet`](../../src/client.ts)       | [`Methods` (методы класса)](#xml-methods-методы-класса)                                         | [`models.Method[]`](../../src/models/responses.ts)          |   ⚠️   |
| [`ClassMethodsGroupSystemMembersGet`](#xml-classmethodsgroupsystemmembersget)               | —                                              | [`MethodGroupMembers`](#xml-methodgroupmembers)                                                 | —                                                           |   ❌   |
| [`ClassMethodsGroupUserAdd`](#xml-classmethodsgroupuseradd)                                 | —                                              | [`MethodsGroupUser`](#xml-methodsgroupuser)                                                     | —                                                           |   ❌   |
| [`ClassMethodsGroupUserDelete`](#xml-classmethodsgroupuserdelete)                           | —                                              | [`Done`](xml-structures.md#xml-done)                                                            | —                                                           |   ❌   |
| [`ClassMethodsGroupUserMemberAdd`](#xml-classmethodsgroupusermemberadd)                     | —                                              | [`Done`](xml-structures.md#xml-done)                                                            | —                                                           |   ❌   |
| [`ClassMethodsGroupUserMemberDelete`](#xml-classmethodsgroupusermemberdelete)               | —                                              | [`Done`](xml-structures.md#xml-done)                                                            | —                                                           |   ❌   |
| [`ClassMethodsGroupUserUpdate`](#xml-classmethodsgroupuserupdate)                           | —                                              | [`Done`](xml-structures.md#xml-done)                                                            | —                                                           |   ❌   |
| [`ClassMethodsGroupsSystemGet`](#xml-classmethodsgroupssystemget)                           | —                                              | [`MethodsGroups` (системные группы)](#xml-methodsgroups-системные-группы)                       | —                                                           |   ❌   |
| [`ClassMethodsGroupsUserGet`](#xml-classmethodsgroupsuserget)                               | —                                              | [`MethodsGroups` (пользовательские группы)](#xml-methodsgroups-пользовательские-группы)         | —                                                           |   ❌   |
| [`MethodAliasesGet`](#xml-methodaliasesget)                                                 | —                                              | [`Aliases`](#xml-aliases)                                                                       | —                                                           |   ❌   |
| [`MethodBegin`](#xml-methodbegin)                                                           | [`methodBegin`](../../src/client.ts)           | [`MethodFrame`](#xml-methodframe)                                                               | `string \| undefined`                                       |   ✅   |
| [`MethodBindingsCheck`](#xml-methodbindingscheck)                                           | —                                              | [`BindingsCheck`](#xml-bindingscheck)                                                           | —                                                           |   ❌   |
| [`MethodClientScriptGet`](#xml-methodclientscriptget)                                       | [`methodClientScriptGet`](../../src/client.ts) | [`ClientScript`](#xml-clientscript)                                                             | `string \| undefined`                                       |   ✅   |
| [`MethodGet`](#xml-methodget)                                                               | —                                              | [`Method` (описание метода)](#xml-method-описание-метода)                                       | —                                                           |   ❌   |
| [`MethodCommentGet`](#xml-methodcommentget)                                                 | —                                              | [`Comment` (комментарий к методу)](#xml-comment-комментарий-к-методу)                           | —                                                           |   ❌   |
| [`MethodControlsGet`](#xml-methodcontrolsget)                                               | [`methodControlsGet`](../../src/client.ts)     | [`Controls`](#xml-controls)                                                                     | [`models.Control[]`](../../src/models/responses.ts)         |   ⚠️   |
| [`MethodDefaultDestructorExecute`](#xml-methoddefaultdestructorexecute)                     | —                                              | [`Done`](xml-structures.md#xml-done)                                                            | —                                                           |   ❌   |
| [`MethodEnd`](#xml-methodend)                                                               | [`methodEnd`](../../src/client.ts)             | [`MethodFrame`](#xml-methodframe)                                                               | `string \| undefined`                                       |   ⚠️   |
| [`MethodExecute`](#xml-methodexecute)                                                       | [`methodExecute`](../../src/client.ts)         | [`Result` (ответ на MethodExecute)](#xml-result-ответ-на-methodexecute)                         | [`models.MethodResult`](../../src/models/responses.ts)      |   ⚠️   |
| [`MethodGridStateChange`](#xml-methodgridstatechange)                                       | —                                              | [`Done`](xml-structures.md#xml-done)                                                            | —                                                           |   ❌   |
| [`MethodPLPCallItemValueGet`](#xml-methodplpcallitemvalueget)                               | —                                              | [`Result` (ответ на MethodPLPCallItemValueGet)](#xml-result-ответ-на-methodplpcallitemvalueget) | —                                                           |   ❌   |
| [`MethodParametersGet`](#xml-methodparametersget)                                           | [`methodParametersGet`](../../src/client.ts)   | [`MethodParameters`](#xml-methodparameters)                                                     | [`models.MethodParameter[]`](../../src/models/responses.ts) |   ⚠️   |
| [`MethodPrintTemplateGet`](#xml-methodprinttemplateget)                                     | —                                              | [`PrintMethodTemplate`](#xml-printmethodtemplate)                                               | —                                                           |   ❌   |
| [`MethodQualificatorContainsReferenceCheck`](#xml-methodqualificatorcontainsreferencecheck) | —                                              | [`QualificatorReferenceInfo`](#xml-qualificatorreferenceinfo)                                   | —                                                           |   ❌   |
| [`MethodQualificatorInfoGet`](#xml-methodqualificatorinfoget)                               | —                                              | [`QualificatorInfo`](#xml-qualificatorinfo)                                                     | —                                                           |   ❌   |
| [`MethodShortInfoGet`](#xml-methodshortinfoget)                                             | —                                              | [`MethodShortInfo`](#xml-methodshortinfo)                                                       | —                                                           |   ❌   |
| [`MethodValidate`](#xml-methodvalidate)                                                     | [`methodValidate`](../../src/client.ts)        | [`Validate`](#xml-validate)                                                                     | [`models.Validate`](../../src/models/responses.ts)          |   ⚠️   |
| [`MethodValidateDefault`](#xml-methodvalidatedefault)                                       | [`methodValidateDefault`](../../src/client.ts) | [`Validate`](#xml-validate)                                                                     | [`models.Validate`](../../src/models/responses.ts)          |   ⚠️   |
| [`MethodVariablesGet`](#xml-methodvariablesget)                                             | [`methodVariablesGet`](../../src/client.ts)    | [`MethodVariables`](#xml-methodvariables)                                                       | [`models.MethodVariable[]`](../../src/models/responses.ts)  |   ⚠️   |
| [`SavePointDelete`](#xml-savepointdelete)                                                   | —                                              | [`Done`](xml-structures.md#xml-done)                                                            | —                                                           |   ❌   |
| [`SavePointRollback`](#xml-savepointrollback)                                               | —                                              | [`Done`](xml-structures.md#xml-done)                                                            | —                                                           |   ❌   |
| [`SavePointSet`](#xml-savepointset)                                                         | —                                              | [`SavePoint`](#xml-savepoint)                                                                   | —                                                           |   ❌   |
| [`SubMethodBegin`](#xml-submethodbegin)                                                     | —                                              | [`SubMethodFrame`](#xml-submethodframe)                                                         | —                                                           |   ❌   |
| [`SubMethodEnd`](#xml-submethodend)                                                         | —                                              | [`Done`](xml-structures.md#xml-done)                                                            | —                                                           |   ❌   |

## Команды

### `ChangesRollback`

Откатывает изменения.

**Запрос**

```xml
<Request>
  <ChangesRollback SessionID="session-id" UnlockObjects="true"/>
</Request>
```

| XML              | Тип XML                               | Кратность | Назначение / формат   |
| ---------------- | ------------------------------------- | :-------: | --------------------- |
| `@SessionID`     | `string`                              |  `0..1`   | Идентификатор сессии. |
| `@UnlockObjects` | `boolean` (формат зависит от сервера) |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Структура [запроса](#xml-changesrollback) и [ответа](xml-structures.md#xml-done).

### `ClassMethodsGet`

Возвращает методы класса.

**Запрос**

```xml
<Request>
  <ClassMethodsGet SessionID="session-id" ClassID="class-id" WithGroups="true"/>
</Request>
```

| XML           | Тип XML                               | Тип в Typescript | Кратность | Назначение / формат   |
| ------------- | ------------------------------------- | ---------------- | :-------: | --------------------- |
| `@SessionID`  | `string`                              | `string`         |  `0..1`   | Идентификатор сессии. |
| `@ClassID`    | `string`                              | `string`         |  `0..1`   | Короткое имя класса.  |
| `@WithGroups` | `boolean` (формат зависит от сервера) | —                |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <Methods>
    <Method
      ID="text" Name="text" ShortName="text" Type="text" FormClassID="text"
      Properties="text" ExtensionProperties="text" Destructor="text" ReportType="text"
      ReportTemplate="text" ScriptID="text" ResultClassID="text" UserDriven="text"
      Distance="1" GroupID="text" FormID="text" BodyWhere="text" SourceID="text"
      ExtensionID="text" CallableShortName="text"/>
  </Methods>
</Response>
```

| XML      | Тип XML                                                   | Тип в Typescript  | Кратность | Назначение / формат                  |
| -------- | --------------------------------------------------------- | ----------------- | :-------: | ------------------------------------ |
| `Method` | [`Method` (описание метода)](#xml-method-описание-метода) | `models.Method[]` |  `0..*`   | Массив операций (может быть пустым). |

Поля вложенных элементов: [`Methods` (методы класса)](#xml-methods-методы-класса).

Структура [запроса](#xml-classmethodsget) и [ответа](#xml-methods-методы-класса).

### `ClassMethodsGroupSystemMembersGet`

Возвращает методы системной группы.

**Запрос**

```xml
<Request>
  <ClassMethodsGroupSystemMembersGet SessionID="session-id" GroupID="text"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@GroupID`   | `string` |  `0..1`   | Идентификатор группы. |

**Успешный ответ**

```xml
<Response>
  <MethodGroupMembers>
    <MethodInfo
      MethodID="method-id" MethodClassID="text" MethodName="text" Position="1"/>
  </MethodGroupMembers>
</Response>
```

| XML          | Тип XML                         | Кратность | Назначение / формат |
| ------------ | ------------------------------- | :-------: | ------------------- |
| `MethodInfo` | [`MethodInfo`](#xml-methodinfo) |  `0..*`   |                     |

Поля вложенных элементов: [`MethodGroupMembers`](#xml-methodgroupmembers).

Структура [запроса](#xml-classmethodsgroupsystemmembersget) и [ответа](#xml-methodgroupmembers).

### `ClassMethodsGroupUserAdd`

Создаёт пользовательскую группу методов.

**Запрос**

```xml
<Request>
  <ClassMethodsGroupUserAdd SessionID="session-id" ClassID="class-id" Name="text"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@ClassID`   | `string` |  `0..1`   | Идентификатор класса. |
| `@Name`      | `string` |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <MethodsGroupUser ID="text"/>
</Response>
```

| XML   | Тип XML  | Кратность | Назначение / формат                                |
| ----- | -------- | :-------: | -------------------------------------------------- |
| `@ID` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-classmethodsgroupuseradd) и [ответа](#xml-methodsgroupuser).

### `ClassMethodsGroupUserDelete`

Удаляет пользовательскую группу методов.

**Запрос**

```xml
<Request>
  <ClassMethodsGroupUserDelete SessionID="session-id" ID="text"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@ID`        | `string` |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-classmethodsgroupuserdelete) и [ответа](xml-structures.md#xml-done).

### `ClassMethodsGroupUserMemberAdd`

Добавляет метод в пользовательскую группу.

**Запрос**

```xml
<Request>
  <ClassMethodsGroupUserMemberAdd
    SessionID="session-id" GroupID="text" MethodID="method-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@GroupID`   | `string` |  `0..1`   | Идентификатор группы. |
| `@MethodID`  | `string` |  `0..1`   | Идентификатор метода. |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-classmethodsgroupusermemberadd) и [ответа](xml-structures.md#xml-done).

### `ClassMethodsGroupUserMemberDelete`

Убирает метод из пользовательской группы.

**Запрос**

```xml
<Request>
  <ClassMethodsGroupUserMemberDelete
    SessionID="session-id" GroupID="text" MethodID="method-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@GroupID`   | `string` |  `0..1`   | Идентификатор группы. |
| `@MethodID`  | `string` |  `0..1`   | Идентификатор метода. |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-classmethodsgroupusermemberdelete) и [ответа](xml-structures.md#xml-done).

### `ClassMethodsGroupUserUpdate`

Обновляет пользовательскую группу методов.

**Запрос**

```xml
<Request>
  <ClassMethodsGroupUserUpdate SessionID="session-id" ID="text" Name="text"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@ID`        | `string` |  `0..1`   |                       |
| `@Name`      | `string` |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-classmethodsgroupuserupdate) и [ответа](xml-structures.md#xml-done).

### `ClassMethodsGroupsSystemGet`

Возвращает системные группы методов класса.

**Запрос**

```xml
<Request>
  <ClassMethodsGroupsSystemGet SessionID="session-id" ClassID="class-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@ClassID`   | `string` |  `0..1`   | Идентификатор класса. |

**Успешный ответ**

```xml
<Response>
  <MethodsGroups>
    <MethodsGroup ID="text" Name="text" ParentID="text" Position="1"/>
  </MethodsGroups>
</Response>
```

| XML            | Тип XML                             | Кратность | Назначение / формат |
| -------------- | ----------------------------------- | :-------: | ------------------- |
| `MethodsGroup` | [`MethodsGroup`](#xml-methodsgroup) |  `0..*`   |                     |

Поля вложенных элементов: [`MethodsGroups` (системные группы)](#xml-methodsgroups-системные-группы).

Структура [запроса](#xml-classmethodsgroupssystemget) и [ответа](#xml-methodsgroups-системные-группы).

### `ClassMethodsGroupsUserGet`

Возвращает пользовательские группы методов класса.

**Запрос**

```xml
<Request>
  <ClassMethodsGroupsUserGet SessionID="session-id" ClassID="class-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | —                |  `0..1`   | Идентификатор сессии. |
| `@ClassID`   | `string` | —                |  `0..1`   | Идентификатор класса. |

**Успешный ответ**

```xml
<Response>
  <MethodsGroups>
    <MethodsGroup ID="text" Name="text" ParentID="text" Position="1"/>
  </MethodsGroups>
</Response>
```

| XML            | Тип XML                             | Кратность | Назначение / формат |
| -------------- | ----------------------------------- | :-------: | ------------------- |
| `MethodsGroup` | [`MethodsGroup`](#xml-methodsgroup) |  `0..*`   |                     |

Поля вложенных элементов: [`MethodsGroups` (пользовательские группы)](#xml-methodsgroups-пользовательские-группы).

Структура [запроса](#xml-classmethodsgroupsuserget) и [ответа](#xml-methodsgroups-пользовательские-группы).

### `MethodAliasesGet`

Возвращает псевдонимы метода.

**Запрос**

```xml
<Request>
  <MethodAliasesGet SessionID="session-id" MethodID="method-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@MethodID`  | `string` |  `0..1`   | Идентификатор метода. |

**Успешный ответ**

```xml
<Response>
  <Aliases>
    <Alias
      Alias="text" Type="text" Properties="text" ClassID="class-id"
      Qualificator="text" Position="1"/>
  </Aliases>
</Response>
```

| XML     | Тип XML               | Кратность | Назначение / формат |
| ------- | --------------------- | :-------: | ------------------- |
| `Alias` | [`Alias`](#xml-alias) |  `0..*`   |                     |

Поля вложенных элементов: [`Aliases`](#xml-aliases).

Структура [запроса](#xml-methodaliasesget) и [ответа](#xml-aliases).

### `MethodBegin`

Открывает контекст выполнения метода.

**Запрос**

```xml
<Request>
  <MethodBegin SessionID="session-id" MethodID="method-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |
| `@MethodID`  | `string` | `string`         |  `0..1`   | Идентификатор метода. |

**Успешный ответ**

```xml
<Response>
  <MethodFrame FrameID="text"/>
</Response>
```

| XML        | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                        |
| ---------- | -------- | --------------------- | :-------: | ------------------------------------------ |
| `@FrameID` | `string` | `string \| undefined` |  `0..1`   | Идентификатор формы (может отсутствовать). |

Структура [запроса](#xml-methodbegin) и [ответа](#xml-methodframe).

### `MethodBindingsCheck`

Проверяет привязки метода.

**Запрос**

```xml
<Request>
  <MethodBindingsCheck
    SessionID="session-id" MethodID="method-id" SubMethodKey="text" ClassID="class-id"
    ObjectID="object-id" OptimizedGridUpdates="true" RefillState="true" BindMode="text"
    ForUnderTop="true">
    <ControlsStates>
      <ControlState ID="text" Value="text">
        <GridEvents>
          <!-- варианты элемента: см. таблицу -->
        </GridEvents>
      </ControlState>
    </ControlsStates>
    <InPLPCallParameters>
      <PLPCallParameter>
        <SourcePLPCallItem><!-- структура: PLPCallItem --></SourcePLPCallItem>
        <TargetPLPCallItem><!-- структура: PLPCallItem --></TargetPLPCallItem>
      </PLPCallParameter>
    </InPLPCallParameters>
    <OutPLPCallParameters>
      <PLPCallParameter>
        <SourcePLPCallItem><!-- структура: PLPCallItem --></SourcePLPCallItem>
        <TargetPLPCallItem><!-- структура: PLPCallItem --></TargetPLPCallItem>
      </PLPCallParameter>
    </OutPLPCallParameters>
  </MethodBindingsCheck>
</Request>
```

| XML                                     | Тип XML                                     | Кратность | Назначение / формат       |
| --------------------------------------- | ------------------------------------------- | :-------: | ------------------------- |
| `@SessionID`                            | `string`                                    |  `0..1`   | Идентификатор сессии.     |
| `@MethodID`                             | `string`                                    |  `0..1`   | Идентификатор метода.     |
| `@SubMethodKey`                         | `string`                                    |  `0..1`   | Ключ контекста подметода. |
| `@ClassID`                              | `string`                                    |  `0..1`   | Идентификатор класса.     |
| `@ObjectID`                             | `string`                                    |  `0..1`   | Идентификатор объекта.    |
| `@OptimizedGridUpdates`                 | `boolean` (формат зависит от сервера)       |  `0..1`   |                           |
| `ControlsStates`                        | [`ControlsStates`](#xml-controlsstates)     |  `0..1`   |                           |
| `ControlsStates/ControlState`           | [`ControlState`](#xml-controlstate)         |  `0..*`   |                           |
| `@RefillState`                          | `boolean` (формат зависит от сервера)       |  `0..1`   |                           |
| `@BindMode`                             | `string`                                    |  `0..1`   |                           |
| `@ForUnderTop`                          | `boolean` (формат зависит от сервера)       |  `0..1`   |                           |
| `InPLPCallParameters`                   | контейнер                                   |  `0..1`   |                           |
| `InPLPCallParameters/PLPCallParameter`  | [`PLPCallParameter`](#xml-plpcallparameter) |  `0..*`   |                           |
| `OutPLPCallParameters`                  | контейнер                                   |  `0..1`   |                           |
| `OutPLPCallParameters/PLPCallParameter` | [`PLPCallParameter`](#xml-plpcallparameter) |  `0..*`   |                           |

**Успешный ответ**

```xml
<Response>
  <BindingsCheck>
    <ControlsStates>
      <ControlState ID="text" Value="text">
        <GridEvents>
          <!-- варианты элемента: см. таблицу -->
        </GridEvents>
      </ControlState>
    </ControlsStates>
    <MethodParameterValue>
      <parameter><!-- структура: MethodParameter --></parameter>
      <value>value</value>
    </MethodParameterValue>
    <BindingsErrors>
      <BindingsError DrivenStatement="text" LeadingStatement="text" Relation="text"/>
    </BindingsErrors>
  </BindingsCheck>
</Response>
```

| XML                            | Тип XML                                             | Кратность | Назначение / формат |
| ------------------------------ | --------------------------------------------------- | :-------: | ------------------- |
| `ControlsStates`               | [`ControlsStates`](#xml-controlsstates)             |  `0..1`   |                     |
| `ControlsStates/ControlState`  | [`ControlState`](#xml-controlstate)                 |  `0..*`   |                     |
| `MethodParameterValue`         | [`MethodParameterValue`](#xml-methodparametervalue) |  `0..*`   |                     |
| `BindingsErrors`               | контейнер                                           |  `0..1`   |                     |
| `BindingsErrors/BindingsError` | [`BindingsError`](#xml-bindingserror)               |  `0..*`   |                     |

Поля вложенных элементов: [`BindingsCheck`](#xml-bindingscheck).

Структура [запроса](#xml-methodbindingscheck) и [ответа](#xml-bindingscheck).

### `MethodClientScriptGet`

Возвращает клиентский скрипт метода.

**Запрос**

```xml
<Request>
  <MethodClientScriptGet SessionID="session-id" MethodID="method-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |
| `@MethodID`  | `string` | `string`         |  `0..1`   | Идентификатор метода. |

**Успешный ответ**

```xml
<Response>
  <ClientScript Text="text"/>
</Response>
```

| XML     | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                                |
| ------- | -------- | --------------------- | :-------: | -------------------------------------------------- |
| `@Text` | `string` | `string \| undefined` |    `1`    | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-methodclientscriptget) и [ответа](#xml-clientscript).

### `MethodGet`

Возвращает описание метода.

**Запрос**

```xml
<Request>
  <MethodGet
    SessionID="session-id" ClassID="class-id" MethodID="method-id"
    MethodShortName="text"/>
</Request>
```

| XML                | Тип XML  | Кратность | Назначение / формат   |
| ------------------ | -------- | :-------: | --------------------- |
| `@SessionID`       | `string` |  `0..1`   | Идентификатор сессии. |
| `@ClassID`         | `string` |  `0..1`   | Идентификатор класса. |
| `@MethodID`        | `string` |  `0..1`   | Идентификатор метода. |
| `@MethodShortName` | `string` |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <Method
    ID="text" Name="text" ShortName="text" Type="text" FormClassID="text"
    Properties="text" ExtensionProperties="text" Destructor="text" ReportType="text"
    ReportTemplate="text" ScriptID="text" ResultClassID="text" UserDriven="text"
    Distance="1" GroupID="text" FormID="text" BodyWhere="text" SourceID="text"
    ExtensionID="text" CallableShortName="text"/>
</Response>
```

| XML                    | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                                     |
| ---------------------- | -------- | ---------------- | :-------: | ----------------------------------------------------------------------- |
| `@ID`                  | `string` | —                |    `1`    | ID операции. Если значение не задано, передаётся пустая строка.         |
| `@Name`                | `string` | —                |    `1`    | Полное наименование. Если значение не задано, передаётся пустая строка. |
| `@ShortName`           | `string` | —                |    `1`    | Короткое имя. Если значение не задано, передаётся пустая строка.        |
| `@Type`                | `string` | —                |    `1`    | Тип операции. Если значение не задано, передаётся пустая строка.        |
| `@FormClassID`         | `string` | —                |    `1`    | Если значение не задано, передаётся пустая строка.                      |
| `@Properties`          | `string` | —                |  `0..1`   |                                                                         |
| `@ExtensionProperties` | `string` | —                |  `0..1`   |                                                                         |
| `@Destructor`          | `string` | —                |  `0..1`   |                                                                         |
| `@ReportType`          | `string` | —                |  `0..1`   |                                                                         |
| `@ReportTemplate`      | `string` | —                |  `0..1`   |                                                                         |
| `@ScriptID`            | `string` | —                |  `0..1`   |                                                                         |
| `@ResultClassID`       | `string` | —                |  `0..1`   | Короткое имя возвращаемого типа операцией.                              |
| `@UserDriven`          | `string` | —                |  `0..1`   |                                                                         |
| `@Distance`            | `int`    | —                |  `0..1`   |                                                                         |
| `@GroupID`             | `string` | —                |  `0..1`   | Идентификатор группы.                                                   |
| `@FormID`              | `string` | —                |  `0..1`   |                                                                         |
| `@BodyWhere`           | `string` | —                |  `0..1`   |                                                                         |
| `@SourceID`            | `string` | —                |  `0..1`   |                                                                         |
| `@ExtensionID`         | `string` | —                |  `0..1`   |                                                                         |
| `@CallableShortName`   | `string` | —                |  `0..1`   |                                                                         |

Структура [запроса](#xml-methodget) и [ответа](#xml-method-описание-метода).

### `MethodCommentGet`

Возвращает комментарий к методу.

**Запрос**

```xml
<Request>
  <MethodCommentGet SessionID="session-id" MethodID="method-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@MethodID`  | `string` |  `0..1`   | Идентификатор метода. |

**Успешный ответ**

```xml
<Response>
  <Comment Text="text"/>
</Response>
```

| XML     | Тип XML  | Кратность | Назначение / формат                                |
| ------- | -------- | :-------: | -------------------------------------------------- |
| `@Text` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-methodcommentget) и [ответа](#xml-comment-комментарий-к-методу).

### `MethodControlsGet`

Возвращает элементы управления метода.

**Запрос**

```xml
<Request>
  <MethodControlsGet SessionID="session-id" FormID="text"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |
| `@FormID`    | `string` | `string`         |  `0..1`   | Идентификатор формы.  |

**Успешный ответ**

```xml
<Response>
  <Controls>
    <Control
      ID="text" MethodID="method-id" Qualifier="text" Control="text" Caption="text"
      ParentID="text" Top="1" Left="1" Height="1" Width="1" TabIndex="1" Position="1"
      Properties="text" ValidateName="text" ClassID="class-id" Depend="text"
      ViewClassID="text" ViewID="view-id" ViewAlias="text" Tips="text"/>
  </Controls>
</Response>
```

| XML       | Тип XML                   | Тип в Typescript   | Кратность | Назначение / формат                   |
| --------- | ------------------------- | ------------------ | :-------: | ------------------------------------- |
| `Control` | [`Control`](#xml-control) | `models.Control[]` |  `0..*`   | Массив элементов (может быть пустым). |

Поля вложенных элементов: [`Controls`](#xml-controls).

Структура [запроса](#xml-methodcontrolsget) и [ответа](#xml-controls).

### `MethodDefaultDestructorExecute`

Выполняет деструктор по умолчанию.

**Запрос**

```xml
<Request>
  <MethodDefaultDestructorExecute
    SessionID="session-id" MethodID="method-id" ObjectID="object-id"
    ClassID="class-id" DoCommit="true"/>
</Request>
```

| XML          | Тип XML                               | Кратность | Назначение / формат    |
| ------------ | ------------------------------------- | :-------: | ---------------------- |
| `@SessionID` | `string`                              |  `0..1`   | Идентификатор сессии.  |
| `@MethodID`  | `string`                              |  `0..1`   | Идентификатор метода.  |
| `@ObjectID`  | `string`                              |  `0..1`   | Идентификатор объекта. |
| `@ClassID`   | `string`                              |  `0..1`   | Идентификатор класса.  |
| `@DoCommit`  | `boolean` (формат зависит от сервера) |  `0..1`   |                        |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-methoddefaultdestructorexecute) и [ответа](xml-structures.md#xml-done).

### `MethodEnd`

Завершает контекст выполнения метода.

**Запрос**

```xml
<Request>
  <MethodEnd SessionID="session-id" FrameID="text" HoldSession="true"/>
</Request>
```

| XML            | Тип XML                               | Тип в Typescript | Кратность | Назначение / формат                                 |
| -------------- | ------------------------------------- | ---------------- | :-------: | --------------------------------------------------- |
| `@SessionID`   | `string`                              | `string`         |  `0..1`   | Идентификатор сессии.                               |
| `@FrameID`     | `string`                              | `string`         |  `0..1`   | Идентификатор контекста из ответа на `MethodBegin`. |
| `@HoldSession` | `boolean` (формат зависит от сервера) | —                |  `0..1`   |                                                     |

**Успешный ответ**

```xml
<Response>
  <MethodFrame FrameID="text"/>
</Response>
```

| XML        | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                        |
| ---------- | -------- | --------------------- | :-------: | ------------------------------------------ |
| `@FrameID` | `string` | `string \| undefined` |  `0..1`   | Идентификатор формы (может отсутствовать). |

Структура [запроса](#xml-methodend) и [ответа](#xml-methodframe).

### `MethodExecute`

Выполняет метод.

**Запрос**

```xml
<Request>
  <MethodExecute
    SessionID="session-id" MethodID="method-id" SubMethodKey="text" ClassID="class-id"
    ObjectID="object-id" OptimizedGridUpdates="true" RefillState="true" DoCommit="true"
    RefreshInterfacePackage="true" FillOutParameters="true" AssignLobParameters="true"
    ResultValueAsObject="true">
    <ControlsStates>
      <ControlState ID="text" Value="text">
        <GridEvents>
          <!-- варианты элемента: см. таблицу -->
        </GridEvents>
      </ControlState>
    </ControlsStates>
    <PLPCallParameters>
      <PLPCallParameter>
        <SourcePLPCallItem><!-- структура: PLPCallItem --></SourcePLPCallItem>
        <TargetPLPCallItem><!-- структура: PLPCallItem --></TargetPLPCallItem>
      </PLPCallParameter>
    </PLPCallParameters>
  </MethodExecute>
</Request>
```

| XML                                  | Тип XML                                     | Тип в Typescript                         | Кратность | Назначение / формат                                    |
| ------------------------------------ | ------------------------------------------- | ---------------------------------------- | :-------: | ------------------------------------------------------ |
| `@SessionID`                         | `string`                                    | `string`                                 |  `0..1`   | Идентификатор сессии.                                  |
| `@MethodID`                          | `string`                                    | `string`                                 |  `0..1`   | Идентификатор метода.                                  |
| `@SubMethodKey`                      | `string`                                    | —                                        |  `0..1`   | Ключ контекста подметода.                              |
| `@ClassID`                           | `string`                                    | —                                        |  `0..1`   | Идентификатор класса.                                  |
| `@ObjectID`                          | `string`                                    | —                                        |  `0..1`   | Идентификатор объекта.                                 |
| `@OptimizedGridUpdates`              | `boolean` (формат зависит от сервера)       | `boolean \| undefined`                   |  `0..1`   | Оптимизированные обновления грида.                     |
| `ControlsStates`                     | [`ControlsStates`](#xml-controlsstates)     | `models.ControlState[] \| undefined`     |  `0..1`   | Состояния элементов формы.                             |
| `ControlsStates/ControlState`        | [`ControlState`](#xml-controlstate)         | `models.ControlState[] \| undefined`     |  `0..*`   |                                                        |
| `@RefillState`                       | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `@DoCommit`                          | `boolean` (формат зависит от сервера)       | `boolean \| undefined`                   |  `0..1`   | Флаг подтверждения транзакции.                         |
| `@RefreshInterfacePackage`           | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `@FillOutParameters`                 | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `@AssignLobParameters`               | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `PLPCallParameters`                  | контейнер                                   | `models.PLPCallParameter[] \| undefined` |  `0..1`   | Параметры PLP-вызовов (может быть один или несколько). |
| `PLPCallParameters/PLPCallParameter` | [`PLPCallParameter`](#xml-plpcallparameter) | `models.PLPCallParameter[] \| undefined` |  `0..*`   |                                                        |
| `@ResultValueAsObject`               | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |

**Успешный ответ**

```xml
<Response>
  <Result Value="text">
    <ControlsStates>
      <ControlState ID="text" Value="text">
        <GridEvents>
          <!-- варианты элемента: см. таблицу -->
        </GridEvents>
      </ControlState>
    </ControlsStates>
    <MethodParameterValue>
      <parameter><!-- структура: MethodParameter --></parameter>
      <value>value</value>
    </MethodParameterValue>
  </Result>
</Response>
```

| XML                           | Тип XML                                             | Тип в Typescript        | Кратность | Назначение / формат                                                                               |
| ----------------------------- | --------------------------------------------------- | ----------------------- | :-------: | ------------------------------------------------------------------------------------------------- |
| `ControlsStates`              | [`ControlsStates`](#xml-controlsstates)             | `models.ControlState[]` |  `0..1`   | Состояния элементов (может быть один или несколько).                                              |
| `ControlsStates/ControlState` | [`ControlState`](#xml-controlstate)                 | `models.ControlState[]` |  `0..*`   |                                                                                                   |
| `MethodParameterValue`        | [`MethodParameterValue`](#xml-methodparametervalue) | —                       |  `0..*`   |                                                                                                   |
| `@Value`                      | `string`                                            | `string \| undefined`   |    `1`    | Возвращаемое значение метода в строковом виде. Если значение не задано, передаётся пустая строка. |

Поля вложенных элементов: [`Result` (ответ на MethodExecute)](#xml-result-ответ-на-methodexecute).

Структура [запроса](#xml-methodexecute) и [ответа](#xml-result-ответ-на-methodexecute).

### `MethodGridStateChange`

Обновляет состояние таблицы метода.

**Запрос**

```xml
<Request>
  <MethodGridStateChange SessionID="session-id" MethodID="method-id" ControlID="text">
    <GridCommands>
      <GridCommand Command="text" Index="1" Count="1"/>
    </GridCommands>
  </MethodGridStateChange>
</Request>
```

| XML                        | Тип XML                           | Кратность | Назначение / формат                |
| -------------------------- | --------------------------------- | :-------: | ---------------------------------- |
| `@SessionID`               | `string`                          |  `0..1`   | Идентификатор сессии.              |
| `@MethodID`                | `string`                          |  `0..1`   | Идентификатор метода.              |
| `@ControlID`               | `string`                          |  `0..1`   | Идентификатор элемента управления. |
| `GridCommands`             | контейнер                         |  `0..1`   |                                    |
| `GridCommands/GridCommand` | [`GridCommand`](#xml-gridcommand) |  `0..*`   |                                    |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-methodgridstatechange) и [ответа](xml-structures.md#xml-done).

### `MethodPLPCallItemValueGet`

Возвращает значение элемента PLP-вызова.

**Запрос**

```xml
<Request>
  <MethodPLPCallItemValueGet SessionID="session-id">
    <PLPCallItem>
      <!-- варианты элемента: см. таблицу -->
    </PLPCallItem>
  </MethodPLPCallItemValueGet>
</Request>
```

| XML           | Тип XML                           | Кратность | Назначение / формат   |
| ------------- | --------------------------------- | :-------: | --------------------- |
| `@SessionID`  | `string`                          |  `0..1`   | Идентификатор сессии. |
| `PLPCallItem` | [`PLPCallItem`](#xml-plpcallitem) |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <Result Value="text"/>
</Response>
```

| XML      | Тип XML  | Кратность | Назначение / формат |
| -------- | -------- | :-------: | ------------------- |
| `@Value` | `string` |  `0..1`   |                     |

Структура [запроса](#xml-methodplpcallitemvalueget) и [ответа](#xml-result-ответ-на-methodplpcallitemvalueget).

### `MethodParametersGet`

Возвращает параметры метода.

**Запрос**

```xml
<Request>
  <MethodParametersGet SessionID="session-id" MethodID="method-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |
| `@MethodID`  | `string` | `string`         |  `0..1`   | Идентификатор метода. |

**Успешный ответ**

```xml
<Response>
  <MethodParameters>
    <MethodParameter
      ShortName="text" ClassID="class-id" Position="1" ReferenceType="text"
      Bindings="text" DefaultValue="text" ViewID="view-id" ViewClassID="text"
      ViewFilter="text" Direction="text"/>
  </MethodParameters>
</Response>
```

| XML               | Тип XML                                   | Тип в Typescript           | Кратность | Назначение / формат                    |
| ----------------- | ----------------------------------------- | -------------------------- | :-------: | -------------------------------------- |
| `MethodParameter` | [`MethodParameter`](#xml-methodparameter) | `models.MethodParameter[]` |  `0..*`   | Массив параметров (может быть пустым). |

Поля вложенных элементов: [`MethodParameters`](#xml-methodparameters).

Структура [запроса](#xml-methodparametersget) и [ответа](#xml-methodparameters).

### `MethodPrintTemplateGet`

Возвращает шаблон печати метода.

**Запрос**

```xml
<Request>
  <MethodPrintTemplateGet SessionID="session-id" PrintMethodTemplateID="text"/>
</Request>
```

| XML                      | Тип XML  | Кратность | Назначение / формат   |
| ------------------------ | -------- | :-------: | --------------------- |
| `@SessionID`             | `string` |  `0..1`   | Идентификатор сессии. |
| `@PrintMethodTemplateID` | `string` |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <PrintMethodTemplate Text="text"/>
</Response>
```

| XML     | Тип XML  | Кратность | Назначение / формат                                |
| ------- | -------- | :-------: | -------------------------------------------------- |
| `@Text` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-methodprinttemplateget) и [ответа](#xml-printmethodtemplate).

### `MethodQualificatorContainsReferenceCheck`

Проверяет наличие ссылки в квалификаторе.

**Запрос**

```xml
<Request>
  <MethodQualificatorContainsReferenceCheck
    SessionID="session-id" MethodID="method-id" ClassID="class-id" Qualificator="text"/>
</Request>
```

| XML             | Тип XML  | Кратность | Назначение / формат   |
| --------------- | -------- | :-------: | --------------------- |
| `@SessionID`    | `string` |  `0..1`   | Идентификатор сессии. |
| `@MethodID`     | `string` |  `0..1`   | Идентификатор метода. |
| `@ClassID`      | `string` |  `0..1`   | Идентификатор класса. |
| `@Qualificator` | `string` |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <QualificatorReferenceInfo ClassID="class-id" DelimiterPosInQualificator="text"/>
</Response>
```

| XML                           | Тип XML  | Кратность | Назначение / формат   |
| ----------------------------- | -------- | :-------: | --------------------- |
| `@ClassID`                    | `string` |  `0..1`   | Идентификатор класса. |
| `@DelimiterPosInQualificator` | `string` |  `0..1`   |                       |

Структура [запроса](#xml-methodqualificatorcontainsreferencecheck) и [ответа](#xml-qualificatorreferenceinfo).

### `MethodQualificatorInfoGet`

Возвращает сведения о квалификаторе метода.

**Запрос**

```xml
<Request>
  <MethodQualificatorInfoGet
    SessionID="session-id" MethodID="method-id" ClassID="class-id" Qualificator="text"/>
</Request>
```

| XML             | Тип XML  | Кратность | Назначение / формат   |
| --------------- | -------- | :-------: | --------------------- |
| `@SessionID`    | `string` |  `0..1`   | Идентификатор сессии. |
| `@MethodID`     | `string` |  `0..1`   | Идентификатор метода. |
| `@ClassID`      | `string` |  `0..1`   | Идентификатор класса. |
| `@Qualificator` | `string` |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <QualificatorInfo
    ClassID="class-id" BaseClassID="text" Name="text" TargetClassID="text"/>
</Response>
```

| XML              | Тип XML  | Кратность | Назначение / формат            |
| ---------------- | -------- | :-------: | ------------------------------ |
| `@ClassID`       | `string` |  `0..1`   | Идентификатор класса.          |
| `@BaseClassID`   | `string` |  `0..1`   | Идентификатор базового класса. |
| `@Name`          | `string` |  `0..1`   |                                |
| `@TargetClassID` | `string` |  `0..1`   | Идентификатор целевого класса. |

Структура [запроса](#xml-methodqualificatorinfoget) и [ответа](#xml-qualificatorinfo).

### `MethodShortInfoGet`

Возвращает краткие сведения о методе.

**Запрос**

```xml
<Request>
  <MethodShortInfoGet
    SessionID="session-id" ClassID="class-id" MethodID="method-id"
    MethodShortName="text"/>
</Request>
```

| XML                | Тип XML  | Кратность | Назначение / формат   |
| ------------------ | -------- | :-------: | --------------------- |
| `@SessionID`       | `string` |  `0..1`   | Идентификатор сессии. |
| `@ClassID`         | `string` |  `0..1`   | Идентификатор класса. |
| `@MethodID`        | `string` |  `0..1`   | Идентификатор метода. |
| `@MethodShortName` | `string` |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <MethodShortInfo ID="text" Name="text" ShortName="text"/>
</Response>
```

| XML          | Тип XML  | Кратность | Назначение / формат                                |
| ------------ | -------- | :-------: | -------------------------------------------------- |
| `@ID`        | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@Name`      | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@ShortName` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-methodshortinfoget) и [ответа](#xml-methodshortinfo).

### `MethodValidate`

Запускает проверку метода.

**Запрос**

```xml
<Request>
  <MethodValidate
    SessionID="session-id" MethodID="method-id" SubMethodKey="text" ClassID="class-id"
    ObjectID="object-id" OptimizedGridUpdates="true" RefillState="true" DoCommit="true"
    RefreshInterfacePackage="true" FillOutParameters="true" AssignLobParameters="true"
    GetDebugText="true" Type="text" Info="text">
    <ControlsStates>
      <ControlState ID="text" Value="text">
        <GridEvents>
          <!-- варианты элемента: см. таблицу -->
        </GridEvents>
      </ControlState>
    </ControlsStates>
    <PLPCallParameters>
      <PLPCallParameter>
        <SourcePLPCallItem><!-- структура: PLPCallItem --></SourcePLPCallItem>
        <TargetPLPCallItem><!-- структура: PLPCallItem --></TargetPLPCallItem>
      </PLPCallParameter>
    </PLPCallParameters>
    <OutPLPCallParameters>
      <PLPCallParameter>
        <SourcePLPCallItem><!-- структура: PLPCallItem --></SourcePLPCallItem>
        <TargetPLPCallItem><!-- структура: PLPCallItem --></TargetPLPCallItem>
      </PLPCallParameter>
    </OutPLPCallParameters>
  </MethodValidate>
</Request>
```

| XML                                     | Тип XML                                     | Тип в Typescript                         | Кратность | Назначение / формат                                    |
| --------------------------------------- | ------------------------------------------- | ---------------------------------------- | :-------: | ------------------------------------------------------ |
| `@SessionID`                            | `string`                                    | `string`                                 |  `0..1`   | Идентификатор сессии.                                  |
| `@MethodID`                             | `string`                                    | `string`                                 |  `0..1`   | Идентификатор метода.                                  |
| `@SubMethodKey`                         | `string`                                    | —                                        |  `0..1`   | Ключ контекста подметода.                              |
| `@ClassID`                              | `string`                                    | —                                        |  `0..1`   | Идентификатор класса.                                  |
| `@ObjectID`                             | `string`                                    | —                                        |  `0..1`   | Идентификатор объекта.                                 |
| `@OptimizedGridUpdates`                 | `boolean` (формат зависит от сервера)       | `boolean \| undefined`                   |  `0..1`   | Оптимизированные обновления грида.                     |
| `ControlsStates`                        | [`ControlsStates`](#xml-controlsstates)     | `models.ControlState[] \| undefined`     |  `0..1`   | Состояния элементов формы.                             |
| `ControlsStates/ControlState`           | [`ControlState`](#xml-controlstate)         | `models.ControlState[] \| undefined`     |  `0..*`   |                                                        |
| `@RefillState`                          | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `@DoCommit`                             | `boolean` (формат зависит от сервера)       | `boolean \| undefined`                   |  `0..1`   | Флаг подтверждения транзакции.                         |
| `@RefreshInterfacePackage`              | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `@FillOutParameters`                    | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `@AssignLobParameters`                  | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `@GetDebugText`                         | `boolean` (формат зависит от сервера)       | `boolean \| undefined`                   |  `0..1`   | Получать ли отладочный текст.                          |
| `@Type`                                 | `string`                                    | `models.ValidateType \| undefined`       |  `0..1`   | Тип события валидации. Клиент поддерживает `VALIDATE`. |
| `@Info`                                 | `string`                                    | `string`                                 |  `0..1`   | Значение переменной `P_INFO`.                          |
| `PLPCallParameters`                     | контейнер                                   | `models.PLPCallParameter[] \| undefined` |  `0..1`   | Параметры PLP-вызовов.                                 |
| `PLPCallParameters/PLPCallParameter`    | [`PLPCallParameter`](#xml-plpcallparameter) | `models.PLPCallParameter[] \| undefined` |  `0..*`   |                                                        |
| `OutPLPCallParameters`                  | контейнер                                   | —                                        |  `0..1`   |                                                        |
| `OutPLPCallParameters/PLPCallParameter` | [`PLPCallParameter`](#xml-plpcallparameter) | —                                        |  `0..*`   |                                                        |

**Успешный ответ**

```xml
<Response>
  <Validate Info="text" DebugText="text" ObjectID="object-id">
    <ControlsStates>
      <ControlState ID="text" Value="text">
        <GridEvents>
          <!-- варианты элемента: см. таблицу -->
        </GridEvents>
      </ControlState>
    </ControlsStates>
    <MethodParameterValue>
      <parameter><!-- структура: MethodParameter --></parameter>
      <value>value</value>
    </MethodParameterValue>
  </Validate>
</Response>
```

| XML                           | Тип XML                                             | Тип в Typescript        | Кратность | Назначение / формат                                  |
| ----------------------------- | --------------------------------------------------- | ----------------------- | :-------: | ---------------------------------------------------- |
| `ControlsStates`              | [`ControlsStates`](#xml-controlsstates)             | `models.ControlState[]` |  `0..1`   | Состояния элементов (может быть один или несколько). |
| `ControlsStates/ControlState` | [`ControlState`](#xml-controlstate)                 | `models.ControlState[]` |  `0..*`   |                                                      |
| `MethodParameterValue`        | [`MethodParameterValue`](#xml-methodparametervalue) | —                       |  `0..*`   |                                                      |
| `@Info`                       | `string`                                            | —                       |  `0..1`   |                                                      |
| `@DebugText`                  | `string`                                            | `string \| undefined`   |  `0..1`   | Отладочный текст.                                    |
| `@ObjectID`                   | `string`                                            | `string \| undefined`   |  `0..1`   | Идентификатор объекта.                               |

Поля вложенных элементов: [`Validate`](#xml-validate).

Структура [запроса](#xml-methodvalidate) и [ответа](#xml-validate).

### `MethodValidateDefault`

Запускает проверку метода по умолчанию.

**Запрос**

```xml
<Request>
  <MethodValidateDefault
    SessionID="session-id" MethodID="method-id" SubMethodKey="text" ClassID="class-id"
    ObjectID="object-id" OptimizedGridUpdates="true" DoCommit="true" Info="text"
    DebugLevel="text" IsCalledFromAnotherMethod="true" ReadOnly="true"
    LockObjectClassID="text" GetDebugText="true"/>
</Request>
```

| XML                          | Тип XML                               | Тип в Typescript        | Кратность | Назначение / формат                        |
| ---------------------------- | ------------------------------------- | ----------------------- | :-------: | ------------------------------------------ |
| `@SessionID`                 | `string`                              | `string`                |  `0..1`   | Идентификатор сессии.                      |
| `@MethodID`                  | `string`                              | `string`                |  `0..1`   | Идентификатор метода.                      |
| `@SubMethodKey`              | `string`                              | —                       |  `0..1`   | Ключ контекста подметода.                  |
| `@ClassID`                   | `string`                              | `string`                |  `0..1`   | Идентификатор класса.                      |
| `@ObjectID`                  | `string`                              | `string[] \| undefined` |  `0..1`   | Идентификатор объекта.                     |
| `@OptimizedGridUpdates`      | `boolean` (формат зависит от сервера) | `boolean \| undefined`  |  `0..1`   | Оптимизированные обновления грида.         |
| `@DoCommit`                  | `boolean` (формат зависит от сервера) | `boolean \| undefined`  |  `0..1`   | Флаг подтверждения транзакции.             |
| `@Info`                      | `string`                              | `string \| undefined`   |  `0..1`   | Значение переменной `P_INFO`.              |
| `@DebugLevel`                | `string`                              | `number \| undefined`   |  `0..1`   | Уровень отладки.                           |
| `@IsCalledFromAnotherMethod` | `boolean` (формат зависит от сервера) | `boolean \| undefined`  |  `0..1`   | Вызывается ли операция из другой операции. |
| `@ReadOnly`                  | `boolean` (формат зависит от сервера) | `boolean \| undefined`  |  `0..1`   | Флаг только для чтения.                    |
| `@LockObjectClassID`         | `string`                              | `string \| undefined`   |  `0..1`   | Идентификатор ТБП для блокировки.          |
| `@GetDebugText`              | `boolean` (формат зависит от сервера) | `boolean \| undefined`  |  `0..1`   | Получать ли отладочный текст.              |

**Успешный ответ**

```xml
<Response>
  <Validate Info="text" DebugText="text" ObjectID="object-id">
    <ControlsStates>
      <ControlState ID="text" Value="text">
        <GridEvents>
          <!-- варианты элемента: см. таблицу -->
        </GridEvents>
      </ControlState>
    </ControlsStates>
    <MethodParameterValue>
      <parameter><!-- структура: MethodParameter --></parameter>
      <value>value</value>
    </MethodParameterValue>
  </Validate>
</Response>
```

| XML                           | Тип XML                                             | Тип в Typescript        | Кратность | Назначение / формат                                  |
| ----------------------------- | --------------------------------------------------- | ----------------------- | :-------: | ---------------------------------------------------- |
| `ControlsStates`              | [`ControlsStates`](#xml-controlsstates)             | `models.ControlState[]` |  `0..1`   | Состояния элементов (может быть один или несколько). |
| `ControlsStates/ControlState` | [`ControlState`](#xml-controlstate)                 | `models.ControlState[]` |  `0..*`   |                                                      |
| `MethodParameterValue`        | [`MethodParameterValue`](#xml-methodparametervalue) | —                       |  `0..*`   |                                                      |
| `@Info`                       | `string`                                            | —                       |  `0..1`   |                                                      |
| `@DebugText`                  | `string`                                            | `string \| undefined`   |  `0..1`   | Отладочный текст.                                    |
| `@ObjectID`                   | `string`                                            | `string \| undefined`   |  `0..1`   | Идентификатор объекта.                               |

Поля вложенных элементов: [`Validate`](#xml-validate).

Структура [запроса](#xml-methodvalidatedefault) и [ответа](#xml-validate).

### `MethodVariablesGet`

Возвращает переменные метода.

**Запрос**

```xml
<Request>
  <MethodVariablesGet SessionID="session-id" MethodID="method-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |
| `@MethodID`  | `string` | `string`         |  `0..1`   | Идентификатор метода. |

**Успешный ответ**

```xml
<Response>
  <MethodVariables>
    <MethodVariable
      ShortName="text" ClassID="class-id" Position="1" ReferenceType="text"
      Bindings="text" DefaultValue="text" ViewID="view-id" ViewClassID="text"
      ViewFilter="text" Direction="text"/>
  </MethodVariables>
</Response>
```

| XML              | Тип XML                                 | Тип в Typescript          | Кратность | Назначение / формат                    |
| ---------------- | --------------------------------------- | ------------------------- | :-------: | -------------------------------------- |
| `MethodVariable` | [`MethodVariable`](#xml-methodvariable) | `models.MethodVariable[]` |  `0..*`   | Массив переменных (может быть пустым). |

Поля вложенных элементов: [`MethodVariables`](#xml-methodvariables).

Структура [запроса](#xml-methodvariablesget) и [ответа](#xml-methodvariables).

### `SavePointDelete`

Удаляет точку сохранения.

**Запрос**

```xml
<Request>
  <SavePointDelete SessionID="session-id" SavePoint="1"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@SavePoint` | `int`    |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Структура [запроса](#xml-savepointdelete) и [ответа](xml-structures.md#xml-done).

### `SavePointRollback`

Откатывает изменения до точки сохранения.

**Запрос**

```xml
<Request>
  <SavePointRollback SessionID="session-id" SavePoint="1"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@SavePoint` | `int`    |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Структура [запроса](#xml-savepointrollback) и [ответа](xml-structures.md#xml-done).

### `SavePointSet`

Создаёт точку сохранения.

**Запрос**

```xml
<Request>
  <SavePointSet SessionID="session-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |

**Успешный ответ**

```xml
<Response>
  <SavePoint Value="1"/>
</Response>
```

| XML      | Тип XML | Кратность | Назначение / формат |
| -------- | ------- | :-------: | ------------------- |
| `@Value` | `int`   |  `0..1`   |                     |

Структура [запроса](#xml-savepointset) и [ответа](#xml-savepoint).

### `SubMethodBegin`

Открывает контекст подметода.

**Запрос**

```xml
<Request>
  <SubMethodBegin SessionID="session-id" MethodID="method-id" SubMethodID="text"/>
</Request>
```

| XML            | Тип XML  | Кратность | Назначение / формат   |
| -------------- | -------- | :-------: | --------------------- |
| `@SessionID`   | `string` |  `0..1`   | Идентификатор сессии. |
| `@MethodID`    | `string` |  `0..1`   | Идентификатор метода. |
| `@SubMethodID` | `string` |  `0..1`   |                       |

**Успешный ответ**

```xml
<Response>
  <SubMethodFrame SubMethodKey="text"/>
</Response>
```

| XML             | Тип XML  | Кратность | Назначение / формат       |
| --------------- | -------- | :-------: | ------------------------- |
| `@SubMethodKey` | `string` |  `0..1`   | Ключ контекста подметода. |

Структура [запроса](#xml-submethodbegin) и [ответа](#xml-submethodframe).

### `SubMethodEnd`

Завершает контекст подметода.

**Запрос**

```xml
<Request>
  <SubMethodEnd SessionID="session-id" MethodID="method-id" SubMethodKey="text"/>
</Request>
```

| XML             | Тип XML  | Кратность | Назначение / формат       |
| --------------- | -------- | :-------: | ------------------------- |
| `@SessionID`    | `string` |  `0..1`   | Идентификатор сессии.     |
| `@MethodID`     | `string` |  `0..1`   | Идентификатор метода.     |
| `@SubMethodKey` | `string` |  `0..1`   | Ключ контекста подметода. |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-submethodend) и [ответа](xml-structures.md#xml-done).

## XML-структуры

<a name="xml-bindingserror"></a>

### `BindingsError`

```xml
<BindingsError DrivenStatement="text" LeadingStatement="text" Relation="text"/>
```

Отдельного типа в библиотеке нет.

| XML                 | Тип XML  | Кратность | Назначение / формат                                |
| ------------------- | -------- | :-------: | -------------------------------------------------- |
| `@DrivenStatement`  | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@LeadingStatement` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@Relation`         | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-changesrollback"></a>

### `ChangesRollback`

```xml
<ChangesRollback SessionID="session-id" UnlockObjects="true"/>
```

Откатывает изменения.

Отдельного типа в библиотеке нет.

| XML              | Тип XML                               | Кратность | Назначение / формат   |
| ---------------- | ------------------------------------- | :-------: | --------------------- |
| `@SessionID`     | `string`                              |  `0..1`   | Идентификатор сессии. |
| `@UnlockObjects` | `boolean` (формат зависит от сервера) |  `0..1`   |                       |

<a name="xml-classmethodsget"></a>

### `ClassMethodsGet`

```xml
<ClassMethodsGet SessionID="session-id" ClassID="class-id" WithGroups="true"/>
```

Возвращает методы класса.

[`xml.ClassMethodsGet`](../../src/xml/requests.ts). Запрос операций ТБП.

```ts
export interface ClassMethodsGet {
  "@SessionID": string;
  "@ClassID": string;
}
```

| XML           | Тип XML                               | Тип в Typescript | Кратность | Назначение / формат   |
| ------------- | ------------------------------------- | ---------------- | :-------: | --------------------- |
| `@SessionID`  | `string`                              | `string`         |  `0..1`   | Идентификатор сессии. |
| `@ClassID`    | `string`                              | `string`         |  `0..1`   | Короткое имя класса.  |
| `@WithGroups` | `boolean` (формат зависит от сервера) | —                |  `0..1`   |                       |

<a name="xml-classmethodsgroupsystemmembersget"></a>

### `ClassMethodsGroupSystemMembersGet`

```xml
<ClassMethodsGroupSystemMembersGet SessionID="session-id" GroupID="text"/>
```

Возвращает методы системной группы.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@GroupID`   | `string` |  `0..1`   | Идентификатор группы. |

<a name="xml-methodgroupmembers"></a>

### `MethodGroupMembers`

```xml
<MethodGroupMembers>
  <MethodInfo><!-- структура: MethodInfo --></MethodInfo>
</MethodGroupMembers>
```

Отдельного типа в библиотеке нет.

| XML          | Тип XML                         | Кратность | Назначение / формат |
| ------------ | ------------------------------- | :-------: | ------------------- |
| `MethodInfo` | [`MethodInfo`](#xml-methodinfo) |  `0..*`   |                     |

<a name="xml-classmethodsgroupuseradd"></a>

### `ClassMethodsGroupUserAdd`

```xml
<ClassMethodsGroupUserAdd SessionID="session-id" ClassID="class-id" Name="text"/>
```

Создаёт пользовательскую группу методов.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@ClassID`   | `string` |  `0..1`   | Идентификатор класса. |
| `@Name`      | `string` |  `0..1`   |                       |

<a name="xml-methodsgroupuser"></a>

### `MethodsGroupUser`

```xml
<MethodsGroupUser ID="text"/>
```

Отдельного типа в библиотеке нет.

| XML   | Тип XML  | Кратность | Назначение / формат                                |
| ----- | -------- | :-------: | -------------------------------------------------- |
| `@ID` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-classmethodsgroupuserdelete"></a>

### `ClassMethodsGroupUserDelete`

```xml
<ClassMethodsGroupUserDelete SessionID="session-id" ID="text"/>
```

Удаляет пользовательскую группу методов.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@ID`        | `string` |  `0..1`   |                       |

<a name="xml-classmethodsgroupusermemberadd"></a>

### `ClassMethodsGroupUserMemberAdd`

```xml
<ClassMethodsGroupUserMemberAdd
  SessionID="session-id" GroupID="text" MethodID="method-id"/>
```

Добавляет метод в пользовательскую группу.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@GroupID`   | `string` |  `0..1`   | Идентификатор группы. |
| `@MethodID`  | `string` |  `0..1`   | Идентификатор метода. |

<a name="xml-classmethodsgroupusermemberdelete"></a>

### `ClassMethodsGroupUserMemberDelete`

```xml
<ClassMethodsGroupUserMemberDelete
  SessionID="session-id" GroupID="text" MethodID="method-id"/>
```

Убирает метод из пользовательской группы.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@GroupID`   | `string` |  `0..1`   | Идентификатор группы. |
| `@MethodID`  | `string` |  `0..1`   | Идентификатор метода. |

<a name="xml-classmethodsgroupuserupdate"></a>

### `ClassMethodsGroupUserUpdate`

```xml
<ClassMethodsGroupUserUpdate SessionID="session-id" ID="text" Name="text"/>
```

Обновляет пользовательскую группу методов.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@ID`        | `string` |  `0..1`   |                       |
| `@Name`      | `string` |  `0..1`   |                       |

<a name="xml-classmethodsgroupssystemget"></a>

### `ClassMethodsGroupsSystemGet`

```xml
<ClassMethodsGroupsSystemGet SessionID="session-id" ClassID="class-id"/>
```

Возвращает системные группы методов класса.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@ClassID`   | `string` |  `0..1`   | Идентификатор класса. |

<a name="xml-methodsgroups-системные-группы"></a>

### `MethodsGroups` (системные группы)

```xml
<MethodsGroups>
  <MethodsGroup><!-- структура: MethodsGroup --></MethodsGroup>
</MethodsGroups>
```

Отдельного типа в библиотеке нет.

| XML            | Тип XML                             | Кратность | Назначение / формат |
| -------------- | ----------------------------------- | :-------: | ------------------- |
| `MethodsGroup` | [`MethodsGroup`](#xml-methodsgroup) |  `0..*`   |                     |

<a name="xml-classmethodsgroupsuserget"></a>

### `ClassMethodsGroupsUserGet`

```xml
<ClassMethodsGroupsUserGet SessionID="session-id" ClassID="class-id"/>
```

Возвращает пользовательские группы методов класса.

[`xml.ClassMethodsGroupsUserGet`](../../src/xml/requests.ts) входит в `xml.RequestBody`.
Публичного метода `Client` для этой команды нет.

```ts
export interface ClassMethodsGroupsUserGet {
  "@SessionID": string;
  "@ClassID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | —                |  `0..1`   | Идентификатор сессии. |
| `@ClassID`   | `string` | —                |  `0..1`   | Идентификатор класса. |

<a name="xml-methodsgroups-пользовательские-группы"></a>

### `MethodsGroups` (пользовательские группы)

```xml
<MethodsGroups>
  <MethodsGroup><!-- структура: MethodsGroup --></MethodsGroup>
</MethodsGroups>
```

Отдельного типа в библиотеке нет.

| XML            | Тип XML                             | Кратность | Назначение / формат |
| -------------- | ----------------------------------- | :-------: | ------------------- |
| `MethodsGroup` | [`MethodsGroup`](#xml-methodsgroup) |  `0..*`   |                     |

<a name="xml-methods-методы-класса"></a>

### `Methods` (методы класса)

```xml
<Methods>
  <Method><!-- структура: Method (описание метода) --></Method>
</Methods>
```

[`xml.Methods`](../../src/xml/responses.ts). Список операций.

```ts
export interface Methods {
  Method?: Method | Method[];
}
```

| XML      | Тип XML                                                   | Тип в Typescript  | Кратность | Назначение / формат                  |
| -------- | --------------------------------------------------------- | ----------------- | :-------: | ------------------------------------ |
| `Method` | [`Method` (описание метода)](#xml-method-описание-метода) | `models.Method[]` |  `0..*`   | Массив операций (может быть пустым). |

<a name="xml-control"></a>

### `Control`

```xml
<Control
  ID="text" MethodID="method-id" Qualifier="text" Control="text" Caption="text"
  ParentID="text" Top="1" Left="1" Height="1" Width="1" TabIndex="1" Position="1"
  Properties="text" ValidateName="text" ClassID="class-id" Depend="text"
  ViewClassID="text" ViewID="view-id" ViewAlias="text" Tips="text"/>
```

[`xml.Control`](../../src/xml/responses.ts). Описание элемента формы.

```ts
export interface Control {
  "@ID": string;
  "@MethodID": string;
  "@Qualifier": string;
  "@Control": ControlType;
  "@Caption": string;
  "@Top": string;
  "@Left": string;
  "@Height": string;
  "@Width": string;
  "@TabIndex": string;
  "@Position": string;
  "@ValidateName": string;
  "@ParentID": string;
  "@ClassID"?: string;
  "@Depend"?: string;
  "@Properties"?: string;
  "@Tips"?: string;
}
```

| XML             | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                                                                                                                       |
| --------------- | -------- | --------------------- | :-------: | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `@ID`           | `string` | `string`              |    `1`    | Идентификатор элемента. Если значение не задано, передаётся пустая строка.                                                                |
| `@MethodID`     | `string` | `string`              |    `1`    | Идентификатор метода. Если значение не задано, передаётся пустая строка.                                                                  |
| `@Qualifier`    | `string` | `string`              |    `1`    | Квалификатор. Если значение не задано, передаётся пустая строка.                                                                          |
| `@Control`      | `string` | `models.ControlType`  |    `1`    | Тип элемента формы. Например, текстовое поле или кнопка. Если значение не задано, передаётся пустая строка.                               |
| `@Caption`      | `string` | `string`              |    `1`    | Заголовок. Если значение не задано, передаётся пустая строка.                                                                             |
| `@ParentID`     | `string` | `string \| undefined` |    `1`    | Идентификатор родительского элемента. Это число, но иногда приходит как `ParentID=""`. Если значение не задано, передаётся пустая строка. |
| `@Top`          | `int`    | `string`              |    `1`    | Количество пикселей отступа от верхнего края формы.                                                                                       |
| `@Left`         | `int`    | `string`              |    `1`    | Количество пикселей отступа от левого края формы.                                                                                         |
| `@Height`       | `int`    | `string`              |    `1`    | Высота элемента в пикселях.                                                                                                               |
| `@Width`        | `int`    | `string`              |    `1`    | Ширина элемента в пикселях.                                                                                                               |
| `@TabIndex`     | `int`    | `string`              |    `1`    | Индекс табуляции.                                                                                                                         |
| `@Position`     | `int`    | `string`              |    `1`    | Позиция.                                                                                                                                  |
| `@Properties`   | `string` | `string \| undefined` |  `0..1`   | Свойства.                                                                                                                                 |
| `@ValidateName` | `string` | `string`              |  `0..1`   | Имя для валидации.                                                                                                                        |
| `@ClassID`      | `string` | `string \| undefined` |  `0..1`   | Идентификатор класса.                                                                                                                     |
| `@Depend`       | `string` | `string \| undefined` |  `0..1`   | Зависимость.                                                                                                                              |
| `@ViewClassID`  | `string` | —                     |  `0..1`   |                                                                                                                                           |
| `@ViewID`       | `string` | —                     |  `0..1`   | Идентификатор представления.                                                                                                              |
| `@ViewAlias`    | `string` | —                     |  `0..1`   |                                                                                                                                           |
| `@Tips`         | `string` | `string \| undefined` |  `0..1`   | Подсказка.                                                                                                                                |

<a name="xml-controlstate"></a>

### `ControlState`

```xml
<ControlState ID="text" Value="text">
  <GridEvents>
    <!-- варианты элемента: см. таблицу -->
  </GridEvents>
</ControlState>
```

[`xml.ControlState`](../../src/xml/requests.ts). Состояние элемента управления на форме.

```ts
export interface ControlState {
  "@ID": string;
  "@Value": string;
}
```

[`xml.ControlState`](../../src/xml/requests.ts). Состояние элемента на форме.

```ts
export interface ControlState {
  "@ID": string;
  "@Value": string;
}
```

| XML                     | Тип XML                                                                         | Тип в Typescript | Кратность | Назначение / формат                                |
| ----------------------- | ------------------------------------------------------------------------------- | ---------------- | :-------: | -------------------------------------------------- |
| `@ID`                   | `string`                                                                        | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@Value`                | `string`                                                                        | `string`         |  `0..1`   | Значение элемента.                                 |
| `GridEvents`            | контейнер                                                                       | —                |  `0..1`   |                                                    |
| `GridEvents/(варианты)` | `<RowDelete>` [`RowDelete`](#xml-rowdelete), `<RowSet>` [`RowSet`](#xml-rowset) | —                |  `0..*`   |                                                    |

<a name="xml-cell"></a>

### `Cell`

```xml
<Cell ControlID="text" Value="text"/>
```

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат                                                                   |
| ------------ | -------- | :-------: | ------------------------------------------------------------------------------------- |
| `@ControlID` | `string` |    `1`    | Идентификатор элемента управления. Если значение не задано, передаётся пустая строка. |
| `@Value`     | `string` |    `1`    | Если значение не задано, передаётся пустая строка.                                    |

<a name="xml-gridcommand"></a>

### `GridCommand`

```xml
<GridCommand Command="text" Index="1" Count="1"/>
```

Отдельного типа в библиотеке нет.

| XML        | Тип XML  | Кратность | Назначение / формат |
| ---------- | -------- | :-------: | ------------------- |
| `@Command` | `string` |  `0..1`   |                     |
| `@Index`   | `long`   |  `0..1`   |                     |
| `@Count`   | `int`    |    `1`    |                     |

<a name="xml-rowdelete"></a>

### `RowDelete`

```xml
<RowDelete Index="1"/>
```

Отдельного типа в библиотеке нет.

| XML      | Тип XML | Кратность | Назначение / формат |
| -------- | ------- | :-------: | ------------------- |
| `@Index` | `long`  |    `1`    |                     |

<a name="xml-rowset"></a>

### `RowSet`

```xml
<RowSet Index="1">
  <Cell><!-- структура: Cell --></Cell>
</RowSet>
```

Отдельного типа в библиотеке нет.

| XML      | Тип XML             | Кратность | Назначение / формат |
| -------- | ------------------- | :-------: | ------------------- |
| `@Index` | `long`              |    `1`    |                     |
| `Cell`   | [`Cell`](#xml-cell) |  `0..*`   |                     |

<a name="xml-method-описание-метода"></a>

### `Method` (описание метода)

```xml
<Method
  ID="text" Name="text" ShortName="text" Type="text" FormClassID="text"
  Properties="text" ExtensionProperties="text" Destructor="text" ReportType="text"
  ReportTemplate="text" ScriptID="text" ResultClassID="text" UserDriven="text"
  Distance="1" GroupID="text" FormID="text" BodyWhere="text" SourceID="text"
  ExtensionID="text" CallableShortName="text"/>
```

Описание метода.

[`xml.Method`](../../src/xml/responses.ts). Структура операции.

```ts
export interface Method {
  "@ID": string;
  "@Name": string;
  "@ShortName": string;
  "@Type": MethodType;
  "@FormClassID": string;
  "@Properties": string;
  "@Distance": string;
  "@CallableShortName": string;
  "@ScriptID"?: string;
  "@ResultClassID"?: string;
  "@UserDriven"?: string;
  "@FormID"?: string;
  "@ReportType"?: string;
  "@ReportTemplate"?: string;
}
```

| XML                    | Тип XML  | Тип в Typescript       | Кратность | Назначение / формат                                                     |
| ---------------------- | -------- | ---------------------- | :-------: | ----------------------------------------------------------------------- |
| `@ID`                  | `string` | `string`               |    `1`    | ID операции. Если значение не задано, передаётся пустая строка.         |
| `@Name`                | `string` | `string`               |    `1`    | Полное наименование. Если значение не задано, передаётся пустая строка. |
| `@ShortName`           | `string` | `string`               |    `1`    | Короткое имя. Если значение не задано, передаётся пустая строка.        |
| `@Type`                | `string` | `models.MethodType`    |    `1`    | Тип операции. Если значение не задано, передаётся пустая строка.        |
| `@FormClassID`         | `string` | `string`               |    `1`    | Если значение не задано, передаётся пустая строка.                      |
| `@Properties`          | `string` | `string`               |  `0..1`   | Свойства.                                                               |
| `@ExtensionProperties` | `string` | —                      |  `0..1`   |                                                                         |
| `@Destructor`          | `string` | —                      |  `0..1`   |                                                                         |
| `@ReportType`          | `string` | `string \| undefined`  |  `0..1`   | Тип отчёта.                                                             |
| `@ReportTemplate`      | `string` | `string \| undefined`  |  `0..1`   | Шаблон отчёта.                                                          |
| `@ScriptID`            | `string` | `string \| undefined`  |  `0..1`   | Идентификатор клиент-скрипта.                                           |
| `@ResultClassID`       | `string` | `string \| undefined`  |  `0..1`   | Короткое имя возвращаемого типа операцией.                              |
| `@UserDriven`          | `string` | `boolean \| undefined` |  `0..1`   | Вызывается пользователем.                                               |
| `@Distance`            | `int`    | `string`               |  `0..1`   |                                                                         |
| `@GroupID`             | `string` | —                      |  `0..1`   | Идентификатор группы.                                                   |
| `@FormID`              | `string` | `string \| undefined`  |  `0..1`   | Идентификатор формы.                                                    |
| `@BodyWhere`           | `string` | —                      |  `0..1`   |                                                                         |
| `@SourceID`            | `string` | —                      |  `0..1`   |                                                                         |
| `@ExtensionID`         | `string` | —                      |  `0..1`   |                                                                         |
| `@CallableShortName`   | `string` | `string`               |  `0..1`   | Короткое имя вызываемого объекта.                                       |

<a name="xml-methodaliasesget"></a>

### `MethodAliasesGet`

```xml
<MethodAliasesGet SessionID="session-id" MethodID="method-id"/>
```

Возвращает псевдонимы метода.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@MethodID`  | `string` |  `0..1`   | Идентификатор метода. |

<a name="xml-aliases"></a>

### `Aliases`

```xml
<Aliases>
  <Alias><!-- структура: Alias --></Alias>
</Aliases>
```

Отдельного типа в библиотеке нет.

| XML     | Тип XML               | Кратность | Назначение / формат |
| ------- | --------------------- | :-------: | ------------------- |
| `Alias` | [`Alias`](#xml-alias) |  `0..*`   |                     |

<a name="xml-alias"></a>

### `Alias`

```xml
<Alias
  Alias="text" Type="text" Properties="text" ClassID="class-id" Qualificator="text"
  Position="1"/>
```

Отдельного типа в библиотеке нет.

| XML             | Тип XML  | Кратность | Назначение / формат                                                      |
| --------------- | -------- | :-------: | ------------------------------------------------------------------------ |
| `@Alias`        | `string` |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@Type`         | `string` |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@Properties`   | `string` |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@ClassID`      | `string` |    `1`    | Идентификатор класса. Если значение не задано, передаётся пустая строка. |
| `@Qualificator` | `string` |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@Position`     | `int`    |    `1`    |                                                                          |

<a name="xml-methodbegin"></a>

### `MethodBegin`

```xml
<MethodBegin SessionID="session-id" MethodID="method-id"/>
```

Открывает контекст выполнения метода.

[`xml.MethodBegin`](../../src/xml/requests.ts). Запрос на открытие формы операции.

```ts
export interface MethodBegin {
  "@SessionID": string;
  "@MethodID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |
| `@MethodID`  | `string` | `string`         |  `0..1`   | Идентификатор метода. |

<a name="xml-methodbindingscheck"></a>

### `MethodBindingsCheck`

```xml
<MethodBindingsCheck
  SessionID="session-id" MethodID="method-id" SubMethodKey="text" ClassID="class-id"
  ObjectID="object-id" OptimizedGridUpdates="true" RefillState="true" BindMode="text"
  ForUnderTop="true">
  <ControlsStates>
    <ControlState><!-- структура: ControlState --></ControlState>
  </ControlsStates>
  <InPLPCallParameters>
    <PLPCallParameter><!-- структура: PLPCallParameter --></PLPCallParameter>
  </InPLPCallParameters>
  <OutPLPCallParameters>
    <PLPCallParameter><!-- структура: PLPCallParameter --></PLPCallParameter>
  </OutPLPCallParameters>
</MethodBindingsCheck>
```

Проверяет привязки метода.

Отдельного типа в библиотеке нет.

| XML                                     | Тип XML                                     | Кратность | Назначение / формат       |
| --------------------------------------- | ------------------------------------------- | :-------: | ------------------------- |
| `@SessionID`                            | `string`                                    |  `0..1`   | Идентификатор сессии.     |
| `@MethodID`                             | `string`                                    |  `0..1`   | Идентификатор метода.     |
| `@SubMethodKey`                         | `string`                                    |  `0..1`   | Ключ контекста подметода. |
| `@ClassID`                              | `string`                                    |  `0..1`   | Идентификатор класса.     |
| `@ObjectID`                             | `string`                                    |  `0..1`   | Идентификатор объекта.    |
| `@OptimizedGridUpdates`                 | `boolean` (формат зависит от сервера)       |  `0..1`   |                           |
| `ControlsStates`                        | [`ControlsStates`](#xml-controlsstates)     |  `0..1`   |                           |
| `ControlsStates/ControlState`           | [`ControlState`](#xml-controlstate)         |  `0..*`   |                           |
| `@RefillState`                          | `boolean` (формат зависит от сервера)       |  `0..1`   |                           |
| `@BindMode`                             | `string`                                    |  `0..1`   |                           |
| `@ForUnderTop`                          | `boolean` (формат зависит от сервера)       |  `0..1`   |                           |
| `InPLPCallParameters`                   | контейнер                                   |  `0..1`   |                           |
| `InPLPCallParameters/PLPCallParameter`  | [`PLPCallParameter`](#xml-plpcallparameter) |  `0..*`   |                           |
| `OutPLPCallParameters`                  | контейнер                                   |  `0..1`   |                           |
| `OutPLPCallParameters/PLPCallParameter` | [`PLPCallParameter`](#xml-plpcallparameter) |  `0..*`   |                           |

<a name="xml-bindingscheck"></a>

### `BindingsCheck`

```xml
<BindingsCheck>
  <ControlsStates>
    <ControlState><!-- структура: ControlState --></ControlState>
  </ControlsStates>
  <MethodParameterValue><!-- структура: MethodParameterValue --></MethodParameterValue>
  <BindingsErrors>
    <BindingsError><!-- структура: BindingsError --></BindingsError>
  </BindingsErrors>
</BindingsCheck>
```

Отдельного типа в библиотеке нет.

| XML                            | Тип XML                                             | Кратность | Назначение / формат |
| ------------------------------ | --------------------------------------------------- | :-------: | ------------------- |
| `ControlsStates`               | [`ControlsStates`](#xml-controlsstates)             |  `0..1`   |                     |
| `ControlsStates/ControlState`  | [`ControlState`](#xml-controlstate)                 |  `0..*`   |                     |
| `MethodParameterValue`         | [`MethodParameterValue`](#xml-methodparametervalue) |  `0..*`   |                     |
| `BindingsErrors`               | контейнер                                           |  `0..1`   |                     |
| `BindingsErrors/BindingsError` | [`BindingsError`](#xml-bindingserror)               |  `0..*`   |                     |

<a name="xml-methodclientscriptget"></a>

### `MethodClientScriptGet`

```xml
<MethodClientScriptGet SessionID="session-id" MethodID="method-id"/>
```

Возвращает клиентский скрипт метода.

[`xml.MethodClientScriptGet`](../../src/xml/requests.ts). Запрос на получение клиент-скрипта операции.

```ts
export interface MethodClientScriptGet {
  "@SessionID": string;
  "@MethodID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |
| `@MethodID`  | `string` | `string`         |  `0..1`   | Идентификатор метода. |

<a name="xml-clientscript"></a>

### `ClientScript`

```xml
<ClientScript Text="text"/>
```

[`xml.ClientScript`](../../src/xml/responses.ts). Клиент-скрипт.

```ts
export interface ClientScript {
  "@Text": string;
}
```

| XML     | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                                |
| ------- | -------- | --------------------- | :-------: | -------------------------------------------------- |
| `@Text` | `string` | `string \| undefined` |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-methodget"></a>

### `MethodGet`

```xml
<MethodGet
  SessionID="session-id" ClassID="class-id" MethodID="method-id"
  MethodShortName="text"/>
```

Возвращает описание метода.

Отдельного типа в библиотеке нет.

| XML                | Тип XML  | Кратность | Назначение / формат   |
| ------------------ | -------- | :-------: | --------------------- |
| `@SessionID`       | `string` |  `0..1`   | Идентификатор сессии. |
| `@ClassID`         | `string` |  `0..1`   | Идентификатор класса. |
| `@MethodID`        | `string` |  `0..1`   | Идентификатор метода. |
| `@MethodShortName` | `string` |  `0..1`   |                       |

<a name="xml-methodcommentget"></a>

### `MethodCommentGet`

```xml
<MethodCommentGet SessionID="session-id" MethodID="method-id"/>
```

Возвращает комментарий к методу.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@MethodID`  | `string` |  `0..1`   | Идентификатор метода. |

<a name="xml-comment-комментарий-к-методу"></a>

### `Comment` (комментарий к методу)

```xml
<Comment Text="text"/>
```

Отдельного типа в библиотеке нет.

| XML     | Тип XML  | Кратность | Назначение / формат                                |
| ------- | -------- | :-------: | -------------------------------------------------- |
| `@Text` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-methodcontrolsget"></a>

### `MethodControlsGet`

```xml
<MethodControlsGet SessionID="session-id" FormID="text"/>
```

Возвращает элементы управления метода.

[`xml.MethodControlsGet`](../../src/xml/requests.ts). Запрос списка элементов формы операции.

```ts
export interface MethodControlsGet {
  "@SessionID": string;
  "@FormID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |
| `@FormID`    | `string` | `string`         |  `0..1`   | Идентификатор формы.  |

<a name="xml-controls"></a>

### `Controls`

```xml
<Controls>
  <Control><!-- структура: Control --></Control>
</Controls>
```

[`xml.Controls`](../../src/xml/responses.ts). Список элементов на форме.

```ts
export interface Controls {
  Control?: Control | Control[];
}
```

| XML       | Тип XML                   | Тип в Typescript   | Кратность | Назначение / формат                   |
| --------- | ------------------------- | ------------------ | :-------: | ------------------------------------- |
| `Control` | [`Control`](#xml-control) | `models.Control[]` |  `0..*`   | Массив элементов (может быть пустым). |

<a name="xml-methoddefaultdestructorexecute"></a>

### `MethodDefaultDestructorExecute`

```xml
<MethodDefaultDestructorExecute
  SessionID="session-id" MethodID="method-id" ObjectID="object-id" ClassID="class-id"
  DoCommit="true"/>
```

Выполняет деструктор по умолчанию.

Отдельного типа в библиотеке нет.

| XML          | Тип XML                               | Кратность | Назначение / формат    |
| ------------ | ------------------------------------- | :-------: | ---------------------- |
| `@SessionID` | `string`                              |  `0..1`   | Идентификатор сессии.  |
| `@MethodID`  | `string`                              |  `0..1`   | Идентификатор метода.  |
| `@ObjectID`  | `string`                              |  `0..1`   | Идентификатор объекта. |
| `@ClassID`   | `string`                              |  `0..1`   | Идентификатор класса.  |
| `@DoCommit`  | `boolean` (формат зависит от сервера) |  `0..1`   |                        |

<a name="xml-methodend"></a>

### `MethodEnd`

```xml
<MethodEnd SessionID="session-id" FrameID="text" HoldSession="true"/>
```

Завершает контекст выполнения метода.

[`xml.MethodEnd`](../../src/xml/requests.ts). Запрос на завершение выполнения операции (закрытие формы).

```ts
export interface MethodEnd {
  "@SessionID": string;
  "@FrameID": string;
}
```

| XML            | Тип XML                               | Тип в Typescript | Кратность | Назначение / формат                                 |
| -------------- | ------------------------------------- | ---------------- | :-------: | --------------------------------------------------- |
| `@SessionID`   | `string`                              | `string`         |  `0..1`   | Идентификатор сессии.                               |
| `@FrameID`     | `string`                              | `string`         |  `0..1`   | Идентификатор контекста из ответа на `MethodBegin`. |
| `@HoldSession` | `boolean` (формат зависит от сервера) | —                |  `0..1`   |                                                     |

<a name="xml-methodexecute"></a>

### `MethodExecute`

```xml
<MethodExecute
  SessionID="session-id" MethodID="method-id" SubMethodKey="text" ClassID="class-id"
  ObjectID="object-id" OptimizedGridUpdates="true" RefillState="true" DoCommit="true"
  RefreshInterfacePackage="true" FillOutParameters="true" AssignLobParameters="true"
  ResultValueAsObject="true">
  <ControlsStates>
    <ControlState><!-- структура: ControlState --></ControlState>
  </ControlsStates>
  <PLPCallParameters>
    <PLPCallParameter><!-- структура: PLPCallParameter --></PLPCallParameter>
  </PLPCallParameters>
</MethodExecute>
```

Выполняет метод.

[`xml.MethodExecute`](../../src/xml/requests.ts). Запрос на вызов блока `Execute` операции.

```ts
export interface MethodExecute {
  "@SessionID": string;
  "@MethodID": string;
  "@DoCommit": boolean;
  "@OptimizedGridUpdates": boolean;
  ControlsStates: ControlsStates;
  PLPCallParameters: PLPCallParameter;
}
```

| XML                                  | Тип XML                                     | Тип в Typescript                         | Кратность | Назначение / формат                                    |
| ------------------------------------ | ------------------------------------------- | ---------------------------------------- | :-------: | ------------------------------------------------------ |
| `@SessionID`                         | `string`                                    | `string`                                 |  `0..1`   | Идентификатор сессии.                                  |
| `@MethodID`                          | `string`                                    | `string`                                 |  `0..1`   | Идентификатор метода.                                  |
| `@SubMethodKey`                      | `string`                                    | —                                        |  `0..1`   | Ключ контекста подметода.                              |
| `@ClassID`                           | `string`                                    | —                                        |  `0..1`   | Идентификатор класса.                                  |
| `@ObjectID`                          | `string`                                    | —                                        |  `0..1`   | Идентификатор объекта.                                 |
| `@OptimizedGridUpdates`              | `boolean` (формат зависит от сервера)       | `boolean \| undefined`                   |  `0..1`   | Оптимизированные обновления грида.                     |
| `ControlsStates`                     | [`ControlsStates`](#xml-controlsstates)     | `models.ControlState[] \| undefined`     |  `0..1`   | Состояния элементов формы.                             |
| `ControlsStates/ControlState`        | [`ControlState`](#xml-controlstate)         | `models.ControlState[] \| undefined`     |  `0..*`   |                                                        |
| `@RefillState`                       | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `@DoCommit`                          | `boolean` (формат зависит от сервера)       | `boolean \| undefined`                   |  `0..1`   | Флаг подтверждения транзакции.                         |
| `@RefreshInterfacePackage`           | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `@FillOutParameters`                 | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `@AssignLobParameters`               | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `PLPCallParameters`                  | контейнер                                   | `models.PLPCallParameter[] \| undefined` |  `0..1`   | Параметры PLP-вызовов (может быть один или несколько). |
| `PLPCallParameters/PLPCallParameter` | [`PLPCallParameter`](#xml-plpcallparameter) | `models.PLPCallParameter[] \| undefined` |  `0..*`   |                                                        |
| `@ResultValueAsObject`               | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |

<a name="xml-result-ответ-на-methodexecute"></a>

### `Result` (ответ на MethodExecute)

```xml
<Result Value="text">
  <ControlsStates>
    <ControlState><!-- структура: ControlState --></ControlState>
  </ControlsStates>
  <MethodParameterValue><!-- структура: MethodParameterValue --></MethodParameterValue>
</Result>
```

[`xml.MethodResult`](../../src/xml/responses.ts). Результат выполнения блока `Execute`.

```ts
export interface MethodResult {
  "@Value"?: string;
  ControlsStates?: ControlsStates;
}
```

| XML                           | Тип XML                                             | Тип в Typescript        | Кратность | Назначение / формат                                                                               |
| ----------------------------- | --------------------------------------------------- | ----------------------- | :-------: | ------------------------------------------------------------------------------------------------- |
| `ControlsStates`              | [`ControlsStates`](#xml-controlsstates)             | `models.ControlState[]` |  `0..1`   | Состояния элементов (может быть один или несколько).                                              |
| `ControlsStates/ControlState` | [`ControlState`](#xml-controlstate)                 | `models.ControlState[]` |  `0..*`   |                                                                                                   |
| `MethodParameterValue`        | [`MethodParameterValue`](#xml-methodparametervalue) | —                       |  `0..*`   |                                                                                                   |
| `@Value`                      | `string`                                            | `string \| undefined`   |    `1`    | Возвращаемое значение метода в строковом виде. Если значение не задано, передаётся пустая строка. |

<a name="xml-methodframe"></a>

### `MethodFrame`

```xml
<MethodFrame FrameID="text"/>
```

[`xml.MethodFrame`](../../src/xml/responses.ts). Информация об открытой форме.

```ts
export interface MethodFrame {
  "@FrameID"?: string;
}
```

| XML        | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                        |
| ---------- | -------- | --------------------- | :-------: | ------------------------------------------ |
| `@FrameID` | `string` | `string \| undefined` |  `0..1`   | Идентификатор формы (может отсутствовать). |

<a name="xml-methodgridstatechange"></a>

### `MethodGridStateChange`

```xml
<MethodGridStateChange SessionID="session-id" MethodID="method-id" ControlID="text">
  <GridCommands>
    <GridCommand><!-- структура: GridCommand --></GridCommand>
  </GridCommands>
</MethodGridStateChange>
```

Обновляет состояние таблицы метода.

Отдельного типа в библиотеке нет.

| XML                        | Тип XML                           | Кратность | Назначение / формат                |
| -------------------------- | --------------------------------- | :-------: | ---------------------------------- |
| `@SessionID`               | `string`                          |  `0..1`   | Идентификатор сессии.              |
| `@MethodID`                | `string`                          |  `0..1`   | Идентификатор метода.              |
| `@ControlID`               | `string`                          |  `0..1`   | Идентификатор элемента управления. |
| `GridCommands`             | контейнер                         |  `0..1`   |                                    |
| `GridCommands/GridCommand` | [`GridCommand`](#xml-gridcommand) |  `0..*`   |                                    |

<a name="xml-methodinfo"></a>

### `MethodInfo`

```xml
<MethodInfo MethodID="method-id" MethodClassID="text" MethodName="text" Position="1"/>
```

Отдельного типа в библиотеке нет.

| XML              | Тип XML  | Кратность | Назначение / формат                                                      |
| ---------------- | -------- | :-------: | ------------------------------------------------------------------------ |
| `@MethodID`      | `string` |    `1`    | Идентификатор метода. Если значение не задано, передаётся пустая строка. |
| `@MethodClassID` | `string` |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@MethodName`    | `string` |    `1`    | Если значение не задано, передаётся пустая строка.                       |
| `@Position`      | `int`    |    `1`    |                                                                          |

<a name="xml-methodplpcallitemvalueget"></a>

### `MethodPLPCallItemValueGet`

```xml
<MethodPLPCallItemValueGet SessionID="session-id">
  <PLPCallItem><!-- структура: PLPCallItem --></PLPCallItem>
</MethodPLPCallItemValueGet>
```

Возвращает значение элемента PLP-вызова.

Отдельного типа в библиотеке нет.

| XML           | Тип XML                           | Кратность | Назначение / формат   |
| ------------- | --------------------------------- | :-------: | --------------------- |
| `@SessionID`  | `string`                          |  `0..1`   | Идентификатор сессии. |
| `PLPCallItem` | [`PLPCallItem`](#xml-plpcallitem) |  `0..1`   |                       |

<a name="xml-result-ответ-на-methodplpcallitemvalueget"></a>

### `Result` (ответ на MethodPLPCallItemValueGet)

```xml
<Result Value="text"/>
```

Отдельного типа в библиотеке нет.

| XML      | Тип XML  | Кратность | Назначение / формат |
| -------- | -------- | :-------: | ------------------- |
| `@Value` | `string` |  `0..1`   |                     |

<a name="xml-methodparameter"></a>

### `MethodParameter`

```xml
<MethodParameter
  ShortName="text" ClassID="class-id" Position="1" ReferenceType="text"
  Bindings="text" DefaultValue="text" ViewID="view-id" ViewClassID="text"
  ViewFilter="text" Direction="text"/>
```

[`xml.MethodParameter`](../../src/xml/responses.ts). Описание входного параметра операции.

```ts
export interface MethodParameter {
  "@ShortName": string;
  "@ClassID": string;
  "@Position": string;
  "@ReferenceType": ReferenceType;
  "@Direction": Direction;
  "@ViewID"?: string;
  "@ViewClassID"?: string;
  "@ViewFilter"?: string;
  "@DefaultValue"?: string;
}
```

| XML              | Тип XML  | Тип в Typescript       | Кратность | Назначение / формат                                                        |
| ---------------- | -------- | ---------------------- | :-------: | -------------------------------------------------------------------------- |
| `@ShortName`     | `string` | `string`               |    `1`    | Короткое имя параметра. Если значение не задано, передаётся пустая строка. |
| `@ClassID`       | `string` | `string`               |    `1`    | Идентификатор класса. Если значение не задано, передаётся пустая строка.   |
| `@Position`      | `int`    | `string`               |    `1`    | Позиция.                                                                   |
| `@ReferenceType` | `string` | `models.ReferenceType` |  `0..1`   | Тип ссылки.                                                                |
| `@Bindings`      | `string` | —                      |  `0..1`   |                                                                            |
| `@DefaultValue`  | `string` | `string \| undefined`  |  `0..1`   | Значение по умолчанию.                                                     |
| `@ViewID`        | `string` | `string \| undefined`  |  `0..1`   | Идентификатор представления.                                               |
| `@ViewClassID`   | `string` | `string \| undefined`  |  `0..1`   | Класс представления.                                                       |
| `@ViewFilter`    | `string` | `string \| undefined`  |  `0..1`   | Фильтр представления.                                                      |
| `@Direction`     | `string` | `models.Direction`     |  `0..1`   | Направление.                                                               |

<a name="xml-methodparametervalue"></a>

### `MethodParameterValue`

```xml
<MethodParameterValue>
  <parameter><!-- структура: MethodParameter --></parameter>
  <value>value</value>
</MethodParameterValue>
```

Отдельного типа в библиотеке нет.

| XML         | Тип XML                                   | Кратность | Назначение / формат                                          |
| ----------- | ----------------------------------------- | :-------: | ------------------------------------------------------------ |
| `parameter` | [`MethodParameter`](#xml-methodparameter) |  `0..1`   |                                                              |
| `value`     | `anyType`                                 |  `0..1`   | Значение параметра. XML-тип зависит от переданного значения. |

<a name="xml-methodparametersget"></a>

### `MethodParametersGet`

```xml
<MethodParametersGet SessionID="session-id" MethodID="method-id"/>
```

Возвращает параметры метода.

[`xml.MethodParametersGet`](../../src/xml/requests.ts). Запрос списка входных параметров операции.

```ts
export interface MethodParametersGet {
  "@SessionID": string;
  "@MethodID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |
| `@MethodID`  | `string` | `string`         |  `0..1`   | Идентификатор метода. |

<a name="xml-methodparameters"></a>

### `MethodParameters`

```xml
<MethodParameters>
  <MethodParameter><!-- структура: MethodParameter --></MethodParameter>
</MethodParameters>
```

[`xml.MethodParameters`](../../src/xml/responses.ts). Список входных параметров.

```ts
export interface MethodParameters {
  MethodParameter?: MethodParameter | MethodParameter[];
}
```

| XML               | Тип XML                                   | Тип в Typescript           | Кратность | Назначение / формат                    |
| ----------------- | ----------------------------------------- | -------------------------- | :-------: | -------------------------------------- |
| `MethodParameter` | [`MethodParameter`](#xml-methodparameter) | `models.MethodParameter[]` |  `0..*`   | Массив параметров (может быть пустым). |

<a name="xml-methodprinttemplateget"></a>

### `MethodPrintTemplateGet`

```xml
<MethodPrintTemplateGet SessionID="session-id" PrintMethodTemplateID="text"/>
```

Возвращает шаблон печати метода.

Отдельного типа в библиотеке нет.

| XML                      | Тип XML  | Кратность | Назначение / формат   |
| ------------------------ | -------- | :-------: | --------------------- |
| `@SessionID`             | `string` |  `0..1`   | Идентификатор сессии. |
| `@PrintMethodTemplateID` | `string` |  `0..1`   |                       |

<a name="xml-printmethodtemplate"></a>

### `PrintMethodTemplate`

```xml
<PrintMethodTemplate Text="text"/>
```

Отдельного типа в библиотеке нет.

| XML     | Тип XML  | Кратность | Назначение / формат                                |
| ------- | -------- | :-------: | -------------------------------------------------- |
| `@Text` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-methodqualificatorcontainsreferencecheck"></a>

### `MethodQualificatorContainsReferenceCheck`

```xml
<MethodQualificatorContainsReferenceCheck
  SessionID="session-id" MethodID="method-id" ClassID="class-id" Qualificator="text"/>
```

Проверяет наличие ссылки в квалификаторе.

Отдельного типа в библиотеке нет.

| XML             | Тип XML  | Кратность | Назначение / формат   |
| --------------- | -------- | :-------: | --------------------- |
| `@SessionID`    | `string` |  `0..1`   | Идентификатор сессии. |
| `@MethodID`     | `string` |  `0..1`   | Идентификатор метода. |
| `@ClassID`      | `string` |  `0..1`   | Идентификатор класса. |
| `@Qualificator` | `string` |  `0..1`   |                       |

<a name="xml-qualificatorreferenceinfo"></a>

### `QualificatorReferenceInfo`

```xml
<QualificatorReferenceInfo ClassID="class-id" DelimiterPosInQualificator="text"/>
```

Отдельного типа в библиотеке нет.

| XML                           | Тип XML  | Кратность | Назначение / формат   |
| ----------------------------- | -------- | :-------: | --------------------- |
| `@ClassID`                    | `string` |  `0..1`   | Идентификатор класса. |
| `@DelimiterPosInQualificator` | `string` |  `0..1`   |                       |

<a name="xml-methodqualificatorinfoget"></a>

### `MethodQualificatorInfoGet`

```xml
<MethodQualificatorInfoGet
  SessionID="session-id" MethodID="method-id" ClassID="class-id" Qualificator="text"/>
```

Возвращает сведения о квалификаторе метода.

Отдельного типа в библиотеке нет.

| XML             | Тип XML  | Кратность | Назначение / формат   |
| --------------- | -------- | :-------: | --------------------- |
| `@SessionID`    | `string` |  `0..1`   | Идентификатор сессии. |
| `@MethodID`     | `string` |  `0..1`   | Идентификатор метода. |
| `@ClassID`      | `string` |  `0..1`   | Идентификатор класса. |
| `@Qualificator` | `string` |  `0..1`   |                       |

<a name="xml-qualificatorinfo"></a>

### `QualificatorInfo`

```xml
<QualificatorInfo
  ClassID="class-id" BaseClassID="text" Name="text" TargetClassID="text"/>
```

Отдельного типа в библиотеке нет.

| XML              | Тип XML  | Кратность | Назначение / формат            |
| ---------------- | -------- | :-------: | ------------------------------ |
| `@ClassID`       | `string` |  `0..1`   | Идентификатор класса.          |
| `@BaseClassID`   | `string` |  `0..1`   | Идентификатор базового класса. |
| `@Name`          | `string` |  `0..1`   |                                |
| `@TargetClassID` | `string` |  `0..1`   | Идентификатор целевого класса. |

<a name="xml-methodshortinfoget"></a>

### `MethodShortInfoGet`

```xml
<MethodShortInfoGet
  SessionID="session-id" ClassID="class-id" MethodID="method-id"
  MethodShortName="text"/>
```

Возвращает краткие сведения о методе.

Отдельного типа в библиотеке нет.

| XML                | Тип XML  | Кратность | Назначение / формат   |
| ------------------ | -------- | :-------: | --------------------- |
| `@SessionID`       | `string` |  `0..1`   | Идентификатор сессии. |
| `@ClassID`         | `string` |  `0..1`   | Идентификатор класса. |
| `@MethodID`        | `string` |  `0..1`   | Идентификатор метода. |
| `@MethodShortName` | `string` |  `0..1`   |                       |

<a name="xml-methodshortinfo"></a>

### `MethodShortInfo`

```xml
<MethodShortInfo ID="text" Name="text" ShortName="text"/>
```

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат                                |
| ------------ | -------- | :-------: | -------------------------------------------------- |
| `@ID`        | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@Name`      | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@ShortName` | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-methodvalidate"></a>

### `MethodValidate`

```xml
<MethodValidate
  SessionID="session-id" MethodID="method-id" SubMethodKey="text" ClassID="class-id"
  ObjectID="object-id" OptimizedGridUpdates="true" RefillState="true" DoCommit="true"
  RefreshInterfacePackage="true" FillOutParameters="true" AssignLobParameters="true"
  GetDebugText="true" Type="text" Info="text">
  <ControlsStates>
    <ControlState><!-- структура: ControlState --></ControlState>
  </ControlsStates>
  <PLPCallParameters>
    <PLPCallParameter><!-- структура: PLPCallParameter --></PLPCallParameter>
  </PLPCallParameters>
  <OutPLPCallParameters>
    <PLPCallParameter><!-- структура: PLPCallParameter --></PLPCallParameter>
  </OutPLPCallParameters>
</MethodValidate>
```

Запускает проверку метода.

[`xml.MethodValidate`](../../src/xml/requests.ts). Запрос на вызов блока `Validate` операции при событии элемента формы.

```ts
export interface MethodValidate {
  "@SessionID": string;
  "@MethodID": string;
  "@Type": ValidateType;
  "@Info": string;
  "@DoCommit": boolean;
  "@GetDebugText": boolean;
  "@OptimizedGridUpdates": boolean;
  ControlsStates: ControlsStates;
  PLPCallParameters: PLPCallParameter;
}
```

| XML                                     | Тип XML                                     | Тип в Typescript                         | Кратность | Назначение / формат                                    |
| --------------------------------------- | ------------------------------------------- | ---------------------------------------- | :-------: | ------------------------------------------------------ |
| `@SessionID`                            | `string`                                    | `string`                                 |  `0..1`   | Идентификатор сессии.                                  |
| `@MethodID`                             | `string`                                    | `string`                                 |  `0..1`   | Идентификатор метода.                                  |
| `@SubMethodKey`                         | `string`                                    | —                                        |  `0..1`   | Ключ контекста подметода.                              |
| `@ClassID`                              | `string`                                    | —                                        |  `0..1`   | Идентификатор класса.                                  |
| `@ObjectID`                             | `string`                                    | —                                        |  `0..1`   | Идентификатор объекта.                                 |
| `@OptimizedGridUpdates`                 | `boolean` (формат зависит от сервера)       | `boolean \| undefined`                   |  `0..1`   | Оптимизированные обновления грида.                     |
| `ControlsStates`                        | [`ControlsStates`](#xml-controlsstates)     | `models.ControlState[] \| undefined`     |  `0..1`   | Состояния элементов формы.                             |
| `ControlsStates/ControlState`           | [`ControlState`](#xml-controlstate)         | `models.ControlState[] \| undefined`     |  `0..*`   |                                                        |
| `@RefillState`                          | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `@DoCommit`                             | `boolean` (формат зависит от сервера)       | `boolean \| undefined`                   |  `0..1`   | Флаг подтверждения транзакции.                         |
| `@RefreshInterfacePackage`              | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `@FillOutParameters`                    | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `@AssignLobParameters`                  | `boolean` (формат зависит от сервера)       | —                                        |  `0..1`   |                                                        |
| `@GetDebugText`                         | `boolean` (формат зависит от сервера)       | `boolean \| undefined`                   |  `0..1`   | Получать ли отладочный текст.                          |
| `@Type`                                 | `string`                                    | `models.ValidateType \| undefined`       |  `0..1`   | Тип события валидации. Клиент поддерживает `VALIDATE`. |
| `@Info`                                 | `string`                                    | `string`                                 |  `0..1`   | Значение переменной `P_INFO`.                          |
| `PLPCallParameters`                     | контейнер                                   | `models.PLPCallParameter[] \| undefined` |  `0..1`   | Параметры PLP-вызовов.                                 |
| `PLPCallParameters/PLPCallParameter`    | [`PLPCallParameter`](#xml-plpcallparameter) | `models.PLPCallParameter[] \| undefined` |  `0..*`   |                                                        |
| `OutPLPCallParameters`                  | контейнер                                   | —                                        |  `0..1`   |                                                        |
| `OutPLPCallParameters/PLPCallParameter` | [`PLPCallParameter`](#xml-plpcallparameter) | —                                        |  `0..*`   |                                                        |

<a name="xml-methodvalidatedefault"></a>

### `MethodValidateDefault`

```xml
<MethodValidateDefault
  SessionID="session-id" MethodID="method-id" SubMethodKey="text" ClassID="class-id"
  ObjectID="object-id" OptimizedGridUpdates="true" DoCommit="true" Info="text"
  DebugLevel="text" IsCalledFromAnotherMethod="true" ReadOnly="true"
  LockObjectClassID="text" GetDebugText="true"/>
```

Запускает проверку метода по умолчанию.

[`xml.MethodValidateDefault`](../../src/xml/requests.ts). Запрос вызова блока `Validate` операции (по умолчанию, при открытии формы).

```ts
export interface MethodValidateDefault {
  "@SessionID": string;
  "@MethodID": string;
  "@Info": string;
  "@DoCommit": boolean;
  "@ObjectID": string;
  "@ClassID": string;
  "@DebugLevel": number;
  "@IsCalledFromAnotherMethod": boolean;
  "@ReadOnly": boolean;
  "@LockObjectClassID"?: string;
  "@GetDebugText": boolean;
  "@OptimizedGridUpdates": boolean;
}
```

Массив `objectId` передаётся в `@ObjectID` как строка с идентификаторами
через запятую, например `1,2,3`.

| XML                          | Тип XML                               | Тип в Typescript        | Кратность | Назначение / формат                        |
| ---------------------------- | ------------------------------------- | ----------------------- | :-------: | ------------------------------------------ |
| `@SessionID`                 | `string`                              | `string`                |  `0..1`   | Идентификатор сессии.                      |
| `@MethodID`                  | `string`                              | `string`                |  `0..1`   | Идентификатор метода.                      |
| `@SubMethodKey`              | `string`                              | —                       |  `0..1`   | Ключ контекста подметода.                  |
| `@ClassID`                   | `string`                              | `string`                |  `0..1`   | Идентификатор класса.                      |
| `@ObjectID`                  | `string`                              | `string[] \| undefined` |  `0..1`   | Идентификатор объекта.                     |
| `@OptimizedGridUpdates`      | `boolean` (формат зависит от сервера) | `boolean \| undefined`  |  `0..1`   | Оптимизированные обновления грида.         |
| `@DoCommit`                  | `boolean` (формат зависит от сервера) | `boolean \| undefined`  |  `0..1`   | Флаг подтверждения транзакции.             |
| `@Info`                      | `string`                              | `string \| undefined`   |  `0..1`   | Значение переменной `P_INFO`.              |
| `@DebugLevel`                | `string`                              | `number \| undefined`   |  `0..1`   | Уровень отладки.                           |
| `@IsCalledFromAnotherMethod` | `boolean` (формат зависит от сервера) | `boolean \| undefined`  |  `0..1`   | Вызывается ли операция из другой операции. |
| `@ReadOnly`                  | `boolean` (формат зависит от сервера) | `boolean \| undefined`  |  `0..1`   | Флаг только для чтения.                    |
| `@LockObjectClassID`         | `string`                              | `string \| undefined`   |  `0..1`   | Идентификатор ТБП для блокировки.          |
| `@GetDebugText`              | `boolean` (формат зависит от сервера) | `boolean \| undefined`  |  `0..1`   | Получать ли отладочный текст.              |

<a name="xml-methodvariablesget"></a>

### `MethodVariablesGet`

```xml
<MethodVariablesGet SessionID="session-id" MethodID="method-id"/>
```

Возвращает переменные метода.

[`xml.MethodVariablesGet`](../../src/xml/requests.ts). Запрос списка публичных переменных операции.

```ts
export interface MethodVariablesGet {
  "@SessionID": string;
  "@MethodID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         |  `0..1`   | Идентификатор сессии. |
| `@MethodID`  | `string` | `string`         |  `0..1`   | Идентификатор метода. |

<a name="xml-methodvariables"></a>

### `MethodVariables`

```xml
<MethodVariables>
  <MethodVariable><!-- структура: MethodParameter --></MethodVariable>
</MethodVariables>
```

[`xml.MethodVariables`](../../src/xml/responses.ts). Список публичных переменных.

```ts
export interface MethodVariables {
  MethodVariable?: MethodVariable | MethodVariable[];
}
```

| XML              | Тип XML                                 | Тип в Typescript          | Кратность | Назначение / формат                    |
| ---------------- | --------------------------------------- | ------------------------- | :-------: | -------------------------------------- |
| `MethodVariable` | [`MethodVariable`](#xml-methodvariable) | `models.MethodVariable[]` |  `0..*`   | Массив переменных (может быть пустым). |

<a name="xml-methodsgroup"></a>

### `MethodsGroup`

```xml
<MethodsGroup ID="text" Name="text" ParentID="text" Position="1"/>
```

Отдельного типа в библиотеке нет.

| XML         | Тип XML  | Кратность | Назначение / формат                                |
| ----------- | -------- | :-------: | -------------------------------------------------- |
| `@ID`       | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@Name`     | `string` |    `1`    | Если значение не задано, передаётся пустая строка. |
| `@ParentID` | `string` |  `0..1`   |                                                    |
| `@Position` | `int`    |  `0..1`   |                                                    |

<a name="xml-savepointdelete"></a>

### `SavePointDelete`

```xml
<SavePointDelete SessionID="session-id" SavePoint="1"/>
```

Удаляет точку сохранения.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@SavePoint` | `int`    |  `0..1`   |                       |

<a name="xml-savepoint"></a>

### `SavePoint`

```xml
<SavePoint Value="1"/>
```

Отдельного типа в библиотеке нет.

| XML      | Тип XML | Кратность | Назначение / формат |
| -------- | ------- | :-------: | ------------------- |
| `@Value` | `int`   |  `0..1`   |                     |

<a name="xml-savepointrollback"></a>

### `SavePointRollback`

```xml
<SavePointRollback SessionID="session-id" SavePoint="1"/>
```

Откатывает изменения до точки сохранения.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |
| `@SavePoint` | `int`    |  `0..1`   |                       |

<a name="xml-savepointset"></a>

### `SavePointSet`

```xml
<SavePointSet SessionID="session-id"/>
```

Создаёт точку сохранения.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` |  `0..1`   | Идентификатор сессии. |

<a name="xml-submethodbegin"></a>

### `SubMethodBegin`

```xml
<SubMethodBegin SessionID="session-id" MethodID="method-id" SubMethodID="text"/>
```

Открывает контекст подметода.

Отдельного типа в библиотеке нет.

| XML            | Тип XML  | Кратность | Назначение / формат   |
| -------------- | -------- | :-------: | --------------------- |
| `@SessionID`   | `string` |  `0..1`   | Идентификатор сессии. |
| `@MethodID`    | `string` |  `0..1`   | Идентификатор метода. |
| `@SubMethodID` | `string` |  `0..1`   |                       |

<a name="xml-submethodend"></a>

### `SubMethodEnd`

```xml
<SubMethodEnd SessionID="session-id" MethodID="method-id" SubMethodKey="text"/>
```

Завершает контекст подметода.

Отдельного типа в библиотеке нет.

| XML             | Тип XML  | Кратность | Назначение / формат       |
| --------------- | -------- | :-------: | ------------------------- |
| `@SessionID`    | `string` |  `0..1`   | Идентификатор сессии.     |
| `@MethodID`     | `string` |  `0..1`   | Идентификатор метода.     |
| `@SubMethodKey` | `string` |  `0..1`   | Ключ контекста подметода. |

<a name="xml-submethodframe"></a>

### `SubMethodFrame`

```xml
<SubMethodFrame SubMethodKey="text"/>
```

Отдельного типа в библиотеке нет.

| XML             | Тип XML  | Кратность | Назначение / формат       |
| --------------- | -------- | :-------: | ------------------------- |
| `@SubMethodKey` | `string` |  `0..1`   | Ключ контекста подметода. |

<a name="xml-validate"></a>

### `Validate`

```xml
<Validate Info="text" DebugText="text" ObjectID="object-id">
  <ControlsStates>
    <ControlState><!-- структура: ControlState --></ControlState>
  </ControlsStates>
  <MethodParameterValue><!-- структура: MethodParameterValue --></MethodParameterValue>
</Validate>
```

[`xml.Validate`](../../src/xml/responses.ts). Результат выполнения блока `Validate`.

```ts
export interface Validate {
  "@DebugText"?: string;
  "@ObjectID"?: string;
  ControlsStates?: ControlsStates;
}
```

| XML                           | Тип XML                                             | Тип в Typescript        | Кратность | Назначение / формат                                  |
| ----------------------------- | --------------------------------------------------- | ----------------------- | :-------: | ---------------------------------------------------- |
| `ControlsStates`              | [`ControlsStates`](#xml-controlsstates)             | `models.ControlState[]` |  `0..1`   | Состояния элементов (может быть один или несколько). |
| `ControlsStates/ControlState` | [`ControlState`](#xml-controlstate)                 | `models.ControlState[]` |  `0..*`   |                                                      |
| `MethodParameterValue`        | [`MethodParameterValue`](#xml-methodparametervalue) | —                       |  `0..*`   |                                                      |
| `@Info`                       | `string`                                            | —                       |  `0..1`   |                                                      |
| `@DebugText`                  | `string`                                            | `string \| undefined`   |  `0..1`   | Отладочный текст.                                    |
| `@ObjectID`                   | `string`                                            | `string \| undefined`   |  `0..1`   | Идентификатор объекта.                               |

<a name="xml-plpbinding"></a>

### `PLPBinding`

```xml
<PLPBinding
  MethodID="method-id" SubMethodKey="text" ClassID="class-id" ObjectQualificator="text">
  <PLPParameter><!-- структура: PLPParameter --></PLPParameter>
  <PLPVariable><!-- структура: PLPVariable --></PLPVariable>
</PLPBinding>
```

Отдельного типа в библиотеке нет.

| XML                   | Тип XML                             | Кратность | Назначение / формат       |
| --------------------- | ----------------------------------- | :-------: | ------------------------- |
| `@MethodID`           | `string`                            |  `0..1`   | Идентификатор метода.     |
| `@SubMethodKey`       | `string`                            |  `0..1`   | Ключ контекста подметода. |
| `@ClassID`            | `string`                            |  `0..1`   | Идентификатор класса.     |
| `@ObjectQualificator` | `string`                            |  `0..1`   |                           |
| `PLPParameter`        | [`PLPParameter`](#xml-plpparameter) |  `0..1`   |                           |
| `PLPVariable`         | [`PLPVariable`](#xml-plpvariable)   |  `0..1`   |                           |

<a name="xml-plpboolean"></a>

### `PLPBoolean`

```xml
<PLPBoolean Value="text"/>
```

Отдельного типа в библиотеке нет.

| XML      | Тип XML  | Кратность | Назначение / формат |
| -------- | -------- | :-------: | ------------------- |
| `@Value` | `string` |  `0..1`   |                     |

<a name="xml-plpconstant"></a>

### `PLPConstant`

```xml
<PLPConstant Value="text"/>
```

[`xml.PLPConstant`](../../src/xml/requests.ts). Константа для PLP-вызова.

```ts
export interface PLPConstant {
  "@Value": string;
}
```

| XML      | Тип XML  | Тип в Typescript | Кратность | Назначение / формат |
| -------- | -------- | ---------------- | :-------: | ------------------- |
| `@Value` | `string` | `string`         |  `0..1`   | Значение константы. |

<a name="xml-plpdate"></a>

### `PLPDate`

```xml
<PLPDate Value="text"/>
```

Отдельного типа в библиотеке нет.

| XML      | Тип XML  | Кратность | Назначение / формат |
| -------- | -------- | :-------: | ------------------- |
| `@Value` | `string` |  `0..1`   |                     |

<a name="xml-plpcallparameter"></a>

### `PLPCallParameter`

```xml
<PLPCallParameter>
  <SourcePLPCallItem><!-- структура: PLPCallItem --></SourcePLPCallItem>
  <TargetPLPCallItem><!-- структура: PLPCallItem --></TargetPLPCallItem>
</PLPCallParameter>
```

[`xml.PLPCallParameters`](../../src/xml/requests.ts). Параметр PLP-вызова (источник и цель).

```ts
export interface PLPCallParameters {
  SourcePLPCallItem: PLPEntity | PLPEntity[];
  TargetPLPCallItem: PLPEntity | PLPEntity[];
}
```

В запросах `MethodValidate` и `MethodExecute` элемент `<PLPCallParameters>`
содержит один или несколько `<PLPCallParameter>`. В TypeScript контейнер
описан типом `xml.PLPCallParameter`:

```ts
export type PLPCallParameter = {
  PLPCallParameter: PLPCallParameters | PLPCallParameters[];
};
```

| XML                 | Тип XML                           | Тип в Typescript     | Кратность | Назначение / формат                        |
| ------------------- | --------------------------------- | -------------------- | :-------: | ------------------------------------------ |
| `SourcePLPCallItem` | [`PLPCallItem`](#xml-plpcallitem) | `models.PLPEntity[]` |  `0..1`   | Одна или несколько исходных сущностей PLP. |
| `TargetPLPCallItem` | [`PLPCallItem`](#xml-plpcallitem) | `models.PLPEntity[]` |  `0..1`   | Одна или несколько целевых сущностей PLP.  |

<a name="xml-plpcallitem"></a>

### `PLPCallItem`

```xml
<PLPCallItem>
  <!-- варианты элемента: см. таблицу -->
</PLPCallItem>
```

Контейнер вариантов элемента PLP-вызова.

[`xml.PLPEntity`](../../src/xml/requests.ts). Объединённый тип сущности для PLP-вызова.

```ts
export type PLPEntity = { PLPConstant: PLPConstant } | { PLPVariable: PLPVariable } | { PLPParameter: PLPParameter };
```

В `xml.PLPCallParameters` свойства `SourcePLPCallItem` и `TargetPLPCallItem`
принимают одну сущность `PLPEntity` или массив. В параметрах публичных
методов им соответствуют массивы `source` и `target` из
[`models.PLPCallParameter`](../../src/models/requests.ts).

| XML          | Тип XML                                                                                                                                                                                                                                                                                                                                                                                           | Тип в Typescript   | Кратность | Назначение / формат |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | :-------: | ------------------- |
| `(варианты)` | `<PLPBoolean>` [`PLPBoolean`](#xml-plpboolean), `<PLPConstant>` [`PLPConstant`](#xml-plpconstant), `<PLPDate>` [`PLPDate`](#xml-plpdate), `<PLPBinding>` [`PLPBinding`](#xml-plpbinding), `<PLPParameter>` [`PLPParameter`](#xml-plpparameter), `<PLPVariable>` [`PLPVariable`](#xml-plpvariable), `<PLPResult>` [`PLPResult`](#xml-plpresult), `<PLPCallItem>` [`PLPCallItem`](#xml-plpcallitem) | `models.PLPEntity` |  `0..*`   |                     |

<a name="xml-plpparameter"></a>

### `PLPParameter`

```xml
<PLPParameter
  MethodID="method-id" SubMethodKey="text" GridIndex="1" StructItem="text" Name="text"/>
```

[`xml.PLPParameter`](../../src/xml/requests.ts). Параметр для PLP-вызова.

```ts
export interface PLPParameter {
  "@MethodID": string;
  "@Name": string;
}
```

| XML             | Тип XML  | Тип в Typescript | Кратность | Назначение / формат       |
| --------------- | -------- | ---------------- | :-------: | ------------------------- |
| `@MethodID`     | `string` | `string`         |  `0..1`   | Идентификатор метода.     |
| `@SubMethodKey` | `string` | —                |  `0..1`   | Ключ контекста подметода. |
| `@GridIndex`    | `int`    | —                |  `0..1`   |                           |
| `@StructItem`   | `string` | —                |  `0..1`   |                           |
| `@Name`         | `string` | `string`         |  `0..1`   | Имя параметра.            |

<a name="xml-plpresult"></a>

### `PLPResult`

```xml
<PLPResult MethodID="method-id" SubMethodKey="text"/>
```

Отдельного типа в библиотеке нет.

| XML             | Тип XML  | Кратность | Назначение / формат       |
| --------------- | -------- | :-------: | ------------------------- |
| `@MethodID`     | `string` |  `0..1`   | Идентификатор метода.     |
| `@SubMethodKey` | `string` |  `0..1`   | Ключ контекста подметода. |

<a name="xml-plpvariable"></a>

### `PLPVariable`

```xml
<PLPVariable
  MethodID="method-id" SubMethodKey="text" GridIndex="1" StructItem="text" Name="text"/>
```

[`xml.PLPVariable`](../../src/xml/requests.ts). Переменная для PLP-вызова.

```ts
export interface PLPVariable {
  "@MethodID": string;
  "@Name": string;
}
```

| XML             | Тип XML  | Тип в Typescript | Кратность | Назначение / формат       |
| --------------- | -------- | ---------------- | :-------: | ------------------------- |
| `@MethodID`     | `string` | `string`         |  `0..1`   | Идентификатор метода.     |
| `@SubMethodKey` | `string` | —                |  `0..1`   | Ключ контекста подметода. |
| `@GridIndex`    | `int`    | —                |  `0..1`   |                           |
| `@StructItem`   | `string` | —                |  `0..1`   |                           |
| `@Name`         | `string` | `string`         |  `0..1`   | Имя переменной.           |

<a name="xml-controlsstates"></a>

### `ControlsStates`

```xml
<ControlsStates>
  <ControlState><!-- структура: ControlState --></ControlState>
</ControlsStates>
```

Состояния элементов управления формы.

[`xml.ControlsStates`](../../src/xml/requests.ts)

```ts
export type ControlsStates = {
  ControlState: ControlState | ControlState[];
};
```

| XML            | Тип XML                             | Тип в Typescript        | Кратность | Назначение / формат                  |
| -------------- | ----------------------------------- | ----------------------- | :-------: | ------------------------------------ |
| `ControlState` | [`ControlState`](#xml-controlstate) | `models.ControlState[]` |  `0..*`   | Состояние элемента управления формы. |

<a name="xml-methodvariable"></a>

### `MethodVariable`

```xml
<MethodVariable ShortName="text" ClassID="class-id" Position="1" ReferenceType="text"
  Bindings="text" DefaultValue="text" ViewID="view-id" ViewClassID="text"
  ViewFilter="text" Direction="text"/>
```

[`xml.MethodVariable`](../../src/xml/responses.ts). Описание публичной переменной операции.

```ts
export interface MethodVariable {
  "@ShortName": string;
  "@ClassID": string;
  "@Position": string;
  "@ReferenceType": ReferenceType;
}
```

| XML              | Тип XML  | Тип в Typescript       | Кратность | Назначение / формат                                                      |
| ---------------- | -------- | ---------------------- | :-------: | ------------------------------------------------------------------------ |
| `@ShortName`     | `string` | `string`               |    `1`    | Имя переменной. Если значение не задано, передаётся пустая строка.       |
| `@ClassID`       | `string` | `string`               |    `1`    | Идентификатор класса. Если значение не задано, передаётся пустая строка. |
| `@Position`      | `int`    | `string`               |    `1`    | Позиция.                                                                 |
| `@ReferenceType` | `string` | `models.ReferenceType` |  `0..1`   | Тип ссылки.                                                              |
| `@Bindings`      | `string` | —                      |  `0..1`   |                                                                          |
| `@DefaultValue`  | `string` | —                      |  `0..1`   |                                                                          |
| `@ViewID`        | `string` | —                      |  `0..1`   | Идентификатор представления.                                             |
| `@ViewClassID`   | `string` | —                      |  `0..1`   |                                                                          |
| `@ViewFilter`    | `string` | —                      |  `0..1`   |                                                                          |
| `@Direction`     | `string` | —                      |  `0..1`   |                                                                          |
