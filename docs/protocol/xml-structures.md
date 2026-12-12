# Общие XML-структуры

[Содержание протокола](../protocol.md)

В запросе или ответе имя вложенного тега задаёт родительская структура. Оно может отличаться от имени тега в отдельном примере.

## Поддержка в TypeScript: оболочки, ошибки и потоковые варианты

| XML / HTTP                                                        | Статус | Реализация                                                                                                                               |
| ----------------------------------------------------------------- | :----: | ---------------------------------------------------------------------------------------------------------------------------------------- |
| [`Request`](#xml-request)                                         |   ⚠️   | `Client` отправляет одну команду из `xml.RequestBody`. Поле `clientInfo` не предусмотрено.                                               |
| [`Response` (результат команды)](#xml-response-результат-команды) |   ⚠️   | Клиент извлекает из `<Response>` ожидаемый для метода тег.                                                                               |
| [`CompositeRequest`](#xml-compositerequest)                       |   ❌   | Нет пакетной отправки.                                                                                                                   |
| [`CompositeResponse`](#xml-compositeresponse)                     |   ❌   | Нет разбора пакетного ответа.                                                                                                            |
| [`Error`](#xml-error)                                             |   ⚠️   | Клиент создаёт `ApiError` из `@Text` и `ServerErrorInfo/@Text`. Код ожидает наличие `ServerErrorInfo`; флаги в `ApiError` не передаются. |
| [`ServerErrorInfo`](#xml-servererrorinfo)                         |   ✅   | `@Text` попадает в поле `ApiError.details`.                                                                                              |
| [`NotFound`](#xml-notfound)                                       |   ✅   | `client.classGet()` возвращает `undefined`.                                                                                              |
| [`Response` (ошибка HTTP 500)](#xml-response-ошибка-http-500)     |   ⚠️   | Клиент выбрасывает `HttpError` до разбора XML.                                                                                           |
| HTTP 406 `Invalid request`                                        |   ⚠️   | Клиент выбрасывает `HttpError`; текст тела ответа в ошибку не передаётся.                                                                |
| [`StreamData`](#xml-streamdata)                                   |   ✅   | `client.embeddedInteractionGetResource()` возвращает URL. Загрузка содержимого по этому URL выполняется отдельно.                        |
| [`Row`](views.md#xml-row) (потоковый)                             |   ❌   | Клиент читает `RowItem` и не обрабатывает потоковые строки с динамическими колонками.                                                    |
| [`NCLOB`](connection.md#xml-nclob)                                |   ❌   | Типа ответа `NCLOB` и метода для `NCLOBLoadStream` нет.                                                                                  |

<a name="xml-checkresult"></a>

## `CheckResult`

```xml
<CheckResult Value="text"/>
```

[`xml.CheckResult`](../../src/xml/responses.ts). Универсальный результат проверки (например, вхождения в группу).

```ts
export interface CheckResult {
  "@Value": string;
}
```

| XML      | Тип XML  | Тип в Typescript    | Кратность | Назначение / формат                                                                                           |
| -------- | -------- | ------------------- | :-------: | ------------------------------------------------------------------------------------------------------------- |
| `@Value` | `string` | `boolean \| string` |    `1`    | Результат проверки. Возможные значения зависят от команды. Если значение не задано, передаётся пустая строка. |

<a name="xml-compositerequest"></a>

## `CompositeRequest`

```xml
<CompositeRequest>
  <Request><!-- структура: Request --></Request>
</CompositeRequest>
```

Отдельного типа в библиотеке нет.

| XML       | Тип XML                   | Кратность | Назначение / формат |
| --------- | ------------------------- | :-------: | ------------------- |
| `Request` | [`Request`](#xml-request) |  `0..*`   |                     |

<a name="xml-compositeresponse"></a>

## `CompositeResponse`

```xml
<CompositeResponse>
  <Response><!-- структура: Response (результат команды) --></Response>
</CompositeResponse>
```

Отдельного типа в библиотеке нет.

| XML        | Тип XML                                                           | Кратность | Назначение / формат |
| ---------- | ----------------------------------------------------------------- | :-------: | ------------------- |
| `Response` | [`Response` (результат команды)](#xml-response-результат-команды) |  `0..*`   |                     |

<a name="xml-error"></a>

## `Error`

```xml
<Error Text="text" Flags="text">
  <ServerErrorInfo><!-- структура: ServerErrorInfo --></ServerErrorInfo>
</Error>
```

Ошибка выполнения команды.

[`xml.Error`](../../src/xml/responses.ts). Структура ошибки API.

```ts
export interface Error {
  "@Text": string;
  ServerErrorInfo: ServerErrorInfo;
}
```

| XML               | Тип XML                                   | Тип в Typescript  | Кратность | Назначение / формат                                                                                                                            |
| ----------------- | ----------------------------------------- | ----------------- | :-------: | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `@Text`           | `string`                                  | `string`          |    `1`    | Сообщение об ошибке. Если значение не задано, передаётся пустая строка.                                                                        |
| `@Flags`          | `string`                                  | —                 |  `0..1`   | Флаги через `\|`: `ObjectLocked`, `PasswordExpired`, `BadSession`, `SessionRemoved`, `SignRequired`, `SessionsExceed`, `UserDefinedException`. |
| `ServerErrorInfo` | [`ServerErrorInfo`](#xml-servererrorinfo) | `ServerErrorInfo` |  `0..1`   | Подробности ошибки, если их добавил сервер. В `xml.Error` это обязательное свойство.                                                           |

<a name="xml-notfound"></a>

## `NotFound`

```xml
<NotFound/>
```

[`xml.NotFound`](../../src/xml/responses.ts). Пустой ответ: запрошенные данные не найдены.

```ts
export type NotFound = "";
```

<a name="xml-servererrorinfo"></a>

## `ServerErrorInfo`

```xml
<ServerErrorInfo Text="text"/>
```

Подробности ошибки выполнения команды.

[`xml.ServerErrorInfo`](../../src/xml/responses.ts). Детали серверной ошибки.

```ts
export interface ServerErrorInfo {
  "@Text": string;
}
```

| XML     | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                |
| ------- | -------- | ---------------- | :-------: | -------------------------------------------------- |
| `@Text` | `string` | `string`         |    `1`    | Если значение не задано, передаётся пустая строка. |

<a name="xml-response-ошибка-http-500"></a>

## `Response` (ошибка HTTP 500)

```xml
<Response>
  <Error><!-- структура: Error --></Error>
</Response>
```

`Client` проверяет HTTP-статус до разбора XML. При HTTP 500 он выбрасывает `HttpError`.

| XML     | Тип XML               | Кратность | Назначение / формат |
| ------- | --------------------- | :-------: | ------------------- |
| `Error` | [`Error`](#xml-error) |  `0..1`   |                     |

<a name="xml-request"></a>

## `Request`

```xml
<Request>
  <clientInfo>text</clientInfo>
  <!-- команда -->
</Request>
```

[`xml.Request`](../../src/xml/requests.ts). Тип документа, который формирует `Client` перед отправкой.

```ts
export type Request = {
  "?xml": {
    "@version": "1.0";
    "@encoding": "UTF-8";
    "@standalone": "yes";
  };
  Request: RequestBody;
};
```

Свойство `Request` содержит объект `xml.RequestBody` с одной командой. У обёртки нет отдельного свойства `clientInfo`.
XML-декларация передаётся в свойстве `"?xml"`.

| XML                                           | Тип XML                                   | Тип в Typescript |     Кратность     | Назначение / формат                                           |
| --------------------------------------------- | ----------------------------------------- | ---------------- | :---------------: | ------------------------------------------------------------- |
| `clientInfo`                                  | `string`                                  | —                |      `0..1`       | В одиночном запросе сервер заменяет значение адресом клиента. |
| команда                                       | [элемент команды](../protocol.md#команды) | —                | `1` (выполняется) | Сервер выполняет первую команду.                              |
| <a name="xml-response-результат-команды"></a> |

## `Response` (результат команды)

```xml
<Response>
  <!-- результат -->
</Response>
```

[`xml.Response`](../../src/xml/responses.ts). Тип документа, из которого клиент извлекает содержимое `<Response>`.

```ts
export interface Response {
  "?xml": {
    "@version": "1.0";
    "@encoding": "UTF-8";
    "@standalone": "yes";
  };
  Response: ResponseBody;
}
```

[`xml.ResponseBody`](../../src/xml/responses.ts). Тело ответа.

```ts
export type ResponseBody =
  | { Error: Error }
  | { Done: Done }
  | { Session: Session }
  | { ProtocolInfo: ProtocolInfo }
  | { ServerInfo: ServerInfo }
  | { CoreInfo: CoreInfo }
  | { SystemContextInfo: SystemContextInfo }
  | { Settings: Settings }
  | { Setting: Setting }
  | { NovoAllowedCheckResult: NovoAllowedCheckResult }
  | { OptionInfo: OptionInfo }
  | { SystemInfo: SystemInfo }
  | { Limit: Limit }
  | { Attribute: Attribute }
  | { Application: Application }
  | { HelpSystemInfo: HelpSystemInfo }
  | { StreamData: StreamData }
  | { User: UserInfo }
  | { User: UserPrivileged }
  | { UserProfileProperty: UserProfileProperty }
  | { CheckResult: CheckResult }
  | { AuthenticationURL: AuthenticationURL }
  | { ClientScript: ClientScript }
  | { Result: MethodResult }
  | { Validate: Validate }
  | { MethodFrame: MethodFrame }
  | { MethodParameters: MethodParameters }
  | { MethodVariables: MethodVariables }
  | { Controls: Controls }
  | { Methods: Methods }
  | { Class: Class }
  | { NotFound: NotFound }
  | { Classes: Classes }
  | { ChildClasses: ChildClasses }
  | { Transitions: Transitions }
  | { States: States }
  | { BackwardReferences: BackwardReferences }
  | { ObjectClassAndArchiveKey: ObjectClassAndArchiveKey }
  | { LockResult: LockResult }
  | { ViewData: ViewData }
  | { CountCancelable: CountCancelable }
  | { Columns: Columns }
  | { Views: Views }
  | { Guides: Guides }
  | { GuidesGroups: GuidesGroups }
  | { Types: Types }
  | { PipeText: PipeText }
  | { DebugText: DebugText };
```

`xml.ResponseBody` описывает типизированные варианты. Во время выполнения
клиент проверяет наличие `<Response>`, обрабатывает `<Error>` и ищет тег,
который ожидает вызванный метод. Если такого тега нет, клиент выбрасывает
`UnexpectedResponseError`. TypeScript-типы не проверяют все поля XML-ответа.

Возможные элементы внутри `<Response>`:

- [`AuthenticationKey`](connection.md#xml-authenticationkey)
- [`AuthenticationURL`](connection.md#xml-authenticationurl)
- `<Class>` [`Class` (описание класса)](classes-and-types.md#xml-class-описание-класса)
- [`BLOB`](connection.md#xml-blob)
- [`Done`](#xml-done)
- [`CheckResult`](#xml-checkresult)
- [`ClassAttributes`](classes-and-types.md#xml-classattributes)
- [`ChildClasses`](classes-and-types.md#xml-childclasses)
- `<Result>` [`Result` (ответ на ClassDefaultRequisiteGet)](objects.md#xml-result-ответ-на-classdefaultrequisiteget)
- [`Classes`](classes-and-types.md#xml-classes)
- `<MethodsGroups>` [`MethodsGroups` (системные группы)](methods.md#xml-methodsgroups-системные-группы)
- `<MethodsGroups>` [`MethodsGroups` (пользовательские группы)](methods.md#xml-methodsgroups-пользовательские-группы)
- [`MethodGroupMembers`](methods.md#xml-methodgroupmembers)
- [`MethodsGroupUser`](methods.md#xml-methodsgroupuser)
- `<Methods>` [`Methods` (методы класса)](methods.md#xml-methods-методы-класса)
- [`States`](classes-and-types.md#xml-states)
- [`Transitions`](classes-and-types.md#xml-transitions)
- `<Views>` [`Views` (представления класса)](views.md#xml-views-представления-класса)
- `<Views>` [`Views` (представления со ссылками)](views.md#xml-views-представления-со-ссылками)
- [`CLOB`](connection.md#xml-clob)
- [`CombosData`](views.md#xml-combosdata)
- [`Session`](connection.md#xml-session)
- [`ContextInformationDataGetResult`](context-information.md#xml-contextinformationdatagetresult)
- [`ContextInformationStandardCommentsGetResult`](context-information.md#xml-contextinformationstandardcommentsgetresult)
- [`DebugPipeName`](connection.md#xml-debugpipename)
- [`DebugText`](connection.md#xml-debugtext)
- [`DSEResponse`](connection.md#xml-dseresponse)
- [`Attributes`](electronic-documents.md#xml-attributes)
- [`EdocAvestSupport`](electronic-documents.md#xml-edocavestsupport)
- [`Certificates`](electronic-documents.md#xml-certificates)
- [`EdocEnabled`](electronic-documents.md#xml-edocenabled)
- [`EdocPKISupport`](electronic-documents.md#xml-edocpkisupport)
- `<User>` [`User` (ответ на EdocUserGet)](electronic-documents.md#xml-user-ответ-на-edocuserget)
- [`EdocVersion`](electronic-documents.md#xml-edocversion)
- [`Error`](#xml-error)
- [`FileOnReportPath`](connection.md#xml-fileonreportpath)
- [`Form`](forms.md#xml-form)
- [`FormControls`](forms.md#xml-formcontrols)
- [`GuidesGroups`](classes-and-types.md#xml-guidesgroups)
- [`Guides`](classes-and-types.md#xml-guides)
- [`HelpComments`](connection.md#xml-helpcomments)
- [`HelpObjectData`](connection.md#xml-helpobjectdata)
- [`InstallationID`](licensing.md#xml-installationid)
- `<LicensingIsGULCheck>` [`LicensingIsGULCheck` (ответ)](licensing.md#xml-licensingisgulcheck-ответ)
- [`DataIDs`](licensing.md#xml-dataids)
- [`LicenseData`](licensing.md#xml-licensedata)
- [`SystemID`](licensing.md#xml-systemid)
- [`LockResult`](objects.md#xml-lockresult)
- `<Method>` [`Method` (описание метода)](methods.md#xml-method-описание-метода)
- [`BindingsCheck`](methods.md#xml-bindingscheck)
- `<Result>` [`Result` (ответ на MethodExecute)](methods.md#xml-result-ответ-на-methodexecute)
- [`Validate`](methods.md#xml-validate)
- [`Aliases`](methods.md#xml-aliases)
- [`ClientScript`](methods.md#xml-clientscript)
- `<Comment>` [`Comment` (комментарий к методу)](methods.md#xml-comment-комментарий-к-методу)
- [`Controls`](methods.md#xml-controls)
- [`MethodFrame`](methods.md#xml-methodframe)
- [`MethodParameters`](methods.md#xml-methodparameters)
- `<Result>` [`Result` (ответ на MethodPLPCallItemValueGet)](methods.md#xml-result-ответ-на-methodplpcallitemvalueget)
- [`PrintMethodTemplate`](methods.md#xml-printmethodtemplate)
- [`QualificatorReferenceInfo`](methods.md#xml-qualificatorreferenceinfo)
- [`QualificatorInfo`](methods.md#xml-qualificatorinfo)
- [`MethodShortInfo`](methods.md#xml-methodshortinfo)
- [`MethodVariables`](methods.md#xml-methodvariables)
- [`NCLOB`](connection.md#xml-nclob)
- [`NotFound`](#xml-notfound)
- [`NovoAllowedCheckResult`](connection.md#xml-novoallowedcheckresult)
- [`BackwardReferences`](objects.md#xml-backwardreferences)
- [`ObjectClassAndArchiveKey`](objects.md#xml-objectclassandarchivekey)
- [`ObjectClass`](objects.md#xml-objectclass)
- `<Result>` [`Result` (ответ на ObjectDefaultRequisiteValueGet)](objects.md#xml-result-ответ-на-objectdefaultrequisitevalueget)
- `<Object>` [`Object` (ответ на ObjectEditValidate)](objects.md#xml-object-ответ-на-objecteditvalidate)
- `<ObjectLockInformationGet>` [`ObjectLockInformationGet` (ответ)](objects.md#xml-objectlockinformationget-ответ)
- `<Result>` [`Result` (ответ на ObjectRequisiteValueGet)](objects.md#xml-result-ответ-на-objectrequisitevalueget)
- [`StatesHistory`](objects.md#xml-stateshistory)
- [`ValuesHistory`](objects.md#xml-valueshistory)
- `<OLEObject>` [`OLEObject` (ответ на OLELoad)](connection.md#xml-oleobject-ответ-на-oleload)
- `<OLEObject>` [`OLEObject` (ответ на OLESave)](connection.md#xml-oleobject-ответ-на-olesave)
- [`PipeText`](connection.md#xml-pipetext)
- [`PrintMacrosInfo`](connection.md#xml-printmacrosinfo)
- [`PrintMacros`](connection.md#xml-printmacros)
- [`PrintersDrivers`](connection.md#xml-printersdrivers)
- [`ProtocolInfo`](connection.md#xml-protocolinfo)
- [`RemoteProcedure`](remote-calls.md#xml-remoteprocedure)
- [`RemoteService`](remote-calls.md#xml-remoteservice)
- [`Reports`](reports.md#xml-reports)
- [`ReportsStream`](reports.md#xml-reportsstream)
- `<Result>` [`Result` (ответ на ReportHasOutput)](reports.md#xml-result-ответ-на-reporthasoutput)
- [`ReportsList`](reports.md#xml-reportslist)
- [`ParametersRelations`](reports.md#xml-parametersrelations)
- [`ReportShortInfo`](reports.md#xml-reportshortinfo)
- [`SavePoint`](methods.md#xml-savepoint)
- [`ServerDate`](connection.md#xml-serverdate)
- [`ServerDirectoriesList`](files-and-directories.md#xml-serverdirectorieslist)
- [`ServerErrorMessage`](connection.md#xml-servererrormessage)
- [`FileAttributes`](files-and-directories.md#xml-fileattributes)
- [`ServerFileContent`](files-and-directories.md#xml-serverfilecontent)
- [`ServerFileExistsResult`](files-and-directories.md#xml-serverfileexistsresult)
- [`FilesStruct`](files-and-directories.md#xml-filesstruct)
- [`ServerFilesList`](files-and-directories.md#xml-serverfileslist)
- [`StreamData`](#xml-streamdata)
- [`SubMethodFrame`](methods.md#xml-submethodframe)
- [`Application`](system.md#xml-application)
- [`SystemContextInfo`](system.md#xml-systemcontextinfo)
- [`Attribute`](system.md#xml-attribute)
- [`CoreInfo`](system.md#xml-coreinfo)
- [`HelpSystemInfo`](system.md#xml-helpsysteminfo)
- [`SystemInfo`](system.md#xml-systeminfo)
- [`SystemLegalNotice`](system.md#xml-systemlegalnotice)
- [`Limit`](system.md#xml-limit)
- [`SystemMenu`](system.md#xml-systemmenu)
- [`ID`](system.md#xml-id)
- [`OptionInfo`](system.md#xml-optioninfo)
- [`ServerInfo`](system.md#xml-serverinfo)
- [`Setting`](system.md#xml-setting)
- [`Settings`](system.md#xml-settings)
- `<User>` [`User` (ответ на SystemUserPrivilegedGet)](system.md#xml-user-ответ-на-systemuserprivilegedget)
- [`Types`](classes-and-types.md#xml-types)
- [`TypeValidatorScript`](classes-and-types.md#xml-typevalidatorscript)
- `<User>` [`User` (ответ на UserInfoGet)](users.md#xml-user-ответ-на-userinfoget)
- [`UserLastSuccessfulLoginInfo`](users.md#xml-userlastsuccessfullogininfo)
- [`UserLoginInfos`](users.md#xml-userlogininfos)
- `<UserMenuItem>` [`UserMenuItem` (ответ на UserMenuItemAdd)](users.md#xml-usermenuitem-ответ-на-usermenuitemadd)
- [`UserMenu`](users.md#xml-usermenu)
- `<Columns>` [`Columns` (колонки пункта меню)](users.md#xml-columns-колонки-пункта-меню)
- `<Filter>` [`Filter` (фильтр пункта меню)](users.md#xml-filter-фильтр-пункта-меню)
- [`TextFilter`](users.md#xml-textfilter)
- [`UserProfileProperty`](users.md#xml-userprofileproperty)
- [`View`](views.md#xml-view)
- `<Methods>` [`Methods` (методы представления)](views.md#xml-methods-методы-представления)
- [`ViewClasses`](views.md#xml-viewclasses)
- `<Columns>` [`Columns` (колонки представления)](views.md#xml-columns-колонки-представления)
- `<Comment>` [`Comment` (комментарий к представлению)](views.md#xml-comment-комментарий-к-представлению)
- [`CountCancelable`](views.md#xml-countcancelable)
- [`Count`](views.md#xml-count)
- [`ViewData`](views.md#xml-viewdata)
- [`Rows`](views.md#xml-rows)
- [`Row`](views.md#xml-row)
- [`StatisticsOnColumnCancelable`](views.md#xml-statisticsoncolumncancelable)
- [`StatisticsOnColumn`](views.md#xml-statisticsoncolumn)
- [`PrintPatternColumns`](views.md#xml-printpatterncolumns)
- [`PrintPatterns`](views.md#xml-printpatterns)
- [`ViewShortInfo`](views.md#xml-viewshortinfo)

<a name="xml-streamdata"></a>

## `StreamData`

```xml
<StreamData URL="text"/>
```

URL отдельного запроса для передачи данных.

[`xml.StreamData`](../../src/xml/responses.ts). URL-адрес ресурса WebView-модуля.

```ts
export interface StreamData {
  "@URL": string;
}
```

| XML    | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                                                                              |
| ------ | -------- | ---------------- | :-------: | ------------------------------------------------------------------------------------------------ |
| `@URL` | `string` | `string`         |    `1`    | Адрес отдельного запроса для передачи данных. Если значение не задано, передаётся пустая строка. |

<a name="xml-done"></a>

## `Done`

```xml
<Done/>
```

[`xml.Done`](../../src/xml/responses.ts). Пустой ответ, подтверждающий успешное выполнение действия (например, отключение сессии).

```ts
export type Done = "";
```
