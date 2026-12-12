# Представления

[Содержание протокола](../protocol.md)

## Поддержка в TypeScript

| Запрос XML                                                                                | Метод `Client`                                      | Успешный ответ XML                                                                  | Результат `Client`                                    | Статус |
| ----------------------------------------------------------------------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------- | :----: |
| [`ClassViewsGet`](#xml-classviewsget)                                                     | [`classViewsGet`](../../src/client.ts)              | [`Views` (представления класса)](#xml-views-представления-класса)                   | [`models.View[]`](../../src/models/responses.ts)      | ⚠️     |
| [`ClassViewsWithReferencesGet`](#xml-classviewswithreferencesget)                         | —                                                   | [`Views` (представления со ссылками)](#xml-views-представления-со-ссылками)         | —                                                     | ❌      |
| [`CombosDataGet`](#xml-combosdataget)                                                     | —                                                   | [`CombosData`](#xml-combosdata)                                                     | —                                                     | ❌      |
| [`ViewAvailableMethodsGet`](#xml-viewavailablemethodsget)                                 | —                                                   | [`Methods` (методы представления)](#xml-methods-методы-представления)               | —                                                     | ❌      |
| [`ViewClassGet`](#xml-viewclassget)                                                       | —                                                   | [`ViewClasses`](#xml-viewclasses)                                                   | —                                                     | ❌      |
| [`ViewColumnsGet`](#xml-viewcolumnsget)                                                   | [`viewColumnsGet`](../../src/client.ts)             | [`Columns` (колонки представления)](#xml-columns-колонки-представления)             | [`models.Column[]`](../../src/models/responses.ts)    | ⚠️     |
| [`ViewGet`](#xml-viewget)                                                                 | —                                                   | [`View`](#xml-view)                                                                 | —                                                     | ❌      |
| [`ViewCommentGet`](#xml-viewcommentget)                                                   | —                                                   | [`Comment` (комментарий к представлению)](#xml-comment-комментарий-к-представлению) | —                                                     | ❌      |
| [`ViewDataGetCancelable`](#xml-viewdatagetcancelable)                                     | [`viewDataGetCancelable`](../../src/client.ts)      | [`ViewData`](#xml-viewdata)                                                         | [`models.RowItem[][]`](../../src/models/responses.ts) | ⚠️     |
| [`ViewDataGet`](#xml-viewdataget)                                                         | —                                                   | [`Rows`](#xml-rows)                                                                 | —                                                     | ❌      |
| [`ViewDataCountGetCancelable`](#xml-viewdatacountgetcancelable)                           | [`viewDataCountGetCancelable`](../../src/client.ts) | [`CountCancelable`](#xml-countcancelable)                                           | `number`                                              | ⚠️     |
| [`ViewDataCountGet`](#xml-viewdatacountget)                                               | —                                                   | [`Count`](#xml-count)                                                               | —                                                     | ❌      |
| [`ViewDataCountJobPing`](#xml-viewdatacountjobping)                                       | —                                                   | [`CountCancelable`](#xml-countcancelable)                                           | —                                                     | ❌      |
| [`ViewDataJobDelete`](#xml-viewdatajobdelete)                                             | —                                                   | [`Done`](xml-structures.md#xml-done)                                                | —                                                     | ❌      |
| [`ViewDataJobPing`](#xml-viewdatajobping)                                                 | —                                                   | [`ViewData`](#xml-viewdata)                                                         | —                                                     | ❌      |
| [`ViewDataStatisticsOnColumnGetCancelable`](#xml-viewdatastatisticsoncolumngetcancelable) | —                                                   | [`StatisticsOnColumnCancelable`](#xml-statisticsoncolumncancelable)                 | —                                                     | ❌      |
| [`ViewDataStatisticsOnColumnGet`](#xml-viewdatastatisticsoncolumnget)                     | —                                                   | [`StatisticsOnColumn`](#xml-statisticsoncolumn)                                     | —                                                     | ❌      |
| [`ViewDataStatisticsOnColumnJobPing`](#xml-viewdatastatisticsoncolumnjobping)             | —                                                   | [`StatisticsOnColumnCancelable`](#xml-statisticsoncolumncancelable)                 | —                                                     | ❌      |
| [`ViewDataSumColumnsGetCancelable`](#xml-viewdatasumcolumnsgetcancelable)                 | —                                                   | [`ViewData`](#xml-viewdata)                                                         | —                                                     | ❌      |
| [`ViewDataSumColumnsGet`](#xml-viewdatasumcolumnsget)                                     | —                                                   | [`Rows`](#xml-rows)                                                                 | —                                                     | ❌      |
| [`ViewPrintPatternAdd`](#xml-viewprintpatternadd)                                         | —                                                   | [`Done`](xml-structures.md#xml-done)                                                | —                                                     | ❌      |
| [`ViewPrintPatternColumnsGet`](#xml-viewprintpatterncolumnsget)                           | —                                                   | [`PrintPatternColumns`](#xml-printpatterncolumns)                                   | —                                                     | ❌      |
| [`ViewPrintPatternDelete`](#xml-viewprintpatterndelete)                                   | —                                                   | [`Done`](xml-structures.md#xml-done)                                                | —                                                     | ❌      |
| [`ViewPrintPatternUpdate`](#xml-viewprintpatternupdate)                                   | —                                                   | [`Done`](xml-structures.md#xml-done)                                                | —                                                     | ❌      |
| [`ViewPrintPatternsGet`](#xml-viewprintpatternsget)                                       | —                                                   | [`PrintPatterns`](#xml-printpatterns)                                               | —                                                     | ❌      |
| [`ViewPrintingLog`](#xml-viewprintinglog)                                                 | —                                                   | [`Done`](xml-structures.md#xml-done)                                                | —                                                     | ❌      |
| [`ViewShortInfoGet`](#xml-viewshortinfoget)                                               | —                                                   | [`ViewShortInfo`](#xml-viewshortinfo)                                               | —                                                     | ❌      |

## Команды

### `ClassViewsGet`

Возвращает представления класса.

**Запрос**

```xml
<Request>
  <ClassViewsGet SessionID="session-id" ClassID="class-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |
| `@ClassID`   | `string` | `string`         | `0..1`    | Короткое имя класса.  |

**Успешный ответ**

```xml
<Response>
  <Views>
    <View
      ID="text" Name="text" ShortName="text" IsDefault="text" CellStyleScript="text"
      Properties="text" ContainHierarchy="text" Distance="1"
      FilterMethodShortName="text" FilterMethodProperties="text" ExtensionID="text"
      SourceID="text" ObjectRights="text" OrderBy="text" Hints="text" ToPrinter="text"
      ToFile="text"/>
  </Views>
</Response>
```

| XML    | Тип XML             | Тип в Typescript              | Кратность | Назначение / формат |
| ------ | ------------------- | ----------------------------- | :-------: | ------------------- |
| `View` | [`View`](#xml-view) | `models.View[]`               | `0..*`    | Массив представлений (может быть пустым). |

Поля вложенных элементов: [`Views` (представления класса)](#xml-views-представления-класса).

Структура [запроса](#xml-classviewsget) и [ответа](#xml-views-представления-класса).

### `ClassViewsWithReferencesGet`

Возвращает представления класса с описанием ссылок.

**Запрос**

```xml
<Request>
  <ClassViewsWithReferencesGet
    SessionID="session-id" ClassID="class-id" Qual="text" TargetClassID="text"/>
</Request>
```

| XML              | Тип XML  | Кратность | Назначение / формат            |
| ---------------- | -------- | :-------: | ------------------------------ |
| `@SessionID`     | `string` | `0..1`    | Идентификатор сессии.          |
| `@ClassID`       | `string` | `0..1`    | Идентификатор класса.          |
| `@Qual`          | `string` | `0..1`    |                                |
| `@TargetClassID` | `string` | `0..1`    | Идентификатор целевого класса. |

**Успешный ответ**

```xml
<Response>
  <Views>
    <ViewInfo ViewID="view-id" Alias="text"/>
  </Views>
</Response>
```

| XML        | Тип XML                     | Кратность | Назначение / формат |
| ---------- | --------------------------- | :-------: | ------------------- |
| `ViewInfo` | [`ViewInfo`](#xml-viewinfo) | `0..*`    |                     |

Поля вложенных элементов: [`Views` (представления со ссылками)](#xml-views-представления-со-ссылками).

Структура [запроса](#xml-classviewswithreferencesget) и [ответа](#xml-views-представления-со-ссылками).

### `CombosDataGet`

**Запрос**

```xml
<Request>
  <CombosDataGet SessionID="session-id">
    <ComboParameters
      ViewShortName="text" ColumnName="text" Index="text" Hint="text" OrderBy="text">
      <ComboFilter><!-- структура: ComboFilter --></ComboFilter>
      <DynamicFilter><!-- структура: DynamicFilter --></DynamicFilter>
      <DynamicFilterBind><!-- структура: DynamicFilterBind --></DynamicFilterBind>
    </ComboParameters>
  </CombosDataGet>
</Request>
```

| XML               | Тип XML                                   | Кратность | Назначение / формат   |
| ----------------- | ----------------------------------------- | :-------: | --------------------- |
| `@SessionID`      | `string`                                  | `0..1`    | Идентификатор сессии. |
| `ComboParameters` | [`ComboParameters`](#xml-comboparameters) | `0..*`    |                       |

**Успешный ответ**

```xml
<Response>
  <CombosData>
    <ComboData Index="text">
      <ComboItemData><!-- структура: ComboItemData --></ComboItemData>
    </ComboData>
  </CombosData>
</Response>
```

| XML         | Тип XML                       | Кратность | Назначение / формат |
| ----------- | ----------------------------- | :-------: | ------------------- |
| `ComboData` | [`ComboData`](#xml-combodata) | `0..*`    |                     |

Поля вложенных элементов: [`CombosData`](#xml-combosdata).

Структура [запроса](#xml-combosdataget) и [ответа](#xml-combosdata).

### `ViewAvailableMethodsGet`

Возвращает методы, доступные в представлении.

**Запрос**

```xml
<Request>
  <ViewAvailableMethodsGet SessionID="session-id" ViewID="view-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат          |
| ------------ | -------- | :-------: | ---------------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии.        |
| `@ViewID`    | `string` | `0..1`    | Идентификатор представления. |

**Успешный ответ**

```xml
<Response>
  <Methods>
    <Method ID="text"/>
  </Methods>
</Response>
```

| XML      | Тип XML                                                             | Кратность | Назначение / формат |
| -------- | ------------------------------------------------------------------- | :-------: | ------------------- |
| `Method` | [`Method` (идентификатор метода)](#xml-method-идентификатор-метода) | `0..*`    |                     |

Поля вложенных элементов: [`Methods` (методы представления)](#xml-methods-методы-представления).

Структура [запроса](#xml-viewavailablemethodsget) и [ответа](#xml-methods-методы-представления).

### `ViewClassGet`

Возвращает класс представления.

**Запрос**

```xml
<Request>
  <ViewClassGet SessionID="session-id" ViewID="view-id" ViewShortName="text"/>
</Request>
```

| XML              | Тип XML  | Кратность | Назначение / формат          |
| ---------------- | -------- | :-------: | ---------------------------- |
| `@SessionID`     | `string` | `0..1`    | Идентификатор сессии.        |
| `@ViewID`        | `string` | `0..1`    | Идентификатор представления. |
| `@ViewShortName` | `string` | `0..1`    | Короткое имя представления.  |

**Успешный ответ**

```xml
<Response>
  <ViewClasses>
    <ViewClass ID="text"/>
  </ViewClasses>
</Response>
```

| XML         | Тип XML                       | Кратность | Назначение / формат |
| ----------- | ----------------------------- | :-------: | ------------------- |
| `ViewClass` | [`ViewClass`](#xml-viewclass) | `0..*`    |                     |

Поля вложенных элементов: [`ViewClasses`](#xml-viewclasses).

Структура [запроса](#xml-viewclassget) и [ответа](#xml-viewclasses).

### `ViewColumnsGet`

Возвращает колонки представления.

**Запрос**

```xml
<Request>
  <ViewColumnsGet SessionID="session-id" ViewID="view-id"/>
</Request>
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат          |
| ------------ | -------- | ---------------- | :-------: | ---------------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии.        |
| `@ViewID`    | `string` | `string`         | `0..1`    | Идентификатор представления. |

**Успешный ответ**

```xml
<Response>
  <Columns>
    <Column
      Name="text" Width="text" Align="text" Position="text" Qual="text" Alias="text"
      Base="text" IsEditable="text" IsSizeable="text" IsCellStyle="text"
      DataPrecision="text" SourceDataPrecision="text" IsFilterRequired="text"
      ToolTip="text" IsInvisible="text" ReferenceID="text" TargetClassID="text"
      ReferenceType="text" ReferenceViewID="text" ReferenceClassID="text"
      ReferenceCondition="text" OrderByPosition="text" OrderByType="text" Hint="text"
      Logging="text" AbilityPerformOperation="true"/>
  </Columns>
</Response>
```

| XML      | Тип XML                 | Тип в Typescript                  | Кратность | Назначение / формат |
| -------- | ----------------------- | --------------------------------- | :-------: | ------------------- |
| `Column` | [`Column`](#xml-column) | `models.Column[]`                 | `0..*`    | Массив колонок (может быть пустым). |

Поля вложенных элементов: [`Columns` (колонки представления)](#xml-columns-колонки-представления).

Структура [запроса](#xml-viewcolumnsget) и [ответа](#xml-columns-колонки-представления).

### `ViewGet`

Возвращает описание представления.

**Запрос**

```xml
<Request>
  <ViewGet
    SessionID="session-id" ClassID="class-id" ViewID="view-id" ViewShortName="text"/>
</Request>
```

| XML              | Тип XML  | Кратность | Назначение / формат          |
| ---------------- | -------- | :-------: | ---------------------------- |
| `@SessionID`     | `string` | `0..1`    | Идентификатор сессии.        |
| `@ClassID`       | `string` | `0..1`    | Идентификатор класса.        |
| `@ViewID`        | `string` | `0..1`    | Идентификатор представления. |
| `@ViewShortName` | `string` | `0..1`    | Короткое имя представления.  |

**Успешный ответ**

```xml
<Response>
  <View
    ID="text" Name="text" ShortName="text" IsDefault="text" CellStyleScript="text"
    Properties="text" ContainHierarchy="text" Distance="1"
    FilterMethodShortName="text" FilterMethodProperties="text" ExtensionID="text"
    SourceID="text" ObjectRights="text" OrderBy="text" Hints="text" ToPrinter="text"
    ToFile="text"/>
</Response>
```

| XML                       | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                                |
| ------------------------- | -------- | --------------------- | :-------: | -------------------------------------------------- |
| `@ID`                     | `string` | —                     | `1`       | Если значение не задано, передаётся пустая строка. |
| `@Name`                   | `string` | —                     | `1`       | Если значение не задано, передаётся пустая строка. |
| `@ShortName`              | `string` | —                     | `1`       | Если значение не задано, передаётся пустая строка. |
| `@IsDefault`              | `string` | —                     | `0..1`    |                                                    |
| `@CellStyleScript`        | `string` | —                     | `0..1`    |                                                    |
| `@Properties`             | `string` | —                     | `0..1`    |                                                    |
| `@ContainHierarchy`       | `string` | —                     | `0..1`    |                                                    |
| `@Distance`               | `int`    | —                     | `1`       |                                                    |
| `@FilterMethodShortName`  | `string` | —                     | `0..1`    |                                                    |
| `@FilterMethodProperties` | `string` | —                     | `0..1`    |                                                    |
| `@ExtensionID`            | `string` | —                     | `0..1`    |                                                    |
| `@SourceID`               | `string` | —                     | `0..1`    |                                                    |
| `@ObjectRights`           | `string` | —                     | `0..1`    |                                                    |
| `@OrderBy`                | `string` | —                     | `0..1`    |                                                    |
| `@Hints`                  | `string` | —                     | `0..1`    |                                                    |
| `@ToPrinter`              | `string` | —                     | `0..1`    |                                                    |
| `@ToFile`                 | `string` | —                     | `0..1`    |                                                    |

Структура [запроса](#xml-viewget) и [ответа](#xml-view).

### `ViewCommentGet`

Возвращает комментарий к представлению.

**Запрос**

```xml
<Request>
  <ViewCommentGet SessionID="session-id" ViewID="view-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат          |
| ------------ | -------- | :-------: | ---------------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии.        |
| `@ViewID`    | `string` | `0..1`    | Идентификатор представления. |

**Успешный ответ**

```xml
<Response>
  <Comment Text="text"/>
</Response>
```

| XML     | Тип XML  | Кратность | Назначение / формат                                |
| ------- | -------- | :-------: | -------------------------------------------------- |
| `@Text` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-viewcommentget) и [ответа](#xml-comment-комментарий-к-представлению).

### `ViewDataGetCancelable`

Запускает отменяемую выборку строк.

**Запрос**

```xml
<Request>
  <ViewDataGetCancelable
    SessionID="session-id" ViewShortName="text" Hint="text" RowsLimit="text"
    OrderBy="text" ClassID="class-id" UseArchiveView="true"
    AllowTimestampMilliseconds="true">
    <CollectionFilter CollectionID="text" CollectionIDIsNULL="text"/>
    <ObjectFilter ObjectID="object-id"/>
    <ClassFilter>
      <ClassInfo ClassID="class-id"/>
    </ClassFilter>
    <DependencyFilter Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </DependencyFilter>
    <DynamicFilter Clause="text"/>
    <DynamicFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </DynamicFilterBind>
    <UserFilter ExtraFilter="text">
      <OR><!-- структура: OR --></OR>
      <AND><!-- структура: AND --></AND>
    </UserFilter>
    <AdditionalFilter Clause="text"/>
    <AdditionalFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </AdditionalFilterBind>
    <HierarchyFilter
      HierarchyLevel="text" HierarchyFilter="text" HierarchyLevelIsNULL="text"/>
    <ReferencingFilter ReferencingObjectID="text">
      <ReferencingColumn><!-- структура: ReferencingColumn --></ReferencingColumn>
    </ReferencingFilter>
    <ArbitraryFilter Clause="text"/>
    <ArbitraryFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </ArbitraryFilterBind>
    <ObjectsCheckFilter>
      <Object ID="text"/>
    </ObjectsCheckFilter>
  </ViewDataGetCancelable>
</Request>
```

| XML                           | Тип XML                                                     | Тип в Typescript                    | Кратность | Назначение / формат                                         |
| ----------------------------- | ----------------------------------------------------------- | ----------------------------------- | :-------: | ----------------------------------------------------------- |
| `@SessionID`                  | `string`                                                    | `string`                            | `0..1`    | Идентификатор сессии.                                       |
| `CollectionFilter`            | [`CollectionFilter`](#xml-collectionfilter)                 | `string \| undefined`               | `0..1`    | Фильтр по коллекции.                                        |
| `ObjectFilter`                | [`ObjectFilter`](#xml-objectfilter)                         | `string \| undefined`               | `0..1`    | Фильтр по объекту.                                          |
| `ClassFilter`                 | [`ClassFilter`](#xml-classfilter)                           | `string \| undefined`               | `0..1`    | Фильтр по классу.                                           |
| `ClassFilter/ClassInfo`       | [`ClassInfo`](classes-and-types.md#xml-classinfo)           | `string \| undefined`               | `0..*`    |                                                             |
| `DependencyFilter`            | [`DependencyFilter`](#xml-dependencyfilter)                 | —                                   | `0..1`    |                                                             |
| `DynamicFilter`               | [`DynamicFilter`](#xml-dynamicfilter)                       | —                                   | `0..1`    |                                                             |
| `DynamicFilterBind`           | [`DynamicFilterBind`](#xml-dynamicfilterbind)               | —                                   | `0..1`    |                                                             |
| `UserFilter`                  | [`UserFilter`](#xml-userfilter)                             | `models.UserFilter \| undefined`    | `0..1`    | Пользовательский фильтр.                                    |
| `AdditionalFilter`            | [`AdditionalFilter`](#xml-additionalfilter)                 | —                                   | `0..1`    |                                                             |
| `AdditionalFilterBind`        | [`AdditionalFilterBind`](#xml-additionalfilterbind)         | `string \| undefined`               | `0..1`    | Дополнительный фильтр.                                      |
| `HierarchyFilter`             | [`HierarchyFilter`](#xml-hierarchyfilter)                   | —                                   | `0..1`    |                                                             |
| `ReferencingFilter`           | [`ReferencingFilter`](#xml-referencingfilter)               | —                                   | `0..1`    |                                                             |
| `ArbitraryFilter`             | [`ArbitraryFilter`](#xml-arbitraryfilter)                   | —                                   | `0..1`    |                                                             |
| `ArbitraryFilterBind`         | [`ArbitraryFilterBind`](#xml-arbitraryfilterbind)           | —                                   | `0..1`    |                                                             |
| `ObjectsCheckFilter`          | контейнер                                                   | —                                   | `0..1`    |                                                             |
| `ObjectsCheckFilter/Object`   | [`Object` (объект в фильтре)](#xml-object-объект-в-фильтре) | —                                   | `0..*`    |                                                             |
| `@ViewShortName`              | `string`                                                    | `string`                            | `0..1`    | Короткое имя представления.                                 |
| `@Hint`                       | `string`                                                    | `string \| undefined`               | `0..1`    | Подсказка для оптимизатора, например `FIRST_ROWS`.          |
| `@RowsLimit`                  | `string`                                                    | `number \| undefined`               | `0..1`    | Максимальное число строк.                                   |
| `@OrderBy`                    | `string`                                                    | `string \| undefined`               | `0..1`    | Сортировка по колонке (опционально, например, `"C_2 ASC"`). |
| `@ClassID`                    | `string`                                                    | `string`                            | `0..1`    | Идентификатор класса.                                       |
| `@UseArchiveView`             | `boolean` (формат зависит от сервера)                       | —                                   | `0..1`    | Запрашивает архивное представление.                         |
| `@AllowTimestampMilliseconds` | `boolean` (формат зависит от сервера)                       | `boolean \| undefined`              | `0..1`    | Разрешает миллисекунды в метках времени.                    |

**Успешный ответ**

```xml
<Response>
  <ViewData Job="1" NextPingTimeout="1000"/>
</Response>
```

```xml
<Response>
  <ViewData>
    <Row><!-- структура: Row --></Row>
  </ViewData>
</Response>
```

Номер задания и интервал опроса либо готовые строки.

| XML                | Тип XML           | Тип в Typescript            | Кратность | Назначение / формат                        |
| ------------------ | ----------------- | --------------------------- | :-------: | ------------------------------------------ |
| `Row`              | [`Row`](#xml-row) | `models.RowItem[][]`        | `0..*`    | Массив строк (может быть пустым).          |
| `@Job`             | `int`             | —                           | `0..1`    |                                            |
| `@NextPingTimeout` | `int`             | —                           | `0..1`    | Интервал до следующей проверки готовности. |

Поля вложенных элементов: [`ViewData`](#xml-viewdata).

Структура [запроса](#xml-viewdatagetcancelable) и [ответа](#xml-viewdata).

### `ViewDataGet`

Возвращает строки представления.

**Запрос**

```xml
<Request>
  <ViewDataGet
    SessionID="session-id" ViewShortName="text" Hint="text" RowsLimit="text"
    OrderBy="text" ClassID="class-id" UseArchiveView="true"
    AllowTimestampMilliseconds="true">
    <CollectionFilter CollectionID="text" CollectionIDIsNULL="text"/>
    <ObjectFilter ObjectID="object-id"/>
    <ClassFilter>
      <ClassInfo ClassID="class-id"/>
    </ClassFilter>
    <DependencyFilter Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </DependencyFilter>
    <DynamicFilter Clause="text"/>
    <DynamicFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </DynamicFilterBind>
    <UserFilter ExtraFilter="text">
      <OR><!-- структура: OR --></OR>
      <AND><!-- структура: AND --></AND>
    </UserFilter>
    <AdditionalFilter Clause="text"/>
    <AdditionalFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </AdditionalFilterBind>
    <HierarchyFilter
      HierarchyLevel="text" HierarchyFilter="text" HierarchyLevelIsNULL="text"/>
    <ReferencingFilter ReferencingObjectID="text">
      <ReferencingColumn><!-- структура: ReferencingColumn --></ReferencingColumn>
    </ReferencingFilter>
    <ArbitraryFilter Clause="text"/>
    <ArbitraryFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </ArbitraryFilterBind>
    <ObjectsCheckFilter>
      <Object ID="text"/>
    </ObjectsCheckFilter>
  </ViewDataGet>
</Request>
```

| XML                           | Тип XML                                                     | Кратность | Назначение / формат                 |
| ----------------------------- | ----------------------------------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                  | `string`                                                    | `0..1`    | Идентификатор сессии.               |
| `CollectionFilter`            | [`CollectionFilter`](#xml-collectionfilter)                 | `0..1`    |                                     |
| `ObjectFilter`                | [`ObjectFilter`](#xml-objectfilter)                         | `0..1`    |                                     |
| `ClassFilter`                 | [`ClassFilter`](#xml-classfilter)                           | `0..1`    |                                     |
| `ClassFilter/ClassInfo`       | [`ClassInfo`](classes-and-types.md#xml-classinfo)           | `0..*`    |                                     |
| `DependencyFilter`            | [`DependencyFilter`](#xml-dependencyfilter)                 | `0..1`    |                                     |
| `DynamicFilter`               | [`DynamicFilter`](#xml-dynamicfilter)                       | `0..1`    |                                     |
| `DynamicFilterBind`           | [`DynamicFilterBind`](#xml-dynamicfilterbind)               | `0..1`    |                                     |
| `UserFilter`                  | [`UserFilter`](#xml-userfilter)                             | `0..1`    |                                     |
| `AdditionalFilter`            | [`AdditionalFilter`](#xml-additionalfilter)                 | `0..1`    |                                     |
| `AdditionalFilterBind`        | [`AdditionalFilterBind`](#xml-additionalfilterbind)         | `0..1`    |                                     |
| `HierarchyFilter`             | [`HierarchyFilter`](#xml-hierarchyfilter)                   | `0..1`    |                                     |
| `ReferencingFilter`           | [`ReferencingFilter`](#xml-referencingfilter)               | `0..1`    |                                     |
| `ArbitraryFilter`             | [`ArbitraryFilter`](#xml-arbitraryfilter)                   | `0..1`    |                                     |
| `ArbitraryFilterBind`         | [`ArbitraryFilterBind`](#xml-arbitraryfilterbind)           | `0..1`    |                                     |
| `ObjectsCheckFilter`          | контейнер                                                   | `0..1`    |                                     |
| `ObjectsCheckFilter/Object`   | [`Object` (объект в фильтре)](#xml-object-объект-в-фильтре) | `0..*`    |                                     |
| `@ViewShortName`              | `string`                                                    | `0..1`    | Короткое имя представления.         |
| `@Hint`                       | `string`                                                    | `0..1`    |                                     |
| `@RowsLimit`                  | `string`                                                    | `0..1`    |                                     |
| `@OrderBy`                    | `string`                                                    | `0..1`    |                                     |
| `@ClassID`                    | `string`                                                    | `0..1`    | Идентификатор класса.               |
| `@UseArchiveView`             | `boolean` (формат зависит от сервера)                       | `0..1`    | Запрашивает архивное представление. |
| `@AllowTimestampMilliseconds` | `boolean` (формат зависит от сервера)                       | `0..1`    |                                     |

**Успешный ответ**

```xml
<Response>
  <Rows>
    <Row>
      <RowItem><!-- структура: RowItem --></RowItem>
    </Row>
  </Rows>
</Response>
```

Строки представления.

| XML   | Тип XML           | Кратность | Назначение / формат |
| ----- | ----------------- | :-------: | ------------------- |
| `Row` | [`Row`](#xml-row) | `0..*`    |                     |

Поля вложенных элементов: [`Rows`](#xml-rows).

Структура [запроса](#xml-viewdataget) и [ответа](#xml-rows).

### `ViewDataCountGetCancelable`

Запускает отменяемый подсчёт строк.

**Запрос**

```xml
<Request>
  <ViewDataCountGetCancelable
    SessionID="session-id" ViewShortName="text" UseArchiveView="true"
    ClassID="class-id">
    <CollectionFilter CollectionID="text" CollectionIDIsNULL="text"/>
    <ObjectFilter ObjectID="object-id"/>
    <ClassFilter>
      <ClassInfo ClassID="class-id"/>
    </ClassFilter>
    <DependencyFilter Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </DependencyFilter>
    <DynamicFilter Clause="text"/>
    <DynamicFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </DynamicFilterBind>
    <UserFilter ExtraFilter="text">
      <OR><!-- структура: OR --></OR>
      <AND><!-- структура: AND --></AND>
    </UserFilter>
    <AdditionalFilter Clause="text"/>
    <AdditionalFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </AdditionalFilterBind>
    <HierarchyFilter
      HierarchyLevel="text" HierarchyFilter="text" HierarchyLevelIsNULL="text"/>
    <ReferencingFilter ReferencingObjectID="text">
      <ReferencingColumn><!-- структура: ReferencingColumn --></ReferencingColumn>
    </ReferencingFilter>
    <ArbitraryFilter Clause="text"/>
    <ArbitraryFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </ArbitraryFilterBind>
    <ObjectsCheckFilter>
      <Object ID="text"/>
    </ObjectsCheckFilter>
  </ViewDataCountGetCancelable>
</Request>
```

| XML                         | Тип XML                                                     | Тип в Typescript                    | Кратность | Назначение / формат                 |
| --------------------------- | ----------------------------------------------------------- | ----------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                | `string`                                                    | `string`                            | `0..1`    | Идентификатор сессии.               |
| `CollectionFilter`          | [`CollectionFilter`](#xml-collectionfilter)                 | `string \| undefined`               | `0..1`    | Фильтр по коллекции.                |
| `ObjectFilter`              | [`ObjectFilter`](#xml-objectfilter)                         | `string \| undefined`               | `0..1`    | Фильтр по объекту.                  |
| `ClassFilter`               | [`ClassFilter`](#xml-classfilter)                           | `string \| undefined`               | `0..1`    | Фильтр по классу.                   |
| `ClassFilter/ClassInfo`     | [`ClassInfo`](classes-and-types.md#xml-classinfo)           | `string \| undefined`               | `0..*`    |                                     |
| `DependencyFilter`          | [`DependencyFilter`](#xml-dependencyfilter)                 | —                                   | `0..1`    |                                     |
| `DynamicFilter`             | [`DynamicFilter`](#xml-dynamicfilter)                       | —                                   | `0..1`    |                                     |
| `DynamicFilterBind`         | [`DynamicFilterBind`](#xml-dynamicfilterbind)               | —                                   | `0..1`    |                                     |
| `UserFilter`                | [`UserFilter`](#xml-userfilter)                             | `models.UserFilter \| undefined`    | `0..1`    | Пользовательский фильтр.            |
| `AdditionalFilter`          | [`AdditionalFilter`](#xml-additionalfilter)                 | —                                   | `0..1`    |                                     |
| `AdditionalFilterBind`      | [`AdditionalFilterBind`](#xml-additionalfilterbind)         | `string \| undefined`               | `0..1`    | Дополнительный фильтр.              |
| `HierarchyFilter`           | [`HierarchyFilter`](#xml-hierarchyfilter)                   | —                                   | `0..1`    |                                     |
| `ReferencingFilter`         | [`ReferencingFilter`](#xml-referencingfilter)               | —                                   | `0..1`    |                                     |
| `ArbitraryFilter`           | [`ArbitraryFilter`](#xml-arbitraryfilter)                   | —                                   | `0..1`    |                                     |
| `ArbitraryFilterBind`       | [`ArbitraryFilterBind`](#xml-arbitraryfilterbind)           | —                                   | `0..1`    |                                     |
| `ObjectsCheckFilter`        | контейнер                                                   | —                                   | `0..1`    |                                     |
| `ObjectsCheckFilter/Object` | [`Object` (объект в фильтре)](#xml-object-объект-в-фильтре) | —                                   | `0..*`    |                                     |
| `@ViewShortName`            | `string`                                                    | `string`                            | `0..1`    | Короткое имя представления.         |
| `@UseArchiveView`           | `boolean` (формат зависит от сервера)                       | —                                   | `0..1`    | Запрашивает архивное представление. |
| `@ClassID`                  | `string`                                                    | `string`                            | `0..1`    | Идентификатор класса.               |

**Успешный ответ**

```xml
<Response>
  <CountCancelable Value="text" Job="1" NextPingTimeout="1"/>
</Response>
```

| XML                | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                        |
| ------------------ | -------- | ---------------- | :-------: | ------------------------------------------ |
| `@Value`           | `string` | `number`         | `0..1`    | Число строк в представлении.               |
| `@Job`             | `int`    | —                | `0..1`    |                                            |
| `@NextPingTimeout` | `int`    | —                | `0..1`    | Интервал до следующей проверки готовности. |

Структура [запроса](#xml-viewdatacountgetcancelable) и [ответа](#xml-countcancelable).

### `ViewDataCountGet`

Возвращает число строк.

**Запрос**

```xml
<Request>
  <ViewDataCountGet
    SessionID="session-id" ViewShortName="text" UseArchiveView="true"
    ClassID="class-id">
    <CollectionFilter CollectionID="text" CollectionIDIsNULL="text"/>
    <ObjectFilter ObjectID="object-id"/>
    <ClassFilter>
      <ClassInfo ClassID="class-id"/>
    </ClassFilter>
    <DependencyFilter Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </DependencyFilter>
    <DynamicFilter Clause="text"/>
    <DynamicFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </DynamicFilterBind>
    <UserFilter ExtraFilter="text">
      <OR><!-- структура: OR --></OR>
      <AND><!-- структура: AND --></AND>
    </UserFilter>
    <AdditionalFilter Clause="text"/>
    <AdditionalFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </AdditionalFilterBind>
    <HierarchyFilter
      HierarchyLevel="text" HierarchyFilter="text" HierarchyLevelIsNULL="text"/>
    <ReferencingFilter ReferencingObjectID="text">
      <ReferencingColumn><!-- структура: ReferencingColumn --></ReferencingColumn>
    </ReferencingFilter>
    <ArbitraryFilter Clause="text"/>
    <ArbitraryFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </ArbitraryFilterBind>
    <ObjectsCheckFilter>
      <Object ID="text"/>
    </ObjectsCheckFilter>
  </ViewDataCountGet>
</Request>
```

| XML                         | Тип XML                                                     | Кратность | Назначение / формат                 |
| --------------------------- | ----------------------------------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                | `string`                                                    | `0..1`    | Идентификатор сессии.               |
| `CollectionFilter`          | [`CollectionFilter`](#xml-collectionfilter)                 | `0..1`    |                                     |
| `ObjectFilter`              | [`ObjectFilter`](#xml-objectfilter)                         | `0..1`    |                                     |
| `ClassFilter`               | [`ClassFilter`](#xml-classfilter)                           | `0..1`    |                                     |
| `ClassFilter/ClassInfo`     | [`ClassInfo`](classes-and-types.md#xml-classinfo)           | `0..*`    |                                     |
| `DependencyFilter`          | [`DependencyFilter`](#xml-dependencyfilter)                 | `0..1`    |                                     |
| `DynamicFilter`             | [`DynamicFilter`](#xml-dynamicfilter)                       | `0..1`    |                                     |
| `DynamicFilterBind`         | [`DynamicFilterBind`](#xml-dynamicfilterbind)               | `0..1`    |                                     |
| `UserFilter`                | [`UserFilter`](#xml-userfilter)                             | `0..1`    |                                     |
| `AdditionalFilter`          | [`AdditionalFilter`](#xml-additionalfilter)                 | `0..1`    |                                     |
| `AdditionalFilterBind`      | [`AdditionalFilterBind`](#xml-additionalfilterbind)         | `0..1`    |                                     |
| `HierarchyFilter`           | [`HierarchyFilter`](#xml-hierarchyfilter)                   | `0..1`    |                                     |
| `ReferencingFilter`         | [`ReferencingFilter`](#xml-referencingfilter)               | `0..1`    |                                     |
| `ArbitraryFilter`           | [`ArbitraryFilter`](#xml-arbitraryfilter)                   | `0..1`    |                                     |
| `ArbitraryFilterBind`       | [`ArbitraryFilterBind`](#xml-arbitraryfilterbind)           | `0..1`    |                                     |
| `ObjectsCheckFilter`        | контейнер                                                   | `0..1`    |                                     |
| `ObjectsCheckFilter/Object` | [`Object` (объект в фильтре)](#xml-object-объект-в-фильтре) | `0..*`    |                                     |
| `@ViewShortName`            | `string`                                                    | `0..1`    | Короткое имя представления.         |
| `@UseArchiveView`           | `boolean` (формат зависит от сервера)                       | `0..1`    | Запрашивает архивное представление. |
| `@ClassID`                  | `string`                                                    | `0..1`    | Идентификатор класса.               |

**Успешный ответ**

```xml
<Response>
  <Count Value="text"/>
</Response>
```

| XML      | Тип XML  | Кратность | Назначение / формат |
| -------- | -------- | :-------: | ------------------- |
| `@Value` | `string` | `0..1`    |                     |

Структура [запроса](#xml-viewdatacountget) и [ответа](#xml-count).

### `ViewDataCountJobPing`

Проверяет готовность результата подсчёта.

**Запрос**

```xml
<Request>
  <ViewDataCountJobPing SessionID="session-id" Job="1"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@Job`       | `int`    | `1`       |                       |

**Успешный ответ**

```xml
<Response>
  <CountCancelable Value="text" Job="1" NextPingTimeout="1"/>
</Response>
```

| XML                | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                        |
| ------------------ | -------- | ---------------- | :-------: | ------------------------------------------ |
| `@Value`           | `string` | —                | `0..1`    |                                            |
| `@Job`             | `int`    | —                | `0..1`    |                                            |
| `@NextPingTimeout` | `int`    | —                | `0..1`    | Интервал до следующей проверки готовности. |

Структура [запроса](#xml-viewdatacountjobping) и [ответа](#xml-countcancelable).

### `ViewDataJobDelete`

Удаляет задание выборки.

**Запрос**

```xml
<Request>
  <ViewDataJobDelete SessionID="session-id" Job="1"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@Job`       | `int`    | `1`       |                       |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-viewdatajobdelete) и [ответа](xml-structures.md#xml-done).

### `ViewDataJobPing`

Проверяет готовность строк по номеру задания.

**Запрос**

```xml
<Request>
  <ViewDataJobPing SessionID="session-id" Job="1"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@Job`       | `int`    | `1`       |                       |

**Успешный ответ**

```xml
<Response>
  <ViewData Job="1" NextPingTimeout="1000"/>
</Response>
```

```xml
<Response>
  <ViewData>
    <Row><!-- структура: Row --></Row>
  </ViewData>
</Response>
```

Номер задания и интервал опроса либо готовые строки.

| XML                | Тип XML           | Тип в Typescript            | Кратность | Назначение / формат                        |
| ------------------ | ----------------- | --------------------------- | :-------: | ------------------------------------------ |
| `Row`              | [`Row`](#xml-row) | —                           | `0..*`    |                                            |
| `@Job`             | `int`             | —                           | `0..1`    |                                            |
| `@NextPingTimeout` | `int`             | —                           | `0..1`    | Интервал до следующей проверки готовности. |

Поля вложенных элементов: [`ViewData`](#xml-viewdata).

Структура [запроса](#xml-viewdatajobping) и [ответа](#xml-viewdata).

### `ViewDataStatisticsOnColumnGetCancelable`

Запускает отменяемый расчёт статистики по колонке.

**Запрос**

```xml
<Request>
  <ViewDataStatisticsOnColumnGetCancelable
    SessionID="session-id" ViewShortName="text" ColumnName="text" Precision="text"
    UseArchiveView="true" ClassID="class-id">
    <CollectionFilter CollectionID="text" CollectionIDIsNULL="text"/>
    <ObjectFilter ObjectID="object-id"/>
    <ClassFilter>
      <ClassInfo ClassID="class-id"/>
    </ClassFilter>
    <DependencyFilter Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </DependencyFilter>
    <DynamicFilter Clause="text"/>
    <DynamicFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </DynamicFilterBind>
    <UserFilter ExtraFilter="text">
      <OR><!-- структура: OR --></OR>
      <AND><!-- структура: AND --></AND>
    </UserFilter>
    <AdditionalFilter Clause="text"/>
    <AdditionalFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </AdditionalFilterBind>
    <HierarchyFilter
      HierarchyLevel="text" HierarchyFilter="text" HierarchyLevelIsNULL="text"/>
    <ReferencingFilter ReferencingObjectID="text">
      <ReferencingColumn><!-- структура: ReferencingColumn --></ReferencingColumn>
    </ReferencingFilter>
    <ArbitraryFilter Clause="text"/>
    <ArbitraryFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </ArbitraryFilterBind>
    <ObjectsCheckFilter>
      <Object ID="text"/>
    </ObjectsCheckFilter>
  </ViewDataStatisticsOnColumnGetCancelable>
</Request>
```

| XML                         | Тип XML                                                     | Кратность | Назначение / формат                 |
| --------------------------- | ----------------------------------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                | `string`                                                    | `0..1`    | Идентификатор сессии.               |
| `CollectionFilter`          | [`CollectionFilter`](#xml-collectionfilter)                 | `0..1`    |                                     |
| `ObjectFilter`              | [`ObjectFilter`](#xml-objectfilter)                         | `0..1`    |                                     |
| `ClassFilter`               | [`ClassFilter`](#xml-classfilter)                           | `0..1`    |                                     |
| `ClassFilter/ClassInfo`     | [`ClassInfo`](classes-and-types.md#xml-classinfo)           | `0..*`    |                                     |
| `DependencyFilter`          | [`DependencyFilter`](#xml-dependencyfilter)                 | `0..1`    |                                     |
| `DynamicFilter`             | [`DynamicFilter`](#xml-dynamicfilter)                       | `0..1`    |                                     |
| `DynamicFilterBind`         | [`DynamicFilterBind`](#xml-dynamicfilterbind)               | `0..1`    |                                     |
| `UserFilter`                | [`UserFilter`](#xml-userfilter)                             | `0..1`    |                                     |
| `AdditionalFilter`          | [`AdditionalFilter`](#xml-additionalfilter)                 | `0..1`    |                                     |
| `AdditionalFilterBind`      | [`AdditionalFilterBind`](#xml-additionalfilterbind)         | `0..1`    |                                     |
| `HierarchyFilter`           | [`HierarchyFilter`](#xml-hierarchyfilter)                   | `0..1`    |                                     |
| `ReferencingFilter`         | [`ReferencingFilter`](#xml-referencingfilter)               | `0..1`    |                                     |
| `ArbitraryFilter`           | [`ArbitraryFilter`](#xml-arbitraryfilter)                   | `0..1`    |                                     |
| `ArbitraryFilterBind`       | [`ArbitraryFilterBind`](#xml-arbitraryfilterbind)           | `0..1`    |                                     |
| `ObjectsCheckFilter`        | контейнер                                                   | `0..1`    |                                     |
| `ObjectsCheckFilter/Object` | [`Object` (объект в фильтре)](#xml-object-объект-в-фильтре) | `0..*`    |                                     |
| `@ViewShortName`            | `string`                                                    | `0..1`    | Короткое имя представления.         |
| `@ColumnName`               | `string`                                                    | `0..1`    | Имя колонки.                        |
| `@Precision`                | `string`                                                    | `0..1`    |                                     |
| `@UseArchiveView`           | `boolean` (формат зависит от сервера)                       | `0..1`    | Запрашивает архивное представление. |
| `@ClassID`                  | `string`                                                    | `0..1`    | Идентификатор класса.               |

**Успешный ответ**

```xml
<Response>
  <StatisticsOnColumnCancelable
    Average="text" Minimum="text" Maximum="text" Sum="text" Count="text" Job="1"
    NextPingTimeout="1"/>
</Response>
```

| XML                | Тип XML  | Кратность | Назначение / формат                        |
| ------------------ | -------- | :-------: | ------------------------------------------ |
| `@Average`         | `string` | `0..1`    |                                            |
| `@Minimum`         | `string` | `0..1`    |                                            |
| `@Maximum`         | `string` | `0..1`    |                                            |
| `@Sum`             | `string` | `0..1`    |                                            |
| `@Count`           | `string` | `0..1`    |                                            |
| `@Job`             | `int`    | `0..1`    |                                            |
| `@NextPingTimeout` | `int`    | `0..1`    | Интервал до следующей проверки готовности. |

Структура [запроса](#xml-viewdatastatisticsoncolumngetcancelable) и [ответа](#xml-statisticsoncolumncancelable).

### `ViewDataStatisticsOnColumnGet`

Возвращает статистику по колонке.

**Запрос**

```xml
<Request>
  <ViewDataStatisticsOnColumnGet
    SessionID="session-id" ViewShortName="text" ColumnName="text" Precision="text"
    UseArchiveView="true" ClassID="class-id">
    <CollectionFilter CollectionID="text" CollectionIDIsNULL="text"/>
    <ObjectFilter ObjectID="object-id"/>
    <ClassFilter>
      <ClassInfo ClassID="class-id"/>
    </ClassFilter>
    <DependencyFilter Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </DependencyFilter>
    <DynamicFilter Clause="text"/>
    <DynamicFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </DynamicFilterBind>
    <UserFilter ExtraFilter="text">
      <OR><!-- структура: OR --></OR>
      <AND><!-- структура: AND --></AND>
    </UserFilter>
    <AdditionalFilter Clause="text"/>
    <AdditionalFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </AdditionalFilterBind>
    <HierarchyFilter
      HierarchyLevel="text" HierarchyFilter="text" HierarchyLevelIsNULL="text"/>
    <ReferencingFilter ReferencingObjectID="text">
      <ReferencingColumn><!-- структура: ReferencingColumn --></ReferencingColumn>
    </ReferencingFilter>
    <ArbitraryFilter Clause="text"/>
    <ArbitraryFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </ArbitraryFilterBind>
    <ObjectsCheckFilter>
      <Object ID="text"/>
    </ObjectsCheckFilter>
  </ViewDataStatisticsOnColumnGet>
</Request>
```

| XML                         | Тип XML                                                     | Кратность | Назначение / формат                 |
| --------------------------- | ----------------------------------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                | `string`                                                    | `0..1`    | Идентификатор сессии.               |
| `CollectionFilter`          | [`CollectionFilter`](#xml-collectionfilter)                 | `0..1`    |                                     |
| `ObjectFilter`              | [`ObjectFilter`](#xml-objectfilter)                         | `0..1`    |                                     |
| `ClassFilter`               | [`ClassFilter`](#xml-classfilter)                           | `0..1`    |                                     |
| `ClassFilter/ClassInfo`     | [`ClassInfo`](classes-and-types.md#xml-classinfo)           | `0..*`    |                                     |
| `DependencyFilter`          | [`DependencyFilter`](#xml-dependencyfilter)                 | `0..1`    |                                     |
| `DynamicFilter`             | [`DynamicFilter`](#xml-dynamicfilter)                       | `0..1`    |                                     |
| `DynamicFilterBind`         | [`DynamicFilterBind`](#xml-dynamicfilterbind)               | `0..1`    |                                     |
| `UserFilter`                | [`UserFilter`](#xml-userfilter)                             | `0..1`    |                                     |
| `AdditionalFilter`          | [`AdditionalFilter`](#xml-additionalfilter)                 | `0..1`    |                                     |
| `AdditionalFilterBind`      | [`AdditionalFilterBind`](#xml-additionalfilterbind)         | `0..1`    |                                     |
| `HierarchyFilter`           | [`HierarchyFilter`](#xml-hierarchyfilter)                   | `0..1`    |                                     |
| `ReferencingFilter`         | [`ReferencingFilter`](#xml-referencingfilter)               | `0..1`    |                                     |
| `ArbitraryFilter`           | [`ArbitraryFilter`](#xml-arbitraryfilter)                   | `0..1`    |                                     |
| `ArbitraryFilterBind`       | [`ArbitraryFilterBind`](#xml-arbitraryfilterbind)           | `0..1`    |                                     |
| `ObjectsCheckFilter`        | контейнер                                                   | `0..1`    |                                     |
| `ObjectsCheckFilter/Object` | [`Object` (объект в фильтре)](#xml-object-объект-в-фильтре) | `0..*`    |                                     |
| `@ViewShortName`            | `string`                                                    | `0..1`    | Короткое имя представления.         |
| `@ColumnName`               | `string`                                                    | `0..1`    | Имя колонки.                        |
| `@Precision`                | `string`                                                    | `0..1`    |                                     |
| `@UseArchiveView`           | `boolean` (формат зависит от сервера)                       | `0..1`    | Запрашивает архивное представление. |
| `@ClassID`                  | `string`                                                    | `0..1`    | Идентификатор класса.               |

**Успешный ответ**

```xml
<Response>
  <StatisticsOnColumn
    Average="text" Minimum="text" Maximum="text" Sum="text" Count="text"/>
</Response>
```

| XML        | Тип XML  | Кратность | Назначение / формат |
| ---------- | -------- | :-------: | ------------------- |
| `@Average` | `string` | `0..1`    |                     |
| `@Minimum` | `string` | `0..1`    |                     |
| `@Maximum` | `string` | `0..1`    |                     |
| `@Sum`     | `string` | `0..1`    |                     |
| `@Count`   | `string` | `0..1`    |                     |

Структура [запроса](#xml-viewdatastatisticsoncolumnget) и [ответа](#xml-statisticsoncolumn).

### `ViewDataStatisticsOnColumnJobPing`

Проверяет готовность статистики по колонке.

**Запрос**

```xml
<Request>
  <ViewDataStatisticsOnColumnJobPing SessionID="session-id" Job="1"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@Job`       | `int`    | `1`       |                       |

**Успешный ответ**

```xml
<Response>
  <StatisticsOnColumnCancelable
    Average="text" Minimum="text" Maximum="text" Sum="text" Count="text" Job="1"
    NextPingTimeout="1"/>
</Response>
```

| XML                | Тип XML  | Кратность | Назначение / формат                        |
| ------------------ | -------- | :-------: | ------------------------------------------ |
| `@Average`         | `string` | `0..1`    |                                            |
| `@Minimum`         | `string` | `0..1`    |                                            |
| `@Maximum`         | `string` | `0..1`    |                                            |
| `@Sum`             | `string` | `0..1`    |                                            |
| `@Count`           | `string` | `0..1`    |                                            |
| `@Job`             | `int`    | `0..1`    |                                            |
| `@NextPingTimeout` | `int`    | `0..1`    | Интервал до следующей проверки готовности. |

Структура [запроса](#xml-viewdatastatisticsoncolumnjobping) и [ответа](#xml-statisticsoncolumncancelable).

### `ViewDataSumColumnsGetCancelable`

Запускает отменяемый расчёт сумм по колонкам.

**Запрос**

```xml
<Request>
  <ViewDataSumColumnsGetCancelable
    SessionID="session-id" ViewShortName="text" GroupBy="text" UseArchiveView="true"
    ClassID="class-id" AllowTimestampMilliseconds="true">
    <Filter SessionID="session-id">
      <CollectionFilter><!-- структура: CollectionFilter --></CollectionFilter>
      <ObjectFilter><!-- структура: ObjectFilter --></ObjectFilter>
      <ClassFilter>
        <ClassInfo><!-- структура: ClassInfo --></ClassInfo>
      </ClassFilter>
      <DependencyFilter><!-- структура: DependencyFilter --></DependencyFilter>
      <DynamicFilter><!-- структура: DynamicFilter --></DynamicFilter>
      <DynamicFilterBind><!-- структура: DynamicFilterBind --></DynamicFilterBind>
      <UserFilter><!-- структура: UserFilter --></UserFilter>
      <AdditionalFilter><!-- структура: AdditionalFilter --></AdditionalFilter>
      <AdditionalFilterBind><!-- структура: AdditionalFilterBind --></AdditionalFilterBind>
      <HierarchyFilter><!-- структура: HierarchyFilter --></HierarchyFilter>
      <ReferencingFilter><!-- структура: ReferencingFilter --></ReferencingFilter>
      <ArbitraryFilter><!-- структура: ArbitraryFilter --></ArbitraryFilter>
      <ArbitraryFilterBind><!-- структура: ArbitraryFilterBind --></ArbitraryFilterBind>
      <ObjectsCheckFilter>
        <Object><!-- структура: Object (объект в фильтре) --></Object>
      </ObjectsCheckFilter>
    </Filter>
    <SumColumns>
      <SumColumn NameInView="text" NameInSelect="text" Precision="text"/>
    </SumColumns>
    <GroupColumns>
      <GroupColumn NameInView="text" NameInSelect="text"/>
    </GroupColumns>
  </ViewDataSumColumnsGetCancelable>
</Request>
```

| XML                           | Тип XML                                                                           | Кратность | Назначение / формат                 |
| ----------------------------- | --------------------------------------------------------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                  | `string`                                                                          | `0..1`    | Идентификатор сессии.               |
| `@ViewShortName`              | `string`                                                                          | `0..1`    | Короткое имя представления.         |
| `@GroupBy`                    | `string`                                                                          | `0..1`    |                                     |
| `Filter`                      | [`Filter` (фильтр данных представления)](#xml-filter-фильтр-данных-представления) | `0..1`    |                                     |
| `SumColumns`                  | контейнер                                                                         | `0..1`    |                                     |
| `SumColumns/SumColumn`        | [`SumColumn`](#xml-sumcolumn)                                                     | `0..*`    |                                     |
| `GroupColumns`                | контейнер                                                                         | `0..1`    |                                     |
| `GroupColumns/GroupColumn`    | [`GroupColumn`](#xml-groupcolumn)                                                 | `0..*`    |                                     |
| `@UseArchiveView`             | `boolean` (формат зависит от сервера)                                             | `0..1`    | Запрашивает архивное представление. |
| `@ClassID`                    | `string`                                                                          | `0..1`    | Идентификатор класса.               |
| `@AllowTimestampMilliseconds` | `boolean` (формат зависит от сервера)                                             | `0..1`    |                                     |

**Успешный ответ**

```xml
<Response>
  <ViewData Job="1" NextPingTimeout="1000"/>
</Response>
```

```xml
<Response>
  <ViewData>
    <Row><!-- структура: Row --></Row>
  </ViewData>
</Response>
```

Номер задания и интервал опроса либо готовые строки.

| XML                | Тип XML           | Тип в Typescript            | Кратность | Назначение / формат                        |
| ------------------ | ----------------- | --------------------------- | :-------: | ------------------------------------------ |
| `Row`              | [`Row`](#xml-row) | —                           | `0..*`    |                                            |
| `@Job`             | `int`             | —                           | `0..1`    |                                            |
| `@NextPingTimeout` | `int`             | —                           | `0..1`    | Интервал до следующей проверки готовности. |

Поля вложенных элементов: [`ViewData`](#xml-viewdata).

Структура [запроса](#xml-viewdatasumcolumnsgetcancelable) и [ответа](#xml-viewdata).

### `ViewDataSumColumnsGet`

Возвращает суммы по колонкам.

**Запрос**

```xml
<Request>
  <ViewDataSumColumnsGet
    SessionID="session-id" ViewShortName="text" GroupBy="text" UseArchiveView="true"
    ClassID="class-id" AllowTimestampMilliseconds="true">
    <Filter SessionID="session-id">
      <CollectionFilter><!-- структура: CollectionFilter --></CollectionFilter>
      <ObjectFilter><!-- структура: ObjectFilter --></ObjectFilter>
      <ClassFilter>
        <ClassInfo><!-- структура: ClassInfo --></ClassInfo>
      </ClassFilter>
      <DependencyFilter><!-- структура: DependencyFilter --></DependencyFilter>
      <DynamicFilter><!-- структура: DynamicFilter --></DynamicFilter>
      <DynamicFilterBind><!-- структура: DynamicFilterBind --></DynamicFilterBind>
      <UserFilter><!-- структура: UserFilter --></UserFilter>
      <AdditionalFilter><!-- структура: AdditionalFilter --></AdditionalFilter>
      <AdditionalFilterBind><!-- структура: AdditionalFilterBind --></AdditionalFilterBind>
      <HierarchyFilter><!-- структура: HierarchyFilter --></HierarchyFilter>
      <ReferencingFilter><!-- структура: ReferencingFilter --></ReferencingFilter>
      <ArbitraryFilter><!-- структура: ArbitraryFilter --></ArbitraryFilter>
      <ArbitraryFilterBind><!-- структура: ArbitraryFilterBind --></ArbitraryFilterBind>
      <ObjectsCheckFilter>
        <Object><!-- структура: Object (объект в фильтре) --></Object>
      </ObjectsCheckFilter>
    </Filter>
    <SumColumns>
      <SumColumn NameInView="text" NameInSelect="text" Precision="text"/>
    </SumColumns>
    <GroupColumns>
      <GroupColumn NameInView="text" NameInSelect="text"/>
    </GroupColumns>
  </ViewDataSumColumnsGet>
</Request>
```

| XML                           | Тип XML                                                                           | Кратность | Назначение / формат                 |
| ----------------------------- | --------------------------------------------------------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                  | `string`                                                                          | `0..1`    | Идентификатор сессии.               |
| `@ViewShortName`              | `string`                                                                          | `0..1`    | Короткое имя представления.         |
| `@GroupBy`                    | `string`                                                                          | `0..1`    |                                     |
| `Filter`                      | [`Filter` (фильтр данных представления)](#xml-filter-фильтр-данных-представления) | `0..1`    |                                     |
| `SumColumns`                  | контейнер                                                                         | `0..1`    |                                     |
| `SumColumns/SumColumn`        | [`SumColumn`](#xml-sumcolumn)                                                     | `0..*`    |                                     |
| `GroupColumns`                | контейнер                                                                         | `0..1`    |                                     |
| `GroupColumns/GroupColumn`    | [`GroupColumn`](#xml-groupcolumn)                                                 | `0..*`    |                                     |
| `@UseArchiveView`             | `boolean` (формат зависит от сервера)                                             | `0..1`    | Запрашивает архивное представление. |
| `@ClassID`                    | `string`                                                                          | `0..1`    | Идентификатор класса.               |
| `@AllowTimestampMilliseconds` | `boolean` (формат зависит от сервера)                                             | `0..1`    |                                     |

**Успешный ответ**

```xml
<Response>
  <Rows>
    <Row>
      <RowItem><!-- структура: RowItem --></RowItem>
    </Row>
  </Rows>
</Response>
```

Строки представления.

| XML   | Тип XML           | Кратность | Назначение / формат |
| ----- | ----------------- | :-------: | ------------------- |
| `Row` | [`Row`](#xml-row) | `0..*`    |                     |

Поля вложенных элементов: [`Rows`](#xml-rows).

Структура [запроса](#xml-viewdatasumcolumnsget) и [ответа](#xml-rows).

### `ViewPrintPatternAdd`

Добавляет шаблон печати представления.

**Запрос**

```xml
<Request>
  <ViewPrintPatternAdd
    SessionID="session-id" ViewID="view-id" PatternName="text" DoCommit="true"/>
</Request>
```

| XML            | Тип XML                               | Кратность | Назначение / формат          |
| -------------- | ------------------------------------- | :-------: | ---------------------------- |
| `@SessionID`   | `string`                              | `0..1`    | Идентификатор сессии.        |
| `@ViewID`      | `string`                              | `0..1`    | Идентификатор представления. |
| `@PatternName` | `string`                              | `0..1`    |                              |
| `@DoCommit`    | `boolean` (формат зависит от сервера) | `0..1`    |                              |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-viewprintpatternadd) и [ответа](xml-structures.md#xml-done).

### `ViewPrintPatternColumnsGet`

Возвращает колонки шаблона печати.

**Запрос**

```xml
<Request>
  <ViewPrintPatternColumnsGet
    SessionID="session-id" ViewID="view-id" PatternName="text"/>
</Request>
```

| XML            | Тип XML  | Кратность | Назначение / формат          |
| -------------- | -------- | :-------: | ---------------------------- |
| `@SessionID`   | `string` | `0..1`    | Идентификатор сессии.        |
| `@ViewID`      | `string` | `0..1`    | Идентификатор представления. |
| `@PatternName` | `string` | `0..1`    |                              |

**Успешный ответ**

```xml
<Response>
  <PrintPatternColumns>
    <PrintPatternColumn
      Alias="text" Position="text" Width="text" Operations="text" Quote="text"
      Align="text"/>
  </PrintPatternColumns>
</Response>
```

| XML                  | Тип XML                                         | Кратность | Назначение / формат |
| -------------------- | ----------------------------------------------- | :-------: | ------------------- |
| `PrintPatternColumn` | [`PrintPatternColumn`](#xml-printpatterncolumn) | `0..*`    |                     |

Поля вложенных элементов: [`PrintPatternColumns`](#xml-printpatterncolumns).

Структура [запроса](#xml-viewprintpatterncolumnsget) и [ответа](#xml-printpatterncolumns).

### `ViewPrintPatternDelete`

Удаляет шаблон печати представления.

**Запрос**

```xml
<Request>
  <ViewPrintPatternDelete
    SessionID="session-id" ViewID="view-id" PatternName="text" DoCommit="true"/>
</Request>
```

| XML            | Тип XML                               | Кратность | Назначение / формат          |
| -------------- | ------------------------------------- | :-------: | ---------------------------- |
| `@SessionID`   | `string`                              | `0..1`    | Идентификатор сессии.        |
| `@ViewID`      | `string`                              | `0..1`    | Идентификатор представления. |
| `@PatternName` | `string`                              | `0..1`    |                              |
| `@DoCommit`    | `boolean` (формат зависит от сервера) | `0..1`    |                              |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-viewprintpatterndelete) и [ответа](xml-structures.md#xml-done).

### `ViewPrintPatternUpdate`

Обновляет шаблон печати представления.

**Запрос**

```xml
<Request>
  <ViewPrintPatternUpdate
    SessionID="session-id" ViewID="view-id" PatternName="text" Header="text"
    FontName="text" OutFile="text" Keys="text" Delimiter="text" Quote="text"
    Page="text" DoCommit="true">
    <PrintPatternColumn
      Alias="text" Position="text" Width="text" Operations="text" Quote="text"
      Align="text"/>
  </ViewPrintPatternUpdate>
</Request>
```

| XML                  | Тип XML                                         | Кратность | Назначение / формат          |
| -------------------- | ----------------------------------------------- | :-------: | ---------------------------- |
| `@SessionID`         | `string`                                        | `0..1`    | Идентификатор сессии.        |
| `@ViewID`            | `string`                                        | `0..1`    | Идентификатор представления. |
| `@PatternName`       | `string`                                        | `0..1`    |                              |
| `@Header`            | `string`                                        | `0..1`    |                              |
| `@FontName`          | `string`                                        | `0..1`    |                              |
| `@OutFile`           | `string`                                        | `0..1`    |                              |
| `@Keys`              | `string`                                        | `0..1`    |                              |
| `@Delimiter`         | `string`                                        | `0..1`    |                              |
| `@Quote`             | `string`                                        | `0..1`    |                              |
| `@Page`              | `string`                                        | `0..1`    |                              |
| `@DoCommit`          | `boolean` (формат зависит от сервера)           | `0..1`    |                              |
| `PrintPatternColumn` | [`PrintPatternColumn`](#xml-printpatterncolumn) | `0..*`    |                              |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-viewprintpatternupdate) и [ответа](xml-structures.md#xml-done).

### `ViewPrintPatternsGet`

Возвращает шаблоны печати представления.

**Запрос**

```xml
<Request>
  <ViewPrintPatternsGet SessionID="session-id" ViewID="view-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат          |
| ------------ | -------- | :-------: | ---------------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии.        |
| `@ViewID`    | `string` | `0..1`    | Идентификатор представления. |

**Успешный ответ**

```xml
<Response>
  <PrintPatterns>
    <PrintPattern
      ViewID="view-id" Name="text" Header="text" FontName="text" Format="text"
      OutFile="text" Keys="text" Delimiter="text" Quote="text" Page="text"/>
  </PrintPatterns>
</Response>
```

| XML            | Тип XML                             | Кратность | Назначение / формат |
| -------------- | ----------------------------------- | :-------: | ------------------- |
| `PrintPattern` | [`PrintPattern`](#xml-printpattern) | `0..*`    |                     |

Поля вложенных элементов: [`PrintPatterns`](#xml-printpatterns).

Структура [запроса](#xml-viewprintpatternsget) и [ответа](#xml-printpatterns).

### `ViewPrintingLog`

Записывает событие печати представления.

**Запрос**

```xml
<Request>
  <ViewPrintingLog
    SessionID="session-id" ViewShortName="text" Hint="text" RowsLimit="text"
    OrderBy="text" ClassID="class-id" UseArchiveView="true"
    AllowTimestampMilliseconds="true" ExportType="text" ExportPath="text">
    <CollectionFilter CollectionID="text" CollectionIDIsNULL="text"/>
    <ObjectFilter ObjectID="object-id"/>
    <ClassFilter>
      <ClassInfo ClassID="class-id"/>
    </ClassFilter>
    <DependencyFilter Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </DependencyFilter>
    <DynamicFilter Clause="text"/>
    <DynamicFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </DynamicFilterBind>
    <UserFilter ExtraFilter="text">
      <OR><!-- структура: OR --></OR>
      <AND><!-- структура: AND --></AND>
    </UserFilter>
    <AdditionalFilter Clause="text"/>
    <AdditionalFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </AdditionalFilterBind>
    <HierarchyFilter
      HierarchyLevel="text" HierarchyFilter="text" HierarchyLevelIsNULL="text"/>
    <ReferencingFilter ReferencingObjectID="text">
      <ReferencingColumn><!-- структура: ReferencingColumn --></ReferencingColumn>
    </ReferencingFilter>
    <ArbitraryFilter Clause="text"/>
    <ArbitraryFilterBind Clause="text" Quals="text">
      <Parameter><!-- структура: Parameter --></Parameter>
    </ArbitraryFilterBind>
    <ObjectsCheckFilter>
      <Object ID="text"/>
    </ObjectsCheckFilter>
  </ViewPrintingLog>
</Request>
```

| XML                           | Тип XML                                                     | Кратность | Назначение / формат                 |
| ----------------------------- | ----------------------------------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                  | `string`                                                    | `0..1`    | Идентификатор сессии.               |
| `CollectionFilter`            | [`CollectionFilter`](#xml-collectionfilter)                 | `0..1`    |                                     |
| `ObjectFilter`                | [`ObjectFilter`](#xml-objectfilter)                         | `0..1`    |                                     |
| `ClassFilter`                 | [`ClassFilter`](#xml-classfilter)                           | `0..1`    |                                     |
| `ClassFilter/ClassInfo`       | [`ClassInfo`](classes-and-types.md#xml-classinfo)           | `0..*`    |                                     |
| `DependencyFilter`            | [`DependencyFilter`](#xml-dependencyfilter)                 | `0..1`    |                                     |
| `DynamicFilter`               | [`DynamicFilter`](#xml-dynamicfilter)                       | `0..1`    |                                     |
| `DynamicFilterBind`           | [`DynamicFilterBind`](#xml-dynamicfilterbind)               | `0..1`    |                                     |
| `UserFilter`                  | [`UserFilter`](#xml-userfilter)                             | `0..1`    |                                     |
| `AdditionalFilter`            | [`AdditionalFilter`](#xml-additionalfilter)                 | `0..1`    |                                     |
| `AdditionalFilterBind`        | [`AdditionalFilterBind`](#xml-additionalfilterbind)         | `0..1`    |                                     |
| `HierarchyFilter`             | [`HierarchyFilter`](#xml-hierarchyfilter)                   | `0..1`    |                                     |
| `ReferencingFilter`           | [`ReferencingFilter`](#xml-referencingfilter)               | `0..1`    |                                     |
| `ArbitraryFilter`             | [`ArbitraryFilter`](#xml-arbitraryfilter)                   | `0..1`    |                                     |
| `ArbitraryFilterBind`         | [`ArbitraryFilterBind`](#xml-arbitraryfilterbind)           | `0..1`    |                                     |
| `ObjectsCheckFilter`          | контейнер                                                   | `0..1`    |                                     |
| `ObjectsCheckFilter/Object`   | [`Object` (объект в фильтре)](#xml-object-объект-в-фильтре) | `0..*`    |                                     |
| `@ViewShortName`              | `string`                                                    | `0..1`    | Короткое имя представления.         |
| `@Hint`                       | `string`                                                    | `0..1`    |                                     |
| `@RowsLimit`                  | `string`                                                    | `0..1`    |                                     |
| `@OrderBy`                    | `string`                                                    | `0..1`    |                                     |
| `@ClassID`                    | `string`                                                    | `0..1`    | Идентификатор класса.               |
| `@UseArchiveView`             | `boolean` (формат зависит от сервера)                       | `0..1`    | Запрашивает архивное представление. |
| `@AllowTimestampMilliseconds` | `boolean` (формат зависит от сервера)                       | `0..1`    |                                     |
| `@ExportType`                 | `string`                                                    | `0..1`    |                                     |
| `@ExportPath`                 | `string`                                                    | `0..1`    |                                     |

**Успешный ответ**

```xml
<Response>
  <Done/>
</Response>
```

Подтверждение выполнения.

Структура [запроса](#xml-viewprintinglog) и [ответа](xml-structures.md#xml-done).

### `ViewShortInfoGet`

Возвращает краткие сведения о представлении.

**Запрос**

```xml
<Request>
  <ViewShortInfoGet SessionID="session-id" ViewID="view-id"/>
</Request>
```

| XML          | Тип XML  | Кратность | Назначение / формат          |
| ------------ | -------- | :-------: | ---------------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии.        |
| `@ViewID`    | `string` | `0..1`    | Идентификатор представления. |

**Успешный ответ**

```xml
<Response>
  <ViewShortInfo Name="text" ShortName="text"/>
</Response>
```

| XML          | Тип XML  | Кратность | Назначение / формат                                |
| ------------ | -------- | :-------: | -------------------------------------------------- |
| `@Name`      | `string` | `1`       | Если значение не задано, передаётся пустая строка. |
| `@ShortName` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |

Структура [запроса](#xml-viewshortinfoget) и [ответа](#xml-viewshortinfo).

## XML-структуры

<a name="xml-method-идентификатор-метода"></a>

### `Method` (идентификатор метода)

```xml
<Method ID="text"/>
```

Отдельного типа в библиотеке нет.

| XML   | Тип XML  | Кратность | Назначение / формат                                |
| ----- | -------- | :-------: | -------------------------------------------------- |
| `@ID` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |

<a name="xml-classviewsget"></a>

### `ClassViewsGet`

```xml
<ClassViewsGet SessionID="session-id" ClassID="class-id"/>
```

Возвращает представления класса.

[`xml.ClassViewsGet`](../../src/xml/requests.ts). Запрос представлений ТБП.

```ts
export interface ClassViewsGet {
  "@SessionID": string;
  "@ClassID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат   |
| ------------ | -------- | ---------------- | :-------: | --------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии. |
| `@ClassID`   | `string` | `string`         | `0..1`    | Короткое имя класса.  |

<a name="xml-views-представления-класса"></a>

### `Views` (представления класса)

```xml
<Views>
  <View><!-- структура: View --></View>
</Views>
```

[`xml.Views`](../../src/xml/responses.ts). Список представлений.

```ts
export interface Views {
  View?: View | View[];
}
```

| XML    | Тип XML             | Тип в Typescript              | Кратность | Назначение / формат |
| ------ | ------------------- | ----------------------------- | :-------: | ------------------- |
| `View` | [`View`](#xml-view) | `models.View[]`               | `0..*`    | Массив представлений (может быть пустым). |

<a name="xml-classviewswithreferencesget"></a>

### `ClassViewsWithReferencesGet`

```xml
<ClassViewsWithReferencesGet
  SessionID="session-id" ClassID="class-id" Qual="text" TargetClassID="text"/>
```

Возвращает представления класса с описанием ссылок.

Отдельного типа в библиотеке нет.

| XML              | Тип XML  | Кратность | Назначение / формат            |
| ---------------- | -------- | :-------: | ------------------------------ |
| `@SessionID`     | `string` | `0..1`    | Идентификатор сессии.          |
| `@ClassID`       | `string` | `0..1`    | Идентификатор класса.          |
| `@Qual`          | `string` | `0..1`    |                                |
| `@TargetClassID` | `string` | `0..1`    | Идентификатор целевого класса. |

<a name="xml-views-представления-со-ссылками"></a>

### `Views` (представления со ссылками)

```xml
<Views>
  <ViewInfo><!-- структура: ViewInfo --></ViewInfo>
</Views>
```

В `xml.ResponseBody` вариант `Views` соответствует списку из `ClassViewsGet`.
Для ответа `ClassViewsWithReferencesGet` отдельного типа нет.

| XML        | Тип XML                     | Кратность | Назначение / формат |
| ---------- | --------------------------- | :-------: | ------------------- |
| `ViewInfo` | [`ViewInfo`](#xml-viewinfo) | `0..*`    |                     |

<a name="xml-column"></a>

### `Column`

```xml
<Column
  Name="text" Width="text" Align="text" Position="text" Qual="text" Alias="text"
  Base="text" IsEditable="text" IsSizeable="text" IsCellStyle="text"
  DataPrecision="text" SourceDataPrecision="text" IsFilterRequired="text"
  ToolTip="text" IsInvisible="text" ReferenceID="text" TargetClassID="text"
  ReferenceType="text" ReferenceViewID="text" ReferenceClassID="text"
  ReferenceCondition="text" OrderByPosition="text" OrderByType="text" Hint="text"
  Logging="text" AbilityPerformOperation="true"/>
```

[`xml.Column`](../../src/xml/responses.ts). Описание колонки представления.

```ts
export interface Column {
  "@Name": string;
  "@Width": string;
  "@Align": Align;
  "@Position": string;
  "@Qual": string;
  "@Alias": string;
  "@Base": ColumnBase;
  "@IsSizeable": string;
  "@IsInvisible": Invisible;
  "@AbilityPerformOperation": string;
  "@IsCellStyle"?: string;
  "@IsEditable"?: string;
  "@ReferenceID"?: string;
  "@TargetClassID"?: string;
  "@ReferenceType"?: string;
  "@Logging"?: Logging;
}
```

| XML                        | Тип XML   | Тип в Typescript              | Кратность | Назначение / формат                                |
| -------------------------- | --------- | ----------------------------- | :-------: | -------------------------------------------------- |
| `@Name`                    | `string`  | `string`                      | `1`       | Если значение не задано, передаётся пустая строка. |
| `@Width`                   | `string`  | `string`                      | `1`       | Если значение не задано, передаётся пустая строка. |
| `@Align`                   | `string`  | `models.Align`                | `0..1`    | Выравнивание.                                      |
| `@Position`                | `string`  | `string`                      | `1`       | Если значение не задано, передаётся пустая строка. |
| `@Qual`                    | `string`  | `string`                      | `0..1`    | Квалификатор.                                      |
| `@Alias`                   | `string`  | `string`                      | `0..1`    | Псевдоним.                                         |
| `@Base`                    | `string`  | `models.ColumnBase`           | `1`       | Если значение не задано, передаётся пустая строка. |
| `@IsEditable`              | `string`  | `boolean \| undefined`        | `0..1`    | Редактируемость.                                   |
| `@IsSizeable`              | `string`  | `boolean`                     | `0..1`    | Изменяемый размер.                                 |
| `@IsCellStyle`             | `string`  | `boolean \| undefined`        | `0..1`    | Стиль ячейки.                                      |
| `@DataPrecision`           | `string`  | —                             | `0..1`    |                                                    |
| `@SourceDataPrecision`     | `string`  | —                             | `0..1`    |                                                    |
| `@IsFilterRequired`        | `string`  | —                             | `0..1`    |                                                    |
| `@ToolTip`                 | `string`  | —                             | `0..1`    |                                                    |
| `@IsInvisible`             | `string`  | `models.Invisible`            | `0..1`    | Видимость.                                         |
| `@ReferenceID`             | `string`  | `string \| undefined`         | `0..1`    | Идентификатор ссылки.                              |
| `@TargetClassID`           | `string`  | `string \| undefined`         | `0..1`    | Идентификатор целевого класса.                     |
| `@ReferenceType`           | `string`  | `string \| undefined`         | `0..1`    | Тип ссылки.                                        |
| `@ReferenceViewID`         | `string`  | —                             | `0..1`    |                                                    |
| `@ReferenceClassID`        | `string`  | —                             | `0..1`    |                                                    |
| `@ReferenceCondition`      | `string`  | —                             | `0..1`    |                                                    |
| `@OrderByPosition`         | `string`  | —                             | `0..1`    |                                                    |
| `@OrderByType`             | `string`  | —                             | `0..1`    |                                                    |
| `@Hint`                    | `string`  | —                             | `0..1`    |                                                    |
| `@Logging`                 | `string`  | `models.Logging \| undefined` | `0..1`    | Логирование.                                       |
| `@AbilityPerformOperation` | `boolean` | `boolean`                     | `1`       | Возможность выполнения операции.                   |

<a name="xml-combodata"></a>

### `ComboData`

```xml
<ComboData Index="text">
  <ComboItemData><!-- структура: ComboItemData --></ComboItemData>
</ComboData>
```

Отдельного типа в библиотеке нет.

| XML             | Тип XML                               | Кратность | Назначение / формат |
| --------------- | ------------------------------------- | :-------: | ------------------- |
| `@Index`        | `string`                              | `0..1`    |                     |
| `ComboItemData` | [`ComboItemData`](#xml-comboitemdata) | `0..*`    |                     |

<a name="xml-comboitemdata"></a>

### `ComboItemData`

```xml
<ComboItemData ID="text" Value="text"/>
```

Отдельного типа в библиотеке нет.

| XML      | Тип XML  | Кратность | Назначение / формат |
| -------- | -------- | :-------: | ------------------- |
| `@ID`    | `string` | `0..1`    |                     |
| `@Value` | `string` | `0..1`    |                     |

<a name="xml-comboparameters"></a>

### `ComboParameters`

```xml
<ComboParameters
  ViewShortName="text" ColumnName="text" Index="text" Hint="text" OrderBy="text">
  <ComboFilter><!-- структура: ComboFilter --></ComboFilter>
  <DynamicFilter><!-- структура: DynamicFilter --></DynamicFilter>
  <DynamicFilterBind><!-- структура: DynamicFilterBind --></DynamicFilterBind>
</ComboParameters>
```

Отдельного типа в библиотеке нет.

| XML                 | Тип XML                                       | Кратность | Назначение / формат         |
| ------------------- | --------------------------------------------- | :-------: | --------------------------- |
| `@ViewShortName`    | `string`                                      | `0..1`    | Короткое имя представления. |
| `@ColumnName`       | `string`                                      | `0..1`    | Имя колонки.                |
| `@Index`            | `string`                                      | `0..1`    |                             |
| `@Hint`             | `string`                                      | `0..1`    |                             |
| `@OrderBy`          | `string`                                      | `0..1`    |                             |
| `ComboFilter`       | [`ComboFilter`](#xml-combofilter)             | `0..1`    |                             |
| `DynamicFilter`     | [`DynamicFilter`](#xml-dynamicfilter)         | `0..1`    |                             |
| `DynamicFilterBind` | [`DynamicFilterBind`](#xml-dynamicfilterbind) | `0..1`    |                             |

<a name="xml-combosdataget"></a>

### `CombosDataGet`

```xml
<CombosDataGet SessionID="session-id">
  <ComboParameters><!-- структура: ComboParameters --></ComboParameters>
</CombosDataGet>
```

Отдельного типа в библиотеке нет.

| XML               | Тип XML                                   | Кратность | Назначение / формат   |
| ----------------- | ----------------------------------------- | :-------: | --------------------- |
| `@SessionID`      | `string`                                  | `0..1`    | Идентификатор сессии. |
| `ComboParameters` | [`ComboParameters`](#xml-comboparameters) | `0..*`    |                       |

<a name="xml-combosdata"></a>

### `CombosData`

```xml
<CombosData>
  <ComboData><!-- структура: ComboData --></ComboData>
</CombosData>
```

Отдельного типа в библиотеке нет.

| XML         | Тип XML                       | Кратность | Назначение / формат |
| ----------- | ----------------------------- | :-------: | ------------------- |
| `ComboData` | [`ComboData`](#xml-combodata) | `0..*`    |                     |

<a name="xml-groupcolumn"></a>

### `GroupColumn`

```xml
<GroupColumn NameInView="text" NameInSelect="text"/>
```

Отдельного типа в библиотеке нет.

| XML             | Тип XML  | Кратность | Назначение / формат |
| --------------- | -------- | :-------: | ------------------- |
| `@NameInView`   | `string` | `0..1`    |                     |
| `@NameInSelect` | `string` | `0..1`    |                     |

<a name="xml-printpattern"></a>

### `PrintPattern`

```xml
<PrintPattern
  ViewID="view-id" Name="text" Header="text" FontName="text" Format="text"
  OutFile="text" Keys="text" Delimiter="text" Quote="text" Page="text"/>
```

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат                                                             |
| ------------ | -------- | :-------: | ------------------------------------------------------------------------------- |
| `@ViewID`    | `string` | `1`       | Идентификатор представления. Если значение не задано, передаётся пустая строка. |
| `@Name`      | `string` | `1`       | Если значение не задано, передаётся пустая строка.                              |
| `@Header`    | `string` | `0..1`    |                                                                                 |
| `@FontName`  | `string` | `0..1`    |                                                                                 |
| `@Format`    | `string` | `0..1`    |                                                                                 |
| `@OutFile`   | `string` | `0..1`    |                                                                                 |
| `@Keys`      | `string` | `0..1`    |                                                                                 |
| `@Delimiter` | `string` | `0..1`    |                                                                                 |
| `@Quote`     | `string` | `0..1`    |                                                                                 |
| `@Page`      | `string` | `0..1`    |                                                                                 |

<a name="xml-printpatterncolumn"></a>

### `PrintPatternColumn`

```xml
<PrintPatternColumn
  Alias="text" Position="text" Width="text" Operations="text" Quote="text"
  Align="text"/>
```

Отдельного типа в библиотеке нет.

| XML           | Тип XML  | Кратность | Назначение / формат                                |
| ------------- | -------- | :-------: | -------------------------------------------------- |
| `@Alias`      | `string` | `1`       | Если значение не задано, передаётся пустая строка. |
| `@Position`   | `string` | `1`       | Если значение не задано, передаётся пустая строка. |
| `@Width`      | `string` | `1`       | Если значение не задано, передаётся пустая строка. |
| `@Operations` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |
| `@Quote`      | `string` | `1`       | Если значение не задано, передаётся пустая строка. |
| `@Align`      | `string` | `1`       | Если значение не задано, передаётся пустая строка. |

<a name="xml-sumcolumn"></a>

### `SumColumn`

```xml
<SumColumn NameInView="text" NameInSelect="text" Precision="text"/>
```

Отдельного типа в библиотеке нет.

| XML             | Тип XML  | Кратность | Назначение / формат |
| --------------- | -------- | :-------: | ------------------- |
| `@NameInView`   | `string` | `0..1`    |                     |
| `@NameInSelect` | `string` | `0..1`    |                     |
| `@Precision`    | `string` | `0..1`    |                     |

<a name="xml-view"></a>

### `View`

```xml
<View
  ID="text" Name="text" ShortName="text" IsDefault="text" CellStyleScript="text"
  Properties="text" ContainHierarchy="text" Distance="1" FilterMethodShortName="text"
  FilterMethodProperties="text" ExtensionID="text" SourceID="text" ObjectRights="text"
  OrderBy="text" Hints="text" ToPrinter="text" ToFile="text"/>
```

[`xml.View`](../../src/xml/responses.ts). Описание представления.

```ts
export interface View {
  "@ID": string;
  "@Name": string;
  "@ShortName": string;
  "@IsDefault": string;
  "@Properties": string;
  "@Distance": string;
  "@ObjectRights": string;
  "@ToPrinter": string;
  "@ToFile": string;
  "@OrderBy"?: string;
  "@Hints"?: string;
  "@CellStyleScript"?: string;
  "@SourceID"?: string;
  "@ExtensionID"?: string;
  "@FilterMethodShortName"?: string;
  "@FilterMethodProperties"?: string;
}
```

| XML                       | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат                                |
| ------------------------- | -------- | --------------------- | :-------: | -------------------------------------------------- |
| `@ID`                     | `string` | `string`              | `1`       | Если значение не задано, передаётся пустая строка. |
| `@Name`                   | `string` | `string`              | `1`       | Если значение не задано, передаётся пустая строка. |
| `@ShortName`              | `string` | `string`              | `1`       | Если значение не задано, передаётся пустая строка. |
| `@IsDefault`              | `string` | `boolean`             | `0..1`    | Признак представления по умолчанию (`0` или `1`).  |
| `@CellStyleScript`        | `string` | `string \| undefined` | `0..1`    | Скрипт стиля ячеек.                                |
| `@Properties`             | `string` | `string`              | `0..1`    | Свойства.                                          |
| `@ContainHierarchy`       | `string` | —                     | `0..1`    |                                                    |
| `@Distance`               | `int`    | `string`              | `1`       | Расстояние.                                        |
| `@FilterMethodShortName`  | `string` | `string \| undefined` | `0..1`    | Короткое имя метода фильтра.                       |
| `@FilterMethodProperties` | `string` | `string \| undefined` | `0..1`    | Свойства метода фильтра.                           |
| `@ExtensionID`            | `string` | `string \| undefined` | `0..1`    | Идентификатор расширения.                          |
| `@SourceID`               | `string` | `string \| undefined` | `0..1`    | Идентификатор источника.                           |
| `@ObjectRights`           | `string` | `string`              | `0..1`    | Права объекта.                                     |
| `@OrderBy`                | `string` | `string \| undefined` | `0..1`    | Сортировка.                                        |
| `@Hints`                  | `string` | `string \| undefined` | `0..1`    | Подсказки.                                         |
| `@ToPrinter`              | `string` | `boolean`             | `0..1`    | Признак вывода на принтер.                         |
| `@ToFile`                 | `string` | `boolean`             | `0..1`    | Признак вывода в файл.                             |

<a name="xml-viewavailablemethodsget"></a>

### `ViewAvailableMethodsGet`

```xml
<ViewAvailableMethodsGet SessionID="session-id" ViewID="view-id"/>
```

Возвращает методы, доступные в представлении.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат          |
| ------------ | -------- | :-------: | ---------------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии.        |
| `@ViewID`    | `string` | `0..1`    | Идентификатор представления. |

<a name="xml-methods-методы-представления"></a>

### `Methods` (методы представления)

```xml
<Methods>
  <Method><!-- структура: Method (идентификатор метода) --></Method>
</Methods>
```

В `xml.ResponseBody` вариант `Methods` соответствует списку из `ClassMethodsGet`.
Для ответа `ViewAvailableMethodsGet` отдельного типа нет.

| XML      | Тип XML                                                             | Кратность | Назначение / формат |
| -------- | ------------------------------------------------------------------- | :-------: | ------------------- |
| `Method` | [`Method` (идентификатор метода)](#xml-method-идентификатор-метода) | `0..*`    |                     |

<a name="xml-viewclass"></a>

### `ViewClass`

```xml
<ViewClass ID="text"/>
```

Отдельного типа в библиотеке нет.

| XML   | Тип XML  | Кратность | Назначение / формат                                |
| ----- | -------- | :-------: | -------------------------------------------------- |
| `@ID` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |

<a name="xml-viewclassget"></a>

### `ViewClassGet`

```xml
<ViewClassGet SessionID="session-id" ViewID="view-id" ViewShortName="text"/>
```

Возвращает класс представления.

Отдельного типа в библиотеке нет.

| XML              | Тип XML  | Кратность | Назначение / формат          |
| ---------------- | -------- | :-------: | ---------------------------- |
| `@SessionID`     | `string` | `0..1`    | Идентификатор сессии.        |
| `@ViewID`        | `string` | `0..1`    | Идентификатор представления. |
| `@ViewShortName` | `string` | `0..1`    | Короткое имя представления.  |

<a name="xml-viewclasses"></a>

### `ViewClasses`

```xml
<ViewClasses>
  <ViewClass><!-- структура: ViewClass --></ViewClass>
</ViewClasses>
```

Отдельного типа в библиотеке нет.

| XML         | Тип XML                       | Кратность | Назначение / формат |
| ----------- | ----------------------------- | :-------: | ------------------- |
| `ViewClass` | [`ViewClass`](#xml-viewclass) | `0..*`    |                     |

<a name="xml-viewcolumnsget"></a>

### `ViewColumnsGet`

```xml
<ViewColumnsGet SessionID="session-id" ViewID="view-id"/>
```

Возвращает колонки представления.

[`xml.ViewColumnsGet`](../../src/xml/requests.ts). Запрос колонок представления.

```ts
export interface ViewColumnsGet {
  "@SessionID": string;
  "@ViewID": string;
}
```

| XML          | Тип XML  | Тип в Typescript | Кратность | Назначение / формат          |
| ------------ | -------- | ---------------- | :-------: | ---------------------------- |
| `@SessionID` | `string` | `string`         | `0..1`    | Идентификатор сессии.        |
| `@ViewID`    | `string` | `string`         | `0..1`    | Идентификатор представления. |

<a name="xml-columns-колонки-представления"></a>

### `Columns` (колонки представления)

```xml
<Columns>
  <Column><!-- структура: Column --></Column>
</Columns>
```

[`xml.Columns`](../../src/xml/responses.ts). Список колонок.

```ts
export interface Columns {
  Column?: Column | Column[];
}
```

| XML      | Тип XML                 | Тип в Typescript                  | Кратность | Назначение / формат |
| -------- | ----------------------- | --------------------------------- | :-------: | ------------------- |
| `Column` | [`Column`](#xml-column) | `models.Column[]`                 | `0..*`    | Массив колонок (может быть пустым). |

<a name="xml-viewget"></a>

### `ViewGet`

```xml
<ViewGet
  SessionID="session-id" ClassID="class-id" ViewID="view-id" ViewShortName="text"/>
```

Возвращает описание представления.

Отдельного типа в библиотеке нет.

| XML              | Тип XML  | Кратность | Назначение / формат          |
| ---------------- | -------- | :-------: | ---------------------------- |
| `@SessionID`     | `string` | `0..1`    | Идентификатор сессии.        |
| `@ClassID`       | `string` | `0..1`    | Идентификатор класса.        |
| `@ViewID`        | `string` | `0..1`    | Идентификатор представления. |
| `@ViewShortName` | `string` | `0..1`    | Короткое имя представления.  |

<a name="xml-viewcommentget"></a>

### `ViewCommentGet`

```xml
<ViewCommentGet SessionID="session-id" ViewID="view-id"/>
```

Возвращает комментарий к представлению.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат          |
| ------------ | -------- | :-------: | ---------------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии.        |
| `@ViewID`    | `string` | `0..1`    | Идентификатор представления. |

<a name="xml-comment-комментарий-к-представлению"></a>

### `Comment` (комментарий к представлению)

```xml
<Comment Text="text"/>
```

Отдельного типа в библиотеке нет.

| XML     | Тип XML  | Кратность | Назначение / формат                                |
| ------- | -------- | :-------: | -------------------------------------------------- |
| `@Text` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |

<a name="xml-viewdatagetcancelable"></a>

### `ViewDataGetCancelable`

```xml
<ViewDataGetCancelable
  SessionID="session-id" ViewShortName="text" Hint="text" RowsLimit="text"
  OrderBy="text" ClassID="class-id" UseArchiveView="true"
  AllowTimestampMilliseconds="true">
  <CollectionFilter><!-- структура: CollectionFilter --></CollectionFilter>
  <ObjectFilter><!-- структура: ObjectFilter --></ObjectFilter>
  <ClassFilter>
    <ClassInfo><!-- структура: ClassInfo --></ClassInfo>
  </ClassFilter>
  <DependencyFilter><!-- структура: DependencyFilter --></DependencyFilter>
  <DynamicFilter><!-- структура: DynamicFilter --></DynamicFilter>
  <DynamicFilterBind><!-- структура: DynamicFilterBind --></DynamicFilterBind>
  <UserFilter><!-- структура: UserFilter --></UserFilter>
  <AdditionalFilter><!-- структура: AdditionalFilter --></AdditionalFilter>
  <AdditionalFilterBind><!-- структура: AdditionalFilterBind --></AdditionalFilterBind>
  <HierarchyFilter><!-- структура: HierarchyFilter --></HierarchyFilter>
  <ReferencingFilter><!-- структура: ReferencingFilter --></ReferencingFilter>
  <ArbitraryFilter><!-- структура: ArbitraryFilter --></ArbitraryFilter>
  <ArbitraryFilterBind><!-- структура: ArbitraryFilterBind --></ArbitraryFilterBind>
  <ObjectsCheckFilter>
    <Object><!-- структура: Object (объект в фильтре) --></Object>
  </ObjectsCheckFilter>
</ViewDataGetCancelable>
```

Запускает отменяемую выборку строк.

[`xml.ViewDataGetCancelable`](../../src/xml/requests.ts). Запрос данных представления.

```ts
export interface ViewDataGetCancelable {
  "@SessionID": string;
  "@ViewShortName": string;
  "@ClassID": string;
  "@Hint": string;
  "@AllowTimestampMilliseconds": boolean;
  "@RowsLimit"?: number;
  "@OrderBy"?: string;
  CollectionFilter?: CollectionFilter;
  ClassFilter?: ClassFilter;
  AdditionalFilterBind?: AdditionalFilterBind;
  ObjectFilter?: ObjectFilter;
  UserFilter?: UserFilter;
}
```

По умолчанию `client.viewDataGetCancelable()` передаёт `Hint="FIRST_ROWS"`,
`RowsLimit="10"` и разрешает миллисекунды в метках времени.

| XML                           | Тип XML                                                     | Тип в Typescript                    | Кратность | Назначение / формат                                         |
| ----------------------------- | ----------------------------------------------------------- | ----------------------------------- | :-------: | ----------------------------------------------------------- |
| `@SessionID`                  | `string`                                                    | `string`                            | `0..1`    | Идентификатор сессии.                                       |
| `CollectionFilter`            | [`CollectionFilter`](#xml-collectionfilter)                 | `string \| undefined`               | `0..1`    | Фильтр по коллекции.                                        |
| `ObjectFilter`                | [`ObjectFilter`](#xml-objectfilter)                         | `string \| undefined`               | `0..1`    | Фильтр по объекту.                                          |
| `ClassFilter`                 | [`ClassFilter`](#xml-classfilter)                           | `string \| undefined`               | `0..1`    | Фильтр по классу.                                           |
| `ClassFilter/ClassInfo`       | [`ClassInfo`](classes-and-types.md#xml-classinfo)           | `string \| undefined`               | `0..*`    |                                                             |
| `DependencyFilter`            | [`DependencyFilter`](#xml-dependencyfilter)                 | —                                   | `0..1`    |                                                             |
| `DynamicFilter`               | [`DynamicFilter`](#xml-dynamicfilter)                       | —                                   | `0..1`    |                                                             |
| `DynamicFilterBind`           | [`DynamicFilterBind`](#xml-dynamicfilterbind)               | —                                   | `0..1`    |                                                             |
| `UserFilter`                  | [`UserFilter`](#xml-userfilter)                             | `models.UserFilter \| undefined`    | `0..1`    | Пользовательский фильтр.                                    |
| `AdditionalFilter`            | [`AdditionalFilter`](#xml-additionalfilter)                 | —                                   | `0..1`    |                                                             |
| `AdditionalFilterBind`        | [`AdditionalFilterBind`](#xml-additionalfilterbind)         | `string \| undefined`               | `0..1`    | Дополнительный фильтр.                                      |
| `HierarchyFilter`             | [`HierarchyFilter`](#xml-hierarchyfilter)                   | —                                   | `0..1`    |                                                             |
| `ReferencingFilter`           | [`ReferencingFilter`](#xml-referencingfilter)               | —                                   | `0..1`    |                                                             |
| `ArbitraryFilter`             | [`ArbitraryFilter`](#xml-arbitraryfilter)                   | —                                   | `0..1`    |                                                             |
| `ArbitraryFilterBind`         | [`ArbitraryFilterBind`](#xml-arbitraryfilterbind)           | —                                   | `0..1`    |                                                             |
| `ObjectsCheckFilter`          | контейнер                                                   | —                                   | `0..1`    |                                                             |
| `ObjectsCheckFilter/Object`   | [`Object` (объект в фильтре)](#xml-object-объект-в-фильтре) | —                                   | `0..*`    |                                                             |
| `@ViewShortName`              | `string`                                                    | `string`                            | `0..1`    | Короткое имя представления.                                 |
| `@Hint`                       | `string`                                                    | `string \| undefined`               | `0..1`    | Подсказка для оптимизатора, например `FIRST_ROWS`.          |
| `@RowsLimit`                  | `string`                                                    | `number \| undefined`               | `0..1`    | Максимальное число строк.                                   |
| `@OrderBy`                    | `string`                                                    | `string \| undefined`               | `0..1`    | Сортировка по колонке (опционально, например, `"C_2 ASC"`). |
| `@ClassID`                    | `string`                                                    | `string`                            | `0..1`    | Идентификатор класса.                                       |
| `@UseArchiveView`             | `boolean` (формат зависит от сервера)                       | —                                   | `0..1`    | Запрашивает архивное представление.                         |
| `@AllowTimestampMilliseconds` | `boolean` (формат зависит от сервера)                       | `boolean \| undefined`              | `0..1`    | Разрешает миллисекунды в метках времени.                    |

<a name="xml-viewdata"></a>

### `ViewData`

```xml
<ViewData Job="1" NextPingTimeout="1">
  <Row><!-- структура: Row --></Row>
</ViewData>
```

[`xml.ViewData`](../../src/xml/responses.ts). Данные представления.

```ts
export interface ViewData {
  Row?: Row | Row[];
}
```

`client.viewDataGetCancelable()` возвращает строки (`models.RowItem[][]`).
Клиент не использует `@Job` и `@NextPingTimeout` для опроса задания.

| XML                | Тип XML           | Тип в Typescript            | Кратность | Назначение / формат                        |
| ------------------ | ----------------- | --------------------------- | :-------: | ------------------------------------------ |
| `Row`              | [`Row`](#xml-row) | `models.RowItem[][]`        | `0..*`    | Массив строк (может быть пустым).          |
| `@Job`             | `int`             | —                           | `0..1`    |                                            |
| `@NextPingTimeout` | `int`             | —                           | `0..1`    | Интервал до следующей проверки готовности. |

<a name="xml-viewdataget"></a>

### `ViewDataGet`

```xml
<ViewDataGet
  SessionID="session-id" ViewShortName="text" Hint="text" RowsLimit="text"
  OrderBy="text" ClassID="class-id" UseArchiveView="true"
  AllowTimestampMilliseconds="true">
  <CollectionFilter><!-- структура: CollectionFilter --></CollectionFilter>
  <ObjectFilter><!-- структура: ObjectFilter --></ObjectFilter>
  <ClassFilter>
    <ClassInfo><!-- структура: ClassInfo --></ClassInfo>
  </ClassFilter>
  <DependencyFilter><!-- структура: DependencyFilter --></DependencyFilter>
  <DynamicFilter><!-- структура: DynamicFilter --></DynamicFilter>
  <DynamicFilterBind><!-- структура: DynamicFilterBind --></DynamicFilterBind>
  <UserFilter><!-- структура: UserFilter --></UserFilter>
  <AdditionalFilter><!-- структура: AdditionalFilter --></AdditionalFilter>
  <AdditionalFilterBind><!-- структура: AdditionalFilterBind --></AdditionalFilterBind>
  <HierarchyFilter><!-- структура: HierarchyFilter --></HierarchyFilter>
  <ReferencingFilter><!-- структура: ReferencingFilter --></ReferencingFilter>
  <ArbitraryFilter><!-- структура: ArbitraryFilter --></ArbitraryFilter>
  <ArbitraryFilterBind><!-- структура: ArbitraryFilterBind --></ArbitraryFilterBind>
  <ObjectsCheckFilter>
    <Object><!-- структура: Object (объект в фильтре) --></Object>
  </ObjectsCheckFilter>
</ViewDataGet>
```

Возвращает строки представления.

Отдельного типа в библиотеке нет.

| XML                           | Тип XML                                                     | Кратность | Назначение / формат                 |
| ----------------------------- | ----------------------------------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                  | `string`                                                    | `0..1`    | Идентификатор сессии.               |
| `CollectionFilter`            | [`CollectionFilter`](#xml-collectionfilter)                 | `0..1`    |                                     |
| `ObjectFilter`                | [`ObjectFilter`](#xml-objectfilter)                         | `0..1`    |                                     |
| `ClassFilter`                 | [`ClassFilter`](#xml-classfilter)                           | `0..1`    |                                     |
| `ClassFilter/ClassInfo`       | [`ClassInfo`](classes-and-types.md#xml-classinfo)           | `0..*`    |                                     |
| `DependencyFilter`            | [`DependencyFilter`](#xml-dependencyfilter)                 | `0..1`    |                                     |
| `DynamicFilter`               | [`DynamicFilter`](#xml-dynamicfilter)                       | `0..1`    |                                     |
| `DynamicFilterBind`           | [`DynamicFilterBind`](#xml-dynamicfilterbind)               | `0..1`    |                                     |
| `UserFilter`                  | [`UserFilter`](#xml-userfilter)                             | `0..1`    |                                     |
| `AdditionalFilter`            | [`AdditionalFilter`](#xml-additionalfilter)                 | `0..1`    |                                     |
| `AdditionalFilterBind`        | [`AdditionalFilterBind`](#xml-additionalfilterbind)         | `0..1`    |                                     |
| `HierarchyFilter`             | [`HierarchyFilter`](#xml-hierarchyfilter)                   | `0..1`    |                                     |
| `ReferencingFilter`           | [`ReferencingFilter`](#xml-referencingfilter)               | `0..1`    |                                     |
| `ArbitraryFilter`             | [`ArbitraryFilter`](#xml-arbitraryfilter)                   | `0..1`    |                                     |
| `ArbitraryFilterBind`         | [`ArbitraryFilterBind`](#xml-arbitraryfilterbind)           | `0..1`    |                                     |
| `ObjectsCheckFilter`          | контейнер                                                   | `0..1`    |                                     |
| `ObjectsCheckFilter/Object`   | [`Object` (объект в фильтре)](#xml-object-объект-в-фильтре) | `0..*`    |                                     |
| `@ViewShortName`              | `string`                                                    | `0..1`    | Короткое имя представления.         |
| `@Hint`                       | `string`                                                    | `0..1`    |                                     |
| `@RowsLimit`                  | `string`                                                    | `0..1`    |                                     |
| `@OrderBy`                    | `string`                                                    | `0..1`    |                                     |
| `@ClassID`                    | `string`                                                    | `0..1`    | Идентификатор класса.               |
| `@UseArchiveView`             | `boolean` (формат зависит от сервера)                       | `0..1`    | Запрашивает архивное представление. |
| `@AllowTimestampMilliseconds` | `boolean` (формат зависит от сервера)                       | `0..1`    |                                     |

<a name="xml-viewdatacountgetcancelable"></a>

### `ViewDataCountGetCancelable`

```xml
<ViewDataCountGetCancelable
  SessionID="session-id" ViewShortName="text" UseArchiveView="true" ClassID="class-id">
  <CollectionFilter><!-- структура: CollectionFilter --></CollectionFilter>
  <ObjectFilter><!-- структура: ObjectFilter --></ObjectFilter>
  <ClassFilter>
    <ClassInfo><!-- структура: ClassInfo --></ClassInfo>
  </ClassFilter>
  <DependencyFilter><!-- структура: DependencyFilter --></DependencyFilter>
  <DynamicFilter><!-- структура: DynamicFilter --></DynamicFilter>
  <DynamicFilterBind><!-- структура: DynamicFilterBind --></DynamicFilterBind>
  <UserFilter><!-- структура: UserFilter --></UserFilter>
  <AdditionalFilter><!-- структура: AdditionalFilter --></AdditionalFilter>
  <AdditionalFilterBind><!-- структура: AdditionalFilterBind --></AdditionalFilterBind>
  <HierarchyFilter><!-- структура: HierarchyFilter --></HierarchyFilter>
  <ReferencingFilter><!-- структура: ReferencingFilter --></ReferencingFilter>
  <ArbitraryFilter><!-- структура: ArbitraryFilter --></ArbitraryFilter>
  <ArbitraryFilterBind><!-- структура: ArbitraryFilterBind --></ArbitraryFilterBind>
  <ObjectsCheckFilter>
    <Object><!-- структура: Object (объект в фильтре) --></Object>
  </ObjectsCheckFilter>
</ViewDataCountGetCancelable>
```

Запускает отменяемый подсчёт строк.

[`xml.ViewDataCountGetCancelable`](../../src/xml/requests.ts). Запрос на количество данных представления с возможностью отмены.

```ts
export interface ViewDataCountGetCancelable {
  "@SessionID": string;
  "@ViewShortName": string;
  "@ClassID": string;
  CollectionFilter?: CollectionFilter;
  ClassFilter?: ClassFilter;
  AdditionalFilterBind?: AdditionalFilterBind;
  ObjectFilter?: ObjectFilter;
  UserFilter?: UserFilter;
}
```

| XML                         | Тип XML                                                     | Тип в Typescript                    | Кратность | Назначение / формат                 |
| --------------------------- | ----------------------------------------------------------- | ----------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                | `string`                                                    | `string`                            | `0..1`    | Идентификатор сессии.               |
| `CollectionFilter`          | [`CollectionFilter`](#xml-collectionfilter)                 | `string \| undefined`               | `0..1`    | Фильтр по коллекции.                |
| `ObjectFilter`              | [`ObjectFilter`](#xml-objectfilter)                         | `string \| undefined`               | `0..1`    | Фильтр по объекту.                  |
| `ClassFilter`               | [`ClassFilter`](#xml-classfilter)                           | `string \| undefined`               | `0..1`    | Фильтр по классу.                   |
| `ClassFilter/ClassInfo`     | [`ClassInfo`](classes-and-types.md#xml-classinfo)           | `string \| undefined`               | `0..*`    |                                     |
| `DependencyFilter`          | [`DependencyFilter`](#xml-dependencyfilter)                 | —                                   | `0..1`    |                                     |
| `DynamicFilter`             | [`DynamicFilter`](#xml-dynamicfilter)                       | —                                   | `0..1`    |                                     |
| `DynamicFilterBind`         | [`DynamicFilterBind`](#xml-dynamicfilterbind)               | —                                   | `0..1`    |                                     |
| `UserFilter`                | [`UserFilter`](#xml-userfilter)                             | `models.UserFilter \| undefined`    | `0..1`    | Пользовательский фильтр.            |
| `AdditionalFilter`          | [`AdditionalFilter`](#xml-additionalfilter)                 | —                                   | `0..1`    |                                     |
| `AdditionalFilterBind`      | [`AdditionalFilterBind`](#xml-additionalfilterbind)         | `string \| undefined`               | `0..1`    | Дополнительный фильтр.              |
| `HierarchyFilter`           | [`HierarchyFilter`](#xml-hierarchyfilter)                   | —                                   | `0..1`    |                                     |
| `ReferencingFilter`         | [`ReferencingFilter`](#xml-referencingfilter)               | —                                   | `0..1`    |                                     |
| `ArbitraryFilter`           | [`ArbitraryFilter`](#xml-arbitraryfilter)                   | —                                   | `0..1`    |                                     |
| `ArbitraryFilterBind`       | [`ArbitraryFilterBind`](#xml-arbitraryfilterbind)           | —                                   | `0..1`    |                                     |
| `ObjectsCheckFilter`        | контейнер                                                   | —                                   | `0..1`    |                                     |
| `ObjectsCheckFilter/Object` | [`Object` (объект в фильтре)](#xml-object-объект-в-фильтре) | —                                   | `0..*`    |                                     |
| `@ViewShortName`            | `string`                                                    | `string`                            | `0..1`    | Короткое имя представления.         |
| `@UseArchiveView`           | `boolean` (формат зависит от сервера)                       | —                                   | `0..1`    | Запрашивает архивное представление. |
| `@ClassID`                  | `string`                                                    | `string`                            | `0..1`    | Идентификатор класса.               |

<a name="xml-countcancelable"></a>

### `CountCancelable`

```xml
<CountCancelable Value="text" Job="1" NextPingTimeout="1"/>
```

[`xml.CountCancelable`](../../src/xml/responses.ts). Количество данных в представлении.

```ts
export interface CountCancelable {
  "@Value": string
}
```

Клиент преобразует `@Value` в число. Если сервер вернул `Job` и
`NextPingTimeout` без `@Value`, метод вернёт `NaN`.

| XML                | Тип XML  | Тип в Typescript | Кратность | Назначение / формат                        |
| ------------------ | -------- | ---------------- | :-------: | ------------------------------------------ |
| `@Value`           | `string` | `number`         | `0..1`    | Число строк в представлении.               |
| `@Job`             | `int`    | —                | `0..1`    |                                            |
| `@NextPingTimeout` | `int`    | —                | `0..1`    | Интервал до следующей проверки готовности. |

<a name="xml-viewdatacountget"></a>

### `ViewDataCountGet`

```xml
<ViewDataCountGet
  SessionID="session-id" ViewShortName="text" UseArchiveView="true" ClassID="class-id">
  <CollectionFilter><!-- структура: CollectionFilter --></CollectionFilter>
  <ObjectFilter><!-- структура: ObjectFilter --></ObjectFilter>
  <ClassFilter>
    <ClassInfo><!-- структура: ClassInfo --></ClassInfo>
  </ClassFilter>
  <DependencyFilter><!-- структура: DependencyFilter --></DependencyFilter>
  <DynamicFilter><!-- структура: DynamicFilter --></DynamicFilter>
  <DynamicFilterBind><!-- структура: DynamicFilterBind --></DynamicFilterBind>
  <UserFilter><!-- структура: UserFilter --></UserFilter>
  <AdditionalFilter><!-- структура: AdditionalFilter --></AdditionalFilter>
  <AdditionalFilterBind><!-- структура: AdditionalFilterBind --></AdditionalFilterBind>
  <HierarchyFilter><!-- структура: HierarchyFilter --></HierarchyFilter>
  <ReferencingFilter><!-- структура: ReferencingFilter --></ReferencingFilter>
  <ArbitraryFilter><!-- структура: ArbitraryFilter --></ArbitraryFilter>
  <ArbitraryFilterBind><!-- структура: ArbitraryFilterBind --></ArbitraryFilterBind>
  <ObjectsCheckFilter>
    <Object><!-- структура: Object (объект в фильтре) --></Object>
  </ObjectsCheckFilter>
</ViewDataCountGet>
```

Возвращает число строк.

Отдельного типа в библиотеке нет.

| XML                         | Тип XML                                                     | Кратность | Назначение / формат                 |
| --------------------------- | ----------------------------------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                | `string`                                                    | `0..1`    | Идентификатор сессии.               |
| `CollectionFilter`          | [`CollectionFilter`](#xml-collectionfilter)                 | `0..1`    |                                     |
| `ObjectFilter`              | [`ObjectFilter`](#xml-objectfilter)                         | `0..1`    |                                     |
| `ClassFilter`               | [`ClassFilter`](#xml-classfilter)                           | `0..1`    |                                     |
| `ClassFilter/ClassInfo`     | [`ClassInfo`](classes-and-types.md#xml-classinfo)           | `0..*`    |                                     |
| `DependencyFilter`          | [`DependencyFilter`](#xml-dependencyfilter)                 | `0..1`    |                                     |
| `DynamicFilter`             | [`DynamicFilter`](#xml-dynamicfilter)                       | `0..1`    |                                     |
| `DynamicFilterBind`         | [`DynamicFilterBind`](#xml-dynamicfilterbind)               | `0..1`    |                                     |
| `UserFilter`                | [`UserFilter`](#xml-userfilter)                             | `0..1`    |                                     |
| `AdditionalFilter`          | [`AdditionalFilter`](#xml-additionalfilter)                 | `0..1`    |                                     |
| `AdditionalFilterBind`      | [`AdditionalFilterBind`](#xml-additionalfilterbind)         | `0..1`    |                                     |
| `HierarchyFilter`           | [`HierarchyFilter`](#xml-hierarchyfilter)                   | `0..1`    |                                     |
| `ReferencingFilter`         | [`ReferencingFilter`](#xml-referencingfilter)               | `0..1`    |                                     |
| `ArbitraryFilter`           | [`ArbitraryFilter`](#xml-arbitraryfilter)                   | `0..1`    |                                     |
| `ArbitraryFilterBind`       | [`ArbitraryFilterBind`](#xml-arbitraryfilterbind)           | `0..1`    |                                     |
| `ObjectsCheckFilter`        | контейнер                                                   | `0..1`    |                                     |
| `ObjectsCheckFilter/Object` | [`Object` (объект в фильтре)](#xml-object-объект-в-фильтре) | `0..*`    |                                     |
| `@ViewShortName`            | `string`                                                    | `0..1`    | Короткое имя представления.         |
| `@UseArchiveView`           | `boolean` (формат зависит от сервера)                       | `0..1`    | Запрашивает архивное представление. |
| `@ClassID`                  | `string`                                                    | `0..1`    | Идентификатор класса.               |

<a name="xml-viewdatacountjobping"></a>

### `ViewDataCountJobPing`

```xml
<ViewDataCountJobPing SessionID="session-id" Job="1"/>
```

Проверяет готовность результата подсчёта.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@Job`       | `int`    | `1`       |                       |

<a name="xml-count"></a>

### `Count`

```xml
<Count Value="text"/>
```

Отдельного типа в библиотеке нет.

| XML      | Тип XML  | Кратность | Назначение / формат |
| -------- | -------- | :-------: | ------------------- |
| `@Value` | `string` | `0..1`    |                     |

<a name="xml-filter-фильтр-данных-представления"></a>

### `Filter` (фильтр данных представления)

```xml
<Filter SessionID="session-id">
  <CollectionFilter><!-- структура: CollectionFilter --></CollectionFilter>
  <ObjectFilter><!-- структура: ObjectFilter --></ObjectFilter>
  <ClassFilter>
    <ClassInfo><!-- структура: ClassInfo --></ClassInfo>
  </ClassFilter>
  <DependencyFilter><!-- структура: DependencyFilter --></DependencyFilter>
  <DynamicFilter><!-- структура: DynamicFilter --></DynamicFilter>
  <DynamicFilterBind><!-- структура: DynamicFilterBind --></DynamicFilterBind>
  <UserFilter><!-- структура: UserFilter --></UserFilter>
  <AdditionalFilter><!-- структура: AdditionalFilter --></AdditionalFilter>
  <AdditionalFilterBind><!-- структура: AdditionalFilterBind --></AdditionalFilterBind>
  <HierarchyFilter><!-- структура: HierarchyFilter --></HierarchyFilter>
  <ReferencingFilter><!-- структура: ReferencingFilter --></ReferencingFilter>
  <ArbitraryFilter><!-- структура: ArbitraryFilter --></ArbitraryFilter>
  <ArbitraryFilterBind><!-- структура: ArbitraryFilterBind --></ArbitraryFilterBind>
  <ObjectsCheckFilter>
    <Object><!-- структура: Object (объект в фильтре) --></Object>
  </ObjectsCheckFilter>
</Filter>
```

[`xml.Filter`](../../src/xml/requests.ts). Объединённый тип фильтра для представления.

```ts
export type Filter =
  | { AND: Filter | Filter[] }
  | { OR: Filter | Filter[] }
  | { SimpleFilter: SimpleFilter }
  | { CaseInsensitiveFilter: CaseInsensitiveFilter };
```

| XML                         | Тип XML                                                     | Кратность | Назначение / формат   |
| --------------------------- | ----------------------------------------------------------- | :-------: | --------------------- |
| `@SessionID`                | `string`                                                    | `0..1`    | Идентификатор сессии. |
| `CollectionFilter`          | [`CollectionFilter`](#xml-collectionfilter)                 | `0..1`    |                       |
| `ObjectFilter`              | [`ObjectFilter`](#xml-objectfilter)                         | `0..1`    |                       |
| `ClassFilter`               | [`ClassFilter`](#xml-classfilter)                           | `0..1`    |                       |
| `ClassFilter/ClassInfo`     | [`ClassInfo`](classes-and-types.md#xml-classinfo)           | `0..*`    |                       |
| `DependencyFilter`          | [`DependencyFilter`](#xml-dependencyfilter)                 | `0..1`    |                       |
| `DynamicFilter`             | [`DynamicFilter`](#xml-dynamicfilter)                       | `0..1`    |                       |
| `DynamicFilterBind`         | [`DynamicFilterBind`](#xml-dynamicfilterbind)               | `0..1`    |                       |
| `UserFilter`                | [`UserFilter`](#xml-userfilter)                             | `0..1`    |                       |
| `AdditionalFilter`          | [`AdditionalFilter`](#xml-additionalfilter)                 | `0..1`    |                       |
| `AdditionalFilterBind`      | [`AdditionalFilterBind`](#xml-additionalfilterbind)         | `0..1`    |                       |
| `HierarchyFilter`           | [`HierarchyFilter`](#xml-hierarchyfilter)                   | `0..1`    |                       |
| `ReferencingFilter`         | [`ReferencingFilter`](#xml-referencingfilter)               | `0..1`    |                       |
| `ArbitraryFilter`           | [`ArbitraryFilter`](#xml-arbitraryfilter)                   | `0..1`    |                       |
| `ArbitraryFilterBind`       | [`ArbitraryFilterBind`](#xml-arbitraryfilterbind)           | `0..1`    |                       |
| `ObjectsCheckFilter`        | контейнер                                                   | `0..1`    |                       |
| `ObjectsCheckFilter/Object` | [`Object` (объект в фильтре)](#xml-object-объект-в-фильтре) | `0..*`    |                       |

<a name="xml-viewdatajobdelete"></a>

### `ViewDataJobDelete`

```xml
<ViewDataJobDelete SessionID="session-id" Job="1"/>
```

Удаляет задание выборки.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@Job`       | `int`    | `1`       |                       |

<a name="xml-viewdatajobping"></a>

### `ViewDataJobPing`

```xml
<ViewDataJobPing SessionID="session-id" Job="1"/>
```

Проверяет готовность строк по номеру задания.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@Job`       | `int`    | `1`       |                       |

<a name="xml-rows"></a>

### `Rows`

```xml
<Rows>
  <Row><!-- структура: Row --></Row>
</Rows>
```

Отдельного типа в библиотеке нет.

| XML   | Тип XML           | Кратность | Назначение / формат |
| ----- | ----------------- | :-------: | ------------------- |
| `Row` | [`Row`](#xml-row) | `0..*`    |                     |

<a name="xml-row"></a>

### `Row`

```xml
<Row>
  <RowItem><!-- структура: RowItem --></RowItem>
</Row>
```

[`xml.Row`](../../src/xml/responses.ts). Строка данных представления.

```ts
export interface Row {
  RowItem?: RowItem | RowItem[];
}
```

В `xml.Row` описаны значения `RowItem`. Динамические теги колонок,
которые сервер присылает при потоковой выдаче, клиент не обрабатывает.

| XML       | Тип XML                   | Тип в Typescript                    | Кратность | Назначение / формат            |
| --------- | ------------------------- | ----------------------------------- | :-------: | ------------------------------ |
| `RowItem` | [`RowItem`](#xml-rowitem) | `models.RowItem[]`                  | `0..*`    | Значения колонок одной строки. |

<a name="xml-rowitem"></a>

### `RowItem`

```xml
<RowItem ColumnName="text" Value="text"/>
```

[`xml.RowItem`](../../src/xml/responses.ts). Значение колонки в строке.

```ts
export interface RowItem {
  "@ColumnName": string;
  "@Value": string;
}
```

| XML           | Тип XML  | Тип в Typescript | Кратность | Назначение / формат         |
| ------------- | -------- | ---------------- | :-------: | --------------------------- |
| `@ColumnName` | `string` | `string`         | `0..1`    | Имя колонки.                |
| `@Value`      | `string` | `string`         | `0..1`    | Строковое значение колонки. |

<a name="xml-viewdatastatisticsoncolumngetcancelable"></a>

### `ViewDataStatisticsOnColumnGetCancelable`

```xml
<ViewDataStatisticsOnColumnGetCancelable
  SessionID="session-id" ViewShortName="text" ColumnName="text" Precision="text"
  UseArchiveView="true" ClassID="class-id">
  <CollectionFilter><!-- структура: CollectionFilter --></CollectionFilter>
  <ObjectFilter><!-- структура: ObjectFilter --></ObjectFilter>
  <ClassFilter>
    <ClassInfo><!-- структура: ClassInfo --></ClassInfo>
  </ClassFilter>
  <DependencyFilter><!-- структура: DependencyFilter --></DependencyFilter>
  <DynamicFilter><!-- структура: DynamicFilter --></DynamicFilter>
  <DynamicFilterBind><!-- структура: DynamicFilterBind --></DynamicFilterBind>
  <UserFilter><!-- структура: UserFilter --></UserFilter>
  <AdditionalFilter><!-- структура: AdditionalFilter --></AdditionalFilter>
  <AdditionalFilterBind><!-- структура: AdditionalFilterBind --></AdditionalFilterBind>
  <HierarchyFilter><!-- структура: HierarchyFilter --></HierarchyFilter>
  <ReferencingFilter><!-- структура: ReferencingFilter --></ReferencingFilter>
  <ArbitraryFilter><!-- структура: ArbitraryFilter --></ArbitraryFilter>
  <ArbitraryFilterBind><!-- структура: ArbitraryFilterBind --></ArbitraryFilterBind>
  <ObjectsCheckFilter>
    <Object><!-- структура: Object (объект в фильтре) --></Object>
  </ObjectsCheckFilter>
</ViewDataStatisticsOnColumnGetCancelable>
```

Запускает отменяемый расчёт статистики по колонке.

Отдельного типа в библиотеке нет.

| XML                         | Тип XML                                                     | Кратность | Назначение / формат                 |
| --------------------------- | ----------------------------------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                | `string`                                                    | `0..1`    | Идентификатор сессии.               |
| `CollectionFilter`          | [`CollectionFilter`](#xml-collectionfilter)                 | `0..1`    |                                     |
| `ObjectFilter`              | [`ObjectFilter`](#xml-objectfilter)                         | `0..1`    |                                     |
| `ClassFilter`               | [`ClassFilter`](#xml-classfilter)                           | `0..1`    |                                     |
| `ClassFilter/ClassInfo`     | [`ClassInfo`](classes-and-types.md#xml-classinfo)           | `0..*`    |                                     |
| `DependencyFilter`          | [`DependencyFilter`](#xml-dependencyfilter)                 | `0..1`    |                                     |
| `DynamicFilter`             | [`DynamicFilter`](#xml-dynamicfilter)                       | `0..1`    |                                     |
| `DynamicFilterBind`         | [`DynamicFilterBind`](#xml-dynamicfilterbind)               | `0..1`    |                                     |
| `UserFilter`                | [`UserFilter`](#xml-userfilter)                             | `0..1`    |                                     |
| `AdditionalFilter`          | [`AdditionalFilter`](#xml-additionalfilter)                 | `0..1`    |                                     |
| `AdditionalFilterBind`      | [`AdditionalFilterBind`](#xml-additionalfilterbind)         | `0..1`    |                                     |
| `HierarchyFilter`           | [`HierarchyFilter`](#xml-hierarchyfilter)                   | `0..1`    |                                     |
| `ReferencingFilter`         | [`ReferencingFilter`](#xml-referencingfilter)               | `0..1`    |                                     |
| `ArbitraryFilter`           | [`ArbitraryFilter`](#xml-arbitraryfilter)                   | `0..1`    |                                     |
| `ArbitraryFilterBind`       | [`ArbitraryFilterBind`](#xml-arbitraryfilterbind)           | `0..1`    |                                     |
| `ObjectsCheckFilter`        | контейнер                                                   | `0..1`    |                                     |
| `ObjectsCheckFilter/Object` | [`Object` (объект в фильтре)](#xml-object-объект-в-фильтре) | `0..*`    |                                     |
| `@ViewShortName`            | `string`                                                    | `0..1`    | Короткое имя представления.         |
| `@ColumnName`               | `string`                                                    | `0..1`    | Имя колонки.                        |
| `@Precision`                | `string`                                                    | `0..1`    |                                     |
| `@UseArchiveView`           | `boolean` (формат зависит от сервера)                       | `0..1`    | Запрашивает архивное представление. |
| `@ClassID`                  | `string`                                                    | `0..1`    | Идентификатор класса.               |

<a name="xml-statisticsoncolumncancelable"></a>

### `StatisticsOnColumnCancelable`

```xml
<StatisticsOnColumnCancelable
  Average="text" Minimum="text" Maximum="text" Sum="text" Count="text" Job="1"
  NextPingTimeout="1"/>
```

Отдельного типа в библиотеке нет.

| XML                | Тип XML  | Кратность | Назначение / формат                        |
| ------------------ | -------- | :-------: | ------------------------------------------ |
| `@Average`         | `string` | `0..1`    |                                            |
| `@Minimum`         | `string` | `0..1`    |                                            |
| `@Maximum`         | `string` | `0..1`    |                                            |
| `@Sum`             | `string` | `0..1`    |                                            |
| `@Count`           | `string` | `0..1`    |                                            |
| `@Job`             | `int`    | `0..1`    |                                            |
| `@NextPingTimeout` | `int`    | `0..1`    | Интервал до следующей проверки готовности. |

<a name="xml-viewdatastatisticsoncolumnget"></a>

### `ViewDataStatisticsOnColumnGet`

```xml
<ViewDataStatisticsOnColumnGet
  SessionID="session-id" ViewShortName="text" ColumnName="text" Precision="text"
  UseArchiveView="true" ClassID="class-id">
  <CollectionFilter><!-- структура: CollectionFilter --></CollectionFilter>
  <ObjectFilter><!-- структура: ObjectFilter --></ObjectFilter>
  <ClassFilter>
    <ClassInfo><!-- структура: ClassInfo --></ClassInfo>
  </ClassFilter>
  <DependencyFilter><!-- структура: DependencyFilter --></DependencyFilter>
  <DynamicFilter><!-- структура: DynamicFilter --></DynamicFilter>
  <DynamicFilterBind><!-- структура: DynamicFilterBind --></DynamicFilterBind>
  <UserFilter><!-- структура: UserFilter --></UserFilter>
  <AdditionalFilter><!-- структура: AdditionalFilter --></AdditionalFilter>
  <AdditionalFilterBind><!-- структура: AdditionalFilterBind --></AdditionalFilterBind>
  <HierarchyFilter><!-- структура: HierarchyFilter --></HierarchyFilter>
  <ReferencingFilter><!-- структура: ReferencingFilter --></ReferencingFilter>
  <ArbitraryFilter><!-- структура: ArbitraryFilter --></ArbitraryFilter>
  <ArbitraryFilterBind><!-- структура: ArbitraryFilterBind --></ArbitraryFilterBind>
  <ObjectsCheckFilter>
    <Object><!-- структура: Object (объект в фильтре) --></Object>
  </ObjectsCheckFilter>
</ViewDataStatisticsOnColumnGet>
```

Возвращает статистику по колонке.

Отдельного типа в библиотеке нет.

| XML                         | Тип XML                                                     | Кратность | Назначение / формат                 |
| --------------------------- | ----------------------------------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                | `string`                                                    | `0..1`    | Идентификатор сессии.               |
| `CollectionFilter`          | [`CollectionFilter`](#xml-collectionfilter)                 | `0..1`    |                                     |
| `ObjectFilter`              | [`ObjectFilter`](#xml-objectfilter)                         | `0..1`    |                                     |
| `ClassFilter`               | [`ClassFilter`](#xml-classfilter)                           | `0..1`    |                                     |
| `ClassFilter/ClassInfo`     | [`ClassInfo`](classes-and-types.md#xml-classinfo)           | `0..*`    |                                     |
| `DependencyFilter`          | [`DependencyFilter`](#xml-dependencyfilter)                 | `0..1`    |                                     |
| `DynamicFilter`             | [`DynamicFilter`](#xml-dynamicfilter)                       | `0..1`    |                                     |
| `DynamicFilterBind`         | [`DynamicFilterBind`](#xml-dynamicfilterbind)               | `0..1`    |                                     |
| `UserFilter`                | [`UserFilter`](#xml-userfilter)                             | `0..1`    |                                     |
| `AdditionalFilter`          | [`AdditionalFilter`](#xml-additionalfilter)                 | `0..1`    |                                     |
| `AdditionalFilterBind`      | [`AdditionalFilterBind`](#xml-additionalfilterbind)         | `0..1`    |                                     |
| `HierarchyFilter`           | [`HierarchyFilter`](#xml-hierarchyfilter)                   | `0..1`    |                                     |
| `ReferencingFilter`         | [`ReferencingFilter`](#xml-referencingfilter)               | `0..1`    |                                     |
| `ArbitraryFilter`           | [`ArbitraryFilter`](#xml-arbitraryfilter)                   | `0..1`    |                                     |
| `ArbitraryFilterBind`       | [`ArbitraryFilterBind`](#xml-arbitraryfilterbind)           | `0..1`    |                                     |
| `ObjectsCheckFilter`        | контейнер                                                   | `0..1`    |                                     |
| `ObjectsCheckFilter/Object` | [`Object` (объект в фильтре)](#xml-object-объект-в-фильтре) | `0..*`    |                                     |
| `@ViewShortName`            | `string`                                                    | `0..1`    | Короткое имя представления.         |
| `@ColumnName`               | `string`                                                    | `0..1`    | Имя колонки.                        |
| `@Precision`                | `string`                                                    | `0..1`    |                                     |
| `@UseArchiveView`           | `boolean` (формат зависит от сервера)                       | `0..1`    | Запрашивает архивное представление. |
| `@ClassID`                  | `string`                                                    | `0..1`    | Идентификатор класса.               |

<a name="xml-viewdatastatisticsoncolumnjobping"></a>

### `ViewDataStatisticsOnColumnJobPing`

```xml
<ViewDataStatisticsOnColumnJobPing SessionID="session-id" Job="1"/>
```

Проверяет готовность статистики по колонке.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат   |
| ------------ | -------- | :-------: | --------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии. |
| `@Job`       | `int`    | `1`       |                       |

<a name="xml-statisticsoncolumn"></a>

### `StatisticsOnColumn`

```xml
<StatisticsOnColumn
  Average="text" Minimum="text" Maximum="text" Sum="text" Count="text"/>
```

Отдельного типа в библиотеке нет.

| XML        | Тип XML  | Кратность | Назначение / формат |
| ---------- | -------- | :-------: | ------------------- |
| `@Average` | `string` | `0..1`    |                     |
| `@Minimum` | `string` | `0..1`    |                     |
| `@Maximum` | `string` | `0..1`    |                     |
| `@Sum`     | `string` | `0..1`    |                     |
| `@Count`   | `string` | `0..1`    |                     |

<a name="xml-viewdatasumcolumnsgetcancelable"></a>

### `ViewDataSumColumnsGetCancelable`

```xml
<ViewDataSumColumnsGetCancelable
  SessionID="session-id" ViewShortName="text" GroupBy="text" UseArchiveView="true"
  ClassID="class-id" AllowTimestampMilliseconds="true">
  <Filter><!-- структура: Filter (фильтр данных представления) --></Filter>
  <SumColumns>
    <SumColumn><!-- структура: SumColumn --></SumColumn>
  </SumColumns>
  <GroupColumns>
    <GroupColumn><!-- структура: GroupColumn --></GroupColumn>
  </GroupColumns>
</ViewDataSumColumnsGetCancelable>
```

Запускает отменяемый расчёт сумм по колонкам.

Отдельного типа в библиотеке нет.

| XML                           | Тип XML                                                                           | Кратность | Назначение / формат                 |
| ----------------------------- | --------------------------------------------------------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                  | `string`                                                                          | `0..1`    | Идентификатор сессии.               |
| `@ViewShortName`              | `string`                                                                          | `0..1`    | Короткое имя представления.         |
| `@GroupBy`                    | `string`                                                                          | `0..1`    |                                     |
| `Filter`                      | [`Filter` (фильтр данных представления)](#xml-filter-фильтр-данных-представления) | `0..1`    |                                     |
| `SumColumns`                  | контейнер                                                                         | `0..1`    |                                     |
| `SumColumns/SumColumn`        | [`SumColumn`](#xml-sumcolumn)                                                     | `0..*`    |                                     |
| `GroupColumns`                | контейнер                                                                         | `0..1`    |                                     |
| `GroupColumns/GroupColumn`    | [`GroupColumn`](#xml-groupcolumn)                                                 | `0..*`    |                                     |
| `@UseArchiveView`             | `boolean` (формат зависит от сервера)                                             | `0..1`    | Запрашивает архивное представление. |
| `@ClassID`                    | `string`                                                                          | `0..1`    | Идентификатор класса.               |
| `@AllowTimestampMilliseconds` | `boolean` (формат зависит от сервера)                                             | `0..1`    |                                     |

<a name="xml-viewdatasumcolumnsget"></a>

### `ViewDataSumColumnsGet`

```xml
<ViewDataSumColumnsGet
  SessionID="session-id" ViewShortName="text" GroupBy="text" UseArchiveView="true"
  ClassID="class-id" AllowTimestampMilliseconds="true">
  <Filter><!-- структура: Filter (фильтр данных представления) --></Filter>
  <SumColumns>
    <SumColumn><!-- структура: SumColumn --></SumColumn>
  </SumColumns>
  <GroupColumns>
    <GroupColumn><!-- структура: GroupColumn --></GroupColumn>
  </GroupColumns>
</ViewDataSumColumnsGet>
```

Возвращает суммы по колонкам.

Отдельного типа в библиотеке нет.

| XML                           | Тип XML                                                                           | Кратность | Назначение / формат                 |
| ----------------------------- | --------------------------------------------------------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                  | `string`                                                                          | `0..1`    | Идентификатор сессии.               |
| `@ViewShortName`              | `string`                                                                          | `0..1`    | Короткое имя представления.         |
| `@GroupBy`                    | `string`                                                                          | `0..1`    |                                     |
| `Filter`                      | [`Filter` (фильтр данных представления)](#xml-filter-фильтр-данных-представления) | `0..1`    |                                     |
| `SumColumns`                  | контейнер                                                                         | `0..1`    |                                     |
| `SumColumns/SumColumn`        | [`SumColumn`](#xml-sumcolumn)                                                     | `0..*`    |                                     |
| `GroupColumns`                | контейнер                                                                         | `0..1`    |                                     |
| `GroupColumns/GroupColumn`    | [`GroupColumn`](#xml-groupcolumn)                                                 | `0..*`    |                                     |
| `@UseArchiveView`             | `boolean` (формат зависит от сервера)                                             | `0..1`    | Запрашивает архивное представление. |
| `@ClassID`                    | `string`                                                                          | `0..1`    | Идентификатор класса.               |
| `@AllowTimestampMilliseconds` | `boolean` (формат зависит от сервера)                                             | `0..1`    |                                     |

<a name="xml-viewinfo"></a>

### `ViewInfo`

```xml
<ViewInfo ViewID="view-id" Alias="text"/>
```

Отдельного типа в библиотеке нет.

| XML       | Тип XML  | Кратность | Назначение / формат                                                             |
| --------- | -------- | :-------: | ------------------------------------------------------------------------------- |
| `@ViewID` | `string` | `1`       | Идентификатор представления. Если значение не задано, передаётся пустая строка. |
| `@Alias`  | `string` | `1`       | Если значение не задано, передаётся пустая строка.                              |

<a name="xml-viewprintpatternadd"></a>

### `ViewPrintPatternAdd`

```xml
<ViewPrintPatternAdd
  SessionID="session-id" ViewID="view-id" PatternName="text" DoCommit="true"/>
```

Добавляет шаблон печати представления.

Отдельного типа в библиотеке нет.

| XML            | Тип XML                               | Кратность | Назначение / формат          |
| -------------- | ------------------------------------- | :-------: | ---------------------------- |
| `@SessionID`   | `string`                              | `0..1`    | Идентификатор сессии.        |
| `@ViewID`      | `string`                              | `0..1`    | Идентификатор представления. |
| `@PatternName` | `string`                              | `0..1`    |                              |
| `@DoCommit`    | `boolean` (формат зависит от сервера) | `0..1`    |                              |

<a name="xml-viewprintpatterncolumnsget"></a>

### `ViewPrintPatternColumnsGet`

```xml
<ViewPrintPatternColumnsGet SessionID="session-id" ViewID="view-id" PatternName="text"/>
```

Возвращает колонки шаблона печати.

Отдельного типа в библиотеке нет.

| XML            | Тип XML  | Кратность | Назначение / формат          |
| -------------- | -------- | :-------: | ---------------------------- |
| `@SessionID`   | `string` | `0..1`    | Идентификатор сессии.        |
| `@ViewID`      | `string` | `0..1`    | Идентификатор представления. |
| `@PatternName` | `string` | `0..1`    |                              |

<a name="xml-printpatterncolumns"></a>

### `PrintPatternColumns`

```xml
<PrintPatternColumns>
  <PrintPatternColumn><!-- структура: PrintPatternColumn --></PrintPatternColumn>
</PrintPatternColumns>
```

Отдельного типа в библиотеке нет.

| XML                  | Тип XML                                         | Кратность | Назначение / формат |
| -------------------- | ----------------------------------------------- | :-------: | ------------------- |
| `PrintPatternColumn` | [`PrintPatternColumn`](#xml-printpatterncolumn) | `0..*`    |                     |

<a name="xml-viewprintpatterndelete"></a>

### `ViewPrintPatternDelete`

```xml
<ViewPrintPatternDelete
  SessionID="session-id" ViewID="view-id" PatternName="text" DoCommit="true"/>
```

Удаляет шаблон печати представления.

Отдельного типа в библиотеке нет.

| XML            | Тип XML                               | Кратность | Назначение / формат          |
| -------------- | ------------------------------------- | :-------: | ---------------------------- |
| `@SessionID`   | `string`                              | `0..1`    | Идентификатор сессии.        |
| `@ViewID`      | `string`                              | `0..1`    | Идентификатор представления. |
| `@PatternName` | `string`                              | `0..1`    |                              |
| `@DoCommit`    | `boolean` (формат зависит от сервера) | `0..1`    |                              |

<a name="xml-viewprintpatternupdate"></a>

### `ViewPrintPatternUpdate`

```xml
<ViewPrintPatternUpdate
  SessionID="session-id" ViewID="view-id" PatternName="text" Header="text"
  FontName="text" OutFile="text" Keys="text" Delimiter="text" Quote="text" Page="text"
  DoCommit="true">
  <PrintPatternColumn><!-- структура: PrintPatternColumn --></PrintPatternColumn>
</ViewPrintPatternUpdate>
```

Обновляет шаблон печати представления.

Отдельного типа в библиотеке нет.

| XML                  | Тип XML                                         | Кратность | Назначение / формат          |
| -------------------- | ----------------------------------------------- | :-------: | ---------------------------- |
| `@SessionID`         | `string`                                        | `0..1`    | Идентификатор сессии.        |
| `@ViewID`            | `string`                                        | `0..1`    | Идентификатор представления. |
| `@PatternName`       | `string`                                        | `0..1`    |                              |
| `@Header`            | `string`                                        | `0..1`    |                              |
| `@FontName`          | `string`                                        | `0..1`    |                              |
| `@OutFile`           | `string`                                        | `0..1`    |                              |
| `@Keys`              | `string`                                        | `0..1`    |                              |
| `@Delimiter`         | `string`                                        | `0..1`    |                              |
| `@Quote`             | `string`                                        | `0..1`    |                              |
| `@Page`              | `string`                                        | `0..1`    |                              |
| `@DoCommit`          | `boolean` (формат зависит от сервера)           | `0..1`    |                              |
| `PrintPatternColumn` | [`PrintPatternColumn`](#xml-printpatterncolumn) | `0..*`    |                              |

<a name="xml-viewprintpatternsget"></a>

### `ViewPrintPatternsGet`

```xml
<ViewPrintPatternsGet SessionID="session-id" ViewID="view-id"/>
```

Возвращает шаблоны печати представления.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат          |
| ------------ | -------- | :-------: | ---------------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии.        |
| `@ViewID`    | `string` | `0..1`    | Идентификатор представления. |

<a name="xml-printpatterns"></a>

### `PrintPatterns`

```xml
<PrintPatterns>
  <PrintPattern><!-- структура: PrintPattern --></PrintPattern>
</PrintPatterns>
```

Отдельного типа в библиотеке нет.

| XML            | Тип XML                             | Кратность | Назначение / формат |
| -------------- | ----------------------------------- | :-------: | ------------------- |
| `PrintPattern` | [`PrintPattern`](#xml-printpattern) | `0..*`    |                     |

<a name="xml-viewprintinglog"></a>

### `ViewPrintingLog`

```xml
<ViewPrintingLog
  SessionID="session-id" ViewShortName="text" Hint="text" RowsLimit="text"
  OrderBy="text" ClassID="class-id" UseArchiveView="true"
  AllowTimestampMilliseconds="true" ExportType="text" ExportPath="text">
  <CollectionFilter><!-- структура: CollectionFilter --></CollectionFilter>
  <ObjectFilter><!-- структура: ObjectFilter --></ObjectFilter>
  <ClassFilter>
    <ClassInfo><!-- структура: ClassInfo --></ClassInfo>
  </ClassFilter>
  <DependencyFilter><!-- структура: DependencyFilter --></DependencyFilter>
  <DynamicFilter><!-- структура: DynamicFilter --></DynamicFilter>
  <DynamicFilterBind><!-- структура: DynamicFilterBind --></DynamicFilterBind>
  <UserFilter><!-- структура: UserFilter --></UserFilter>
  <AdditionalFilter><!-- структура: AdditionalFilter --></AdditionalFilter>
  <AdditionalFilterBind><!-- структура: AdditionalFilterBind --></AdditionalFilterBind>
  <HierarchyFilter><!-- структура: HierarchyFilter --></HierarchyFilter>
  <ReferencingFilter><!-- структура: ReferencingFilter --></ReferencingFilter>
  <ArbitraryFilter><!-- структура: ArbitraryFilter --></ArbitraryFilter>
  <ArbitraryFilterBind><!-- структура: ArbitraryFilterBind --></ArbitraryFilterBind>
  <ObjectsCheckFilter>
    <Object><!-- структура: Object (объект в фильтре) --></Object>
  </ObjectsCheckFilter>
</ViewPrintingLog>
```

Записывает событие печати представления.

Отдельного типа в библиотеке нет.

| XML                           | Тип XML                                                     | Кратность | Назначение / формат                 |
| ----------------------------- | ----------------------------------------------------------- | :-------: | ----------------------------------- |
| `@SessionID`                  | `string`                                                    | `0..1`    | Идентификатор сессии.               |
| `CollectionFilter`            | [`CollectionFilter`](#xml-collectionfilter)                 | `0..1`    |                                     |
| `ObjectFilter`                | [`ObjectFilter`](#xml-objectfilter)                         | `0..1`    |                                     |
| `ClassFilter`                 | [`ClassFilter`](#xml-classfilter)                           | `0..1`    |                                     |
| `ClassFilter/ClassInfo`       | [`ClassInfo`](classes-and-types.md#xml-classinfo)           | `0..*`    |                                     |
| `DependencyFilter`            | [`DependencyFilter`](#xml-dependencyfilter)                 | `0..1`    |                                     |
| `DynamicFilter`               | [`DynamicFilter`](#xml-dynamicfilter)                       | `0..1`    |                                     |
| `DynamicFilterBind`           | [`DynamicFilterBind`](#xml-dynamicfilterbind)               | `0..1`    |                                     |
| `UserFilter`                  | [`UserFilter`](#xml-userfilter)                             | `0..1`    |                                     |
| `AdditionalFilter`            | [`AdditionalFilter`](#xml-additionalfilter)                 | `0..1`    |                                     |
| `AdditionalFilterBind`        | [`AdditionalFilterBind`](#xml-additionalfilterbind)         | `0..1`    |                                     |
| `HierarchyFilter`             | [`HierarchyFilter`](#xml-hierarchyfilter)                   | `0..1`    |                                     |
| `ReferencingFilter`           | [`ReferencingFilter`](#xml-referencingfilter)               | `0..1`    |                                     |
| `ArbitraryFilter`             | [`ArbitraryFilter`](#xml-arbitraryfilter)                   | `0..1`    |                                     |
| `ArbitraryFilterBind`         | [`ArbitraryFilterBind`](#xml-arbitraryfilterbind)           | `0..1`    |                                     |
| `ObjectsCheckFilter`          | контейнер                                                   | `0..1`    |                                     |
| `ObjectsCheckFilter/Object`   | [`Object` (объект в фильтре)](#xml-object-объект-в-фильтре) | `0..*`    |                                     |
| `@ViewShortName`              | `string`                                                    | `0..1`    | Короткое имя представления.         |
| `@Hint`                       | `string`                                                    | `0..1`    |                                     |
| `@RowsLimit`                  | `string`                                                    | `0..1`    |                                     |
| `@OrderBy`                    | `string`                                                    | `0..1`    |                                     |
| `@ClassID`                    | `string`                                                    | `0..1`    | Идентификатор класса.               |
| `@UseArchiveView`             | `boolean` (формат зависит от сервера)                       | `0..1`    | Запрашивает архивное представление. |
| `@AllowTimestampMilliseconds` | `boolean` (формат зависит от сервера)                       | `0..1`    |                                     |
| `@ExportType`                 | `string`                                                    | `0..1`    |                                     |
| `@ExportPath`                 | `string`                                                    | `0..1`    |                                     |

<a name="xml-viewshortinfoget"></a>

### `ViewShortInfoGet`

```xml
<ViewShortInfoGet SessionID="session-id" ViewID="view-id"/>
```

Возвращает краткие сведения о представлении.

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат          |
| ------------ | -------- | :-------: | ---------------------------- |
| `@SessionID` | `string` | `0..1`    | Идентификатор сессии.        |
| `@ViewID`    | `string` | `0..1`    | Идентификатор представления. |

<a name="xml-viewshortinfo"></a>

### `ViewShortInfo`

```xml
<ViewShortInfo Name="text" ShortName="text"/>
```

Отдельного типа в библиотеке нет.

| XML          | Тип XML  | Кратность | Назначение / формат                                |
| ------------ | -------- | :-------: | -------------------------------------------------- |
| `@Name`      | `string` | `1`       | Если значение не задано, передаётся пустая строка. |
| `@ShortName` | `string` | `1`       | Если значение не задано, передаётся пустая строка. |

<a name="xml-and"></a>

### `AND`

```xml
<AND>
  <SimpleFilter><!-- структура: SimpleFilter (фильтр представления) --></SimpleFilter>
  <CaseInsensitiveFilter><!-- структура: CaseInsensitiveFilter --></CaseInsensitiveFilter>
  <RoundFilter><!-- структура: RoundFilter --></RoundFilter>
  <DateFilter><!-- структура: DateFilter --></DateFilter>
  <OR><!-- структура: OR --></OR>
  <AND><!-- структура: AND --></AND>
</AND>
```

Группа условий, объединённых логическим И.

[`xml.Filter`](../../src/xml/requests.ts). Объединённый тип фильтра для представления.

```ts
export type Filter =
  | { AND: Filter | Filter[] }
  | { OR: Filter | Filter[] }
  | { SimpleFilter: SimpleFilter }
  | { CaseInsensitiveFilter: CaseInsensitiveFilter };
```

В `xml.Filter` ветка `AND` содержит `Filter | Filter[]`. В параметрах
публичных методов ей соответствует `and: models.Filter[]`.

| XML                     | Тип XML                                                                         | Тип в Typescript               | Кратность | Назначение / формат |
| ----------------------- | ------------------------------------------------------------------------------- | ------------------------------ | :-------: | ------------------- |
| `SimpleFilter`          | [`SimpleFilter` (фильтр представления)](#xml-simplefilter-фильтр-представления) | `models.SimpleFilter`          | `0..*`    |                     |
| `CaseInsensitiveFilter` | [`CaseInsensitiveFilter`](#xml-caseinsensitivefilter)                           | `models.CaseInsensitiveFilter` | `0..*`    |                     |
| `RoundFilter`           | [`RoundFilter`](#xml-roundfilter)                                               | —                              | `0..*`    |                     |
| `DateFilter`            | [`DateFilter`](#xml-datefilter)                                                 | —                              | `0..*`    |                     |
| `OR`                    | [`OR`](#xml-or)                                                                 | `models.Filter[]`              | `0..*`    |                     |
| `AND`                   | [`AND`](#xml-and)                                                               | `models.Filter[]`              | `0..*`    |                     |

<a name="xml-additionalfilter"></a>

### `AdditionalFilter`

```xml
<AdditionalFilter Clause="text"/>
```

Отдельного типа в библиотеке нет.

| XML       | Тип XML  | Кратность | Назначение / формат |
| --------- | -------- | :-------: | ------------------- |
| `@Clause` | `string` | `0..1`    |                     |

<a name="xml-additionalfilterbind"></a>

### `AdditionalFilterBind`

```xml
<AdditionalFilterBind Clause="text" Quals="text">
  <Parameter><!-- структура: Parameter --></Parameter>
</AdditionalFilterBind>
```

[`xml.AdditionalFilterBind`](../../src/xml/requests.ts). Дополнительная привязка фильтра для представления.

```ts
export interface AdditionalFilterBind {
  "@Clause": string;
}
```

| XML         | Тип XML                       | Тип в Typescript | Кратность | Назначение / формат |
| ----------- | ----------------------------- | ---------------- | :-------: | ------------------- |
| `@Clause`   | `string`                      | `string`         | `0..1`    | Условие фильтрации (SQL-подобное выражение). |
| `@Quals`    | `string`                      | —                | `0..1`    |                     |
| `Parameter` | [`Parameter`](#xml-parameter) | —                | `0..*`    |                     |

<a name="xml-arbitraryfilter"></a>

### `ArbitraryFilter`

```xml
<ArbitraryFilter Clause="text"/>
```

Отдельного типа в библиотеке нет.

| XML       | Тип XML  | Кратность | Назначение / формат |
| --------- | -------- | :-------: | ------------------- |
| `@Clause` | `string` | `0..1`    |                     |

<a name="xml-arbitraryfilterbind"></a>

### `ArbitraryFilterBind`

```xml
<ArbitraryFilterBind Clause="text" Quals="text">
  <Parameter><!-- структура: Parameter --></Parameter>
</ArbitraryFilterBind>
```

Отдельного типа в библиотеке нет.

| XML         | Тип XML                       | Кратность | Назначение / формат |
| ----------- | ----------------------------- | :-------: | ------------------- |
| `@Clause`   | `string`                      | `0..1`    |                     |
| `@Quals`    | `string`                      | `0..1`    |                     |
| `Parameter` | [`Parameter`](#xml-parameter) | `0..*`    |                     |

<a name="xml-caseinsensitivefilter"></a>

### `CaseInsensitiveFilter`

```xml
<CaseInsensitiveFilter ColumnName="text" Operator="text" Value="text"/>
```

[`xml.CaseInsensitiveFilter`](../../src/xml/requests.ts). Регистронезависимый фильтр для представления.

```ts
export interface CaseInsensitiveFilter {
  "@ColumnName": string;
  "@Operator": string;
  "@Value"?: string;
}
```

| XML           | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат |
| ------------- | -------- | --------------------- | :-------: | ------------------- |
| `@ColumnName` | `string` | `string`              | `0..1`    | Имя колонки.        |
| `@Operator`   | `string` | `string`              | `0..1`    | Оператор сравнения. |
| `@Value`      | `string` | `string \| undefined` | `0..1`    | Значение для сравнения. |

<a name="xml-collectionfilter"></a>

### `CollectionFilter`

```xml
<CollectionFilter CollectionID="text" CollectionIDIsNULL="text"/>
```

[`xml.CollectionFilter`](../../src/xml/requests.ts). Фильтр по коллекции.

```ts
export interface CollectionFilter {
  "@CollectionID": string
}
```

| XML                   | Тип XML  | Тип в Typescript | Кратность | Назначение / формат      |
| --------------------- | -------- | ---------------- | :-------: | ------------------------ |
| `@CollectionID`       | `string` | `string`         | `0..1`    | Идентификатор коллекции. |
| `@CollectionIDIsNULL` | `string` | —                | `0..1`    |                          |

<a name="xml-combofilter"></a>

### `ComboFilter`

```xml
<ComboFilter Clause="text" Quals="text">
  <Parameter><!-- структура: Parameter --></Parameter>
</ComboFilter>
```

Отдельного типа в библиотеке нет.

| XML         | Тип XML                       | Кратность | Назначение / формат |
| ----------- | ----------------------------- | :-------: | ------------------- |
| `@Clause`   | `string`                      | `0..1`    |                     |
| `@Quals`    | `string`                      | `0..1`    |                     |
| `Parameter` | [`Parameter`](#xml-parameter) | `0..*`    |                     |

<a name="xml-datefilter"></a>

### `DateFilter`

```xml
<DateFilter ColumnName="text" Operator="text" Value="text" Format="text"/>
```

Отдельного типа в библиотеке нет.

| XML           | Тип XML  | Кратность | Назначение / формат |
| ------------- | -------- | :-------: | ------------------- |
| `@ColumnName` | `string` | `0..1`    | Имя колонки.        |
| `@Operator`   | `string` | `0..1`    |                     |
| `@Value`      | `string` | `0..1`    |                     |
| `@Format`     | `string` | `0..1`    |                     |

<a name="xml-dependencyfilter"></a>

### `DependencyFilter`

```xml
<DependencyFilter Clause="text" Quals="text">
  <Parameter><!-- структура: Parameter --></Parameter>
</DependencyFilter>
```

Отдельного типа в библиотеке нет.

| XML         | Тип XML                       | Кратность | Назначение / формат |
| ----------- | ----------------------------- | :-------: | ------------------- |
| `@Clause`   | `string`                      | `0..1`    |                     |
| `@Quals`    | `string`                      | `0..1`    |                     |
| `Parameter` | [`Parameter`](#xml-parameter) | `0..*`    |                     |

<a name="xml-dynamicfilter"></a>

### `DynamicFilter`

```xml
<DynamicFilter Clause="text"/>
```

Отдельного типа в библиотеке нет.

| XML       | Тип XML  | Кратность | Назначение / формат |
| --------- | -------- | :-------: | ------------------- |
| `@Clause` | `string` | `0..1`    |                     |

<a name="xml-dynamicfilterbind"></a>

### `DynamicFilterBind`

```xml
<DynamicFilterBind Clause="text" Quals="text">
  <Parameter><!-- структура: Parameter --></Parameter>
</DynamicFilterBind>
```

Отдельного типа в библиотеке нет.

| XML         | Тип XML                       | Кратность | Назначение / формат |
| ----------- | ----------------------------- | :-------: | ------------------- |
| `@Clause`   | `string`                      | `0..1`    |                     |
| `@Quals`    | `string`                      | `0..1`    |                     |
| `Parameter` | [`Parameter`](#xml-parameter) | `0..*`    |                     |

<a name="xml-hierarchyfilter"></a>

### `HierarchyFilter`

```xml
<HierarchyFilter
  HierarchyLevel="text" HierarchyFilter="text" HierarchyLevelIsNULL="text"/>
```

Отдельного типа в библиотеке нет.

| XML                     | Тип XML  | Кратность | Назначение / формат |
| ----------------------- | -------- | :-------: | ------------------- |
| `@HierarchyLevel`       | `string` | `0..1`    |                     |
| `@HierarchyFilter`      | `string` | `0..1`    |                     |
| `@HierarchyLevelIsNULL` | `string` | `0..1`    |                     |

<a name="xml-or"></a>

### `OR`

```xml
<OR>
  <SimpleFilter><!-- структура: SimpleFilter (фильтр представления) --></SimpleFilter>
  <CaseInsensitiveFilter><!-- структура: CaseInsensitiveFilter --></CaseInsensitiveFilter>
  <RoundFilter><!-- структура: RoundFilter --></RoundFilter>
  <DateFilter><!-- структура: DateFilter --></DateFilter>
  <OR><!-- структура: OR --></OR>
  <AND><!-- структура: AND --></AND>
</OR>
```

Группа условий, объединённых логическим ИЛИ.

В [`xml.Filter`](#xml-and) ветка `OR` содержит `Filter | Filter[]`.

В параметрах публичных методов ей соответствует `or: models.Filter[]`.

| XML                     | Тип XML                                                                         | Тип в Typescript               | Кратность | Назначение / формат |
| ----------------------- | ------------------------------------------------------------------------------- | ------------------------------ | :-------: | ------------------- |
| `SimpleFilter`          | [`SimpleFilter` (фильтр представления)](#xml-simplefilter-фильтр-представления) | `models.SimpleFilter`          | `0..*`    |                     |
| `CaseInsensitiveFilter` | [`CaseInsensitiveFilter`](#xml-caseinsensitivefilter)                           | `models.CaseInsensitiveFilter` | `0..*`    |                     |
| `RoundFilter`           | [`RoundFilter`](#xml-roundfilter)                                               | —                              | `0..*`    |                     |
| `DateFilter`            | [`DateFilter`](#xml-datefilter)                                                 | —                              | `0..*`    |                     |
| `OR`                    | [`OR`](#xml-or)                                                                 | `models.Filter[]`              | `0..*`    |                     |
| `AND`                   | [`AND`](#xml-and)                                                               | `models.Filter[]`              | `0..*`    |                     |

<a name="xml-objectfilter"></a>

### `ObjectFilter`

```xml
<ObjectFilter ObjectID="object-id"/>
```

[`xml.ObjectFilter`](../../src/xml/requests.ts). Фильтр по идентификатору экземпляра.

```ts
export interface ObjectFilter {
  "@ObjectID": string;
}
```

| XML         | Тип XML  | Тип в Typescript | Кратность | Назначение / формат    |
| ----------- | -------- | ---------------- | :-------: | ---------------------- |
| `@ObjectID` | `string` | `string`         | `0..1`    | Идентификатор объекта. |

<a name="xml-object-объект-в-фильтре"></a>

### `Object` (объект в фильтре)

```xml
<Object ID="text"/>
```

Отдельного типа в библиотеке нет.

| XML   | Тип XML  | Кратность | Назначение / формат |
| ----- | -------- | :-------: | ------------------- |
| `@ID` | `string` | `0..1`    |                     |

<a name="xml-parameter"></a>

### `Parameter`

```xml
<Parameter Name="text" Value="text" Type="text" IsNvarchar="true"/>
```

Отдельного типа в библиотеке нет.

| XML           | Тип XML                               | Кратность | Назначение / формат |
| ------------- | ------------------------------------- | :-------: | ------------------- |
| `@Name`       | `string`                              | `0..1`    |                     |
| `@Value`      | `string`                              | `0..1`    |                     |
| `@Type`       | `string`                              | `0..1`    |                     |
| `@IsNvarchar` | `boolean` (формат зависит от сервера) | `0..1`    |                     |

<a name="xml-referencingcolumn"></a>

### `ReferencingColumn`

```xml
<ReferencingColumn Name="text"/>
```

Отдельного типа в библиотеке нет.

| XML     | Тип XML  | Кратность | Назначение / формат |
| ------- | -------- | :-------: | ------------------- |
| `@Name` | `string` | `0..1`    |                     |

<a name="xml-referencingfilter"></a>

### `ReferencingFilter`

```xml
<ReferencingFilter ReferencingObjectID="text">
  <ReferencingColumn><!-- структура: ReferencingColumn --></ReferencingColumn>
</ReferencingFilter>
```

Отдельного типа в библиотеке нет.

| XML                    | Тип XML                                       | Кратность | Назначение / формат |
| ---------------------- | --------------------------------------------- | :-------: | ------------------- |
| `@ReferencingObjectID` | `string`                                      | `0..1`    |                     |
| `ReferencingColumn`    | [`ReferencingColumn`](#xml-referencingcolumn) | `0..*`    |                     |

<a name="xml-roundfilter"></a>

### `RoundFilter`

```xml
<RoundFilter ColumnName="text" Operator="text" Value="text" Precision="text"/>
```

Отдельного типа в библиотеке нет.

| XML           | Тип XML  | Кратность | Назначение / формат |
| ------------- | -------- | :-------: | ------------------- |
| `@ColumnName` | `string` | `0..1`    | Имя колонки.        |
| `@Operator`   | `string` | `0..1`    |                     |
| `@Value`      | `string` | `0..1`    |                     |
| `@Precision`  | `string` | `0..1`    |                     |

<a name="xml-simplefilter-фильтр-представления"></a>

### `SimpleFilter` (фильтр представления)

```xml
<SimpleFilter ColumnName="text" Operator="text" Value="text"/>
```

[`xml.SimpleFilter`](../../src/xml/requests.ts). Простой фильтр для представления.

```ts
export interface SimpleFilter {
  "@ColumnName": string;
  "@Operator": string;
  "@Value"?: string;
}
```

| XML           | Тип XML  | Тип в Typescript      | Кратность | Назначение / формат |
| ------------- | -------- | --------------------- | :-------: | ------------------- |
| `@ColumnName` | `string` | `string`              | `0..1`    | Имя колонки.        |
| `@Operator`   | `string` | `string`              | `0..1`    | Оператор сравнения, например `=` или `LIKE`. |
| `@Value`      | `string` | `string \| undefined` | `0..1`    | Значение для сравнения. |

<a name="xml-userfilter"></a>

### `UserFilter`

```xml
<UserFilter ExtraFilter="text">
  <OR><!-- структура: OR --></OR>
  <AND><!-- структура: AND --></AND>
</UserFilter>
```

[`xml.UserFilter`](../../src/xml/requests.ts). Пользовательский фильтр для представления.

```ts
export interface UserFilter {
  "@ExtraFilter"?: string;
  AND?: Filter | Filter[];
  OR?: Filter | Filter[];
}
```

| XML            | Тип XML           | Тип в Typescript                  | Кратность | Назначение / формат |
| -------------- | ----------------- | --------------------------------- | :-------: | ------------------- |
| `@ExtraFilter` | `string`          | `string \| undefined`             | `0..1`    | Дополнительное условие фильтрации. |
| `OR`           | [`OR`](#xml-or)   | `models.Filter[] \| undefined`    | `0..1`    | Условия, объединённые логическим `OR`. |
| `AND`          | [`AND`](#xml-and) | `models.Filter[] \| undefined`    | `0..1`    | Условия, объединённые логическим `AND`. |

<a name="xml-classfilter"></a>

### `ClassFilter`

```xml
<ClassFilter>
  <ClassInfo ClassID="class-id"/>
</ClassFilter>
```

Фильтр по классам. В протоколе контейнер может содержать несколько элементов `ClassInfo`.

[`xml.ClassFilter`](../../src/xml/requests.ts)

```ts
export interface ClassFilter {
  ClassInfo?: ClassInfo
}
```

| XML         | Тип XML                                           | Тип в Typescript         | Кратность | Назначение / формат                        |
| ----------- | ------------------------------------------------- | ------------------------ | :-------: | ------------------------------------------ |
| `ClassInfo` | [`ClassInfo`](classes-and-types.md#xml-classinfo) | `string`                 | `0..*`    | Классы, по которым выполняется фильтрация. |
