# XML-протокол сервера приложений

## Содержание

- [Формат запросов и ответов](#формат-запросов-и-ответов)
- [HTTP-адаптер](#http-адаптер)
- [Пакетный запрос](#пакетный-запрос)
- [Ошибки и потоковые ответы](#ошибки-и-потоковые-ответы)
- [Поддержка XML-протокола в TypeScript](#поддержка-xml-протокола-в-typescript)
- [Команды](#команды)
- [Общие XML-структуры](protocol/xml-structures.md)
- [Вспомогательные типы TypeScript](protocol/typescript-types.md)

## Формат запросов и ответов

Клиент TypeScript отправляет `POST` с заголовком `Content-Type: text/xml; charset=utf-8`.
Сервер отвечает с типом `text/xml`. Клиент строит URL запроса относительно `baseUrl`,
например `new Client("https://example.com/platform2mca/")` обращается к
`https://example.com/platform2mca/api`. Если базовый URL содержит путь, завершите его `/`.

Сервер выполняет только первую команду в `<Request>`. В `<CompositeRequest>`
он обрабатывает вложенные `<Request>` по порядку.

Значения в примерах условные. Кратность в таблицах показывает, сколько раз
элемент или атрибут может встречаться в XML. Команда может требовать значения,
которые XML позволяет опустить. Если в примере внутри элемента стоит
комментарий, описание структуры можно найти в таблице.

Пометка «формат зависит от сервера» у логического поля означает, что его
представление в XML зависит от настроек сервера.

В колонке «Тип в Typescript» указан тип аргумента, возвращаемого значения или
соответствующего поля публичного API `Client`. `undefined` обозначает
необязательное или отсутствующее значение. Прочерк означает, что у поля нет
соответствия в публичном API или что команда не реализована в `Client`.
Для общих XML-структур тип может зависеть от команды.

Типы модуля [`xml`](../src/xml/index.ts) описывают объекты XML-парсера и
сериализатора. Публичные методы [`Client`](../src/client.ts) принимают
аргументы и возвращают значения в форме, удобной для TypeScript: например,
`sessionInit()` возвращает `Promise<models.SessionInfo>` с полем `sessionId`
вместо XML-атрибута `@ID`. Модели доступны через [`models`](../src/models/index.ts).

## HTTP-адаптер

Вторым аргументом `Client` можно передать свой [`HttpAdapter`](../src/http-adapter.ts).

| Метод адаптера             | Запрос                               | Поля результата                                                                 |
| -------------------------- | ------------------------------------ | ------------------------------------------------------------------------------- |
| `authbasic(url, headers?)` | `GET` на `authbasic`                 | `HttpAuthBasicResponse`: HTTP-код `status` и текст статуса `statusText`.        |
| `api(url, body, headers?)` | `POST` на `api`; `body` содержит XML | `HttpApiResponse`: `status`, `statusText` и `body` с XML-ответом в виде строки. |

Оба метода получают полный `url` и необязательные заголовки `headers`.
Клиент передаёт заголовок `Authorization` для Basic-аутентификации и
`Content-Type` для XML-запроса.

По умолчанию клиент использует [`FetchHttpAdapter`](../src/fetch-http-adapter.ts).
Адаптер отправляет запросы с `credentials: "include"`. Вне браузера он
хранит cookies в `CookieJar` из `tough-cookie` через `fetch-cookie`. Можно
передать свой `cookieJar`; без него адаптер создаёт новый. Если передать
`fetchImpl`, адаптер использует его напрямую.

## Пакетный запрос

**Запрос**

```xml
<CompositeRequest>
  <Request>
    <ProtocolInfoGet/>
  </Request>
</CompositeRequest>
```

**Ответ**

```xml
<CompositeResponse>
  <Response>
    <!-- результат команды -->
  </Response>
</CompositeResponse>
```

Оболочки: [`Request`](protocol/xml-structures.md#xml-request), [`Response`](protocol/xml-structures.md#xml-response-результат-команды), [`CompositeRequest`](protocol/xml-structures.md#xml-compositerequest), [`CompositeResponse`](protocol/xml-structures.md#xml-compositeresponse).

## Ошибки и потоковые ответы

Сервер помещает [`Error`](protocol/xml-structures.md#xml-error) и [`NotFound`](protocol/xml-structures.md#xml-notfound) внутрь `<Response>`.
Обычный HTTP-статус ответа: `200`. Если сервер не может разобрать XML запроса,
он возвращает HTTP `406` с текстом `Invalid request`. При специальной ошибке
приложения сервер возвращает HTTP `500` с [XML-описанием ошибки](protocol/xml-structures.md#xml-response-ошибка-http-500).

| Ошибка клиента            | Когда возникает                                                                                                 |
| ------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `HttpError`               | HTTP-статус вне диапазона 200–299. Поле `code` содержит статус, `url` — адрес запроса.                          |
| `ApiError`                | В `<Response>` есть `<Error>`. Сообщение берётся из `Error/@Text`, поле `details` — из `ServerErrorInfo/@Text`. |
| `XmlSerializeError`       | Не удалось подготовить или сериализовать запрос.                                                                |
| `XmlDeserializeError`     | Не удалось разобрать XML или в нём нет `<Response>`.                                                            |
| `UnexpectedResponseError` | В `<Response>` нет тега, ожидаемого методом. Поле `actual` содержит исходное тело ответа.                       |

[`StreamData`](protocol/xml-structures.md#xml-streamdata) содержит URL для отдельного запроса. При потоковой
выдаче представления сервер помещает [`<Row>`](protocol/views.md#xml-row) внутрь [`<Rows>`](protocol/views.md#xml-rows)
или [`<ViewData>`](protocol/views.md#xml-viewdata). Динамические имена колонок сервер записывает
в полях строки.

## Поддержка XML-протокола в TypeScript

Таблицы поддержки находятся в разделах [групп команд](#команды).
Оболочки, ошибки и потоковые ответы описаны в разделе
[«Общие XML-структуры»](protocol/xml-structures.md#поддержка-в-typescript-оболочки-ошибки-и-потоковые-варианты).

- ✅ У `Client` есть метод для описанного сценария.
- ⚠️ Метод есть, но поддерживает только часть описанных полей или вариантов.
- ❌ Для команды нет публичного метода `Client`.

Колонка «Результат `Client`» показывает тип значения после `await`, включая
`void` для методов без возвращаемого значения. Прочерк означает, что у команды
нет публичного метода `Client`. Формат ответа сервера указан в колонке
«Успешный ответ XML».
Статусы описывают реализацию библиотеки; совместимость с конкретной версией
сервера зависит от используемых команд и ответов.

Команды с сессией принимают `sessionId` первым аргументом. Например:

```ts
import { Client } from "as2mca-api";

const client = new Client("https://example.com/platform2mca/");
const protocolVersion = await client.protocolInfoGet();

await client.authbasic(username, password);
const { sessionId } = await client.sessionInit();
try {
  const user = await client.userInfoGet(sessionId);
  console.log(protocolVersion, user.shortName);
} finally {
  await client.sessionDeinit(sessionId);
}
```

Подставьте свои `username` и `password`. Другие сценарии есть в [примерах](../examples).

## Команды

- [Контекстная информация](protocol/context-information.md)
- [Классы, типы и справочники](protocol/classes-and-types.md)
- [Электронные документы](protocol/electronic-documents.md)
- [Встроенное взаимодействие](protocol/embedded-interaction.md)
- [Файлы и каталоги](protocol/files-and-directories.md)
- [Формы](protocol/forms.md)
- [Лицензирование](protocol/licensing.md)
- [Методы](protocol/methods.md)
- [Подключение и прочие операции](protocol/connection.md)
- [Объекты](protocol/objects.md)
- [Удалённые вызовы](protocol/remote-calls.md)
- [Отчёты](protocol/reports.md)
- [Системные операции](protocol/system.md)
- [Пользователи](protocol/users.md)
- [Представления](protocol/views.md)
