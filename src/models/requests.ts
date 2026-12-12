import type { ControlState } from "./responses";

//======================================================================================================================
// Сессия и информация о пользователе
//======================================================================================================================

/**
 * Установка информации о сетевом окружении клиента.
 * @category model
 */
export interface NetworkInformationSet {
  /** Hostname устройства пользователя. */
  clientName: string;
  /** Локальный IP‑адрес. */
  clientIP: string;
  /** Имя пользователя ОС (например, из `whoami`). */
  clientUser: string;
  /** Название клиентского приложения (например, "ЦФТ - Навигатор 6.0"). */
  moduleName: string;
}

/**
 * Установка MAC и IP адресов клиента.
 * @category model
 */
export interface SystemNetAddressSet {
  /** MAC‑адрес устройства (например, "aabbccddeeff"). */
  MACAddress: string;
  /** Локальный IP‑адрес. */
  IPAddress: string;
}

//======================================================================================================================
// Операции
//======================================================================================================================

/**
 * Запрос вызова блока `Validate` операции (по умолчанию, при открытии формы).
 * @category model
 */
export interface MethodValidateDefault {
  /** Идентификатор операции. */
  methodId: string;
  /** Значение переменной P_INFO. */
  info?: string;
  /** Флаг подтверждения транзакции. */
  doCommit?: boolean;
  /** Идентификаторы объектов. В XML клиент передаёт их через запятую. */
  objectId?: string[];
  /** Короткое имя ТБП. */
  classId: string;
  /** Уровень отладки. */
  debugLevel?: number;
  /** Вызывается ли операция из другой операции. */
  isCalledFromAnotherMethod?: boolean;
  /** Флаг только для чтения. */
  readOnly?: boolean;
  /** Идентификатор ТБП для блокировки (опционально). */
  lockObjectClassId?: string;
  /** Получать ли отладочный текст. */
  getDebugText?: boolean;
  /** Оптимизированные обновления грида. */
  optimizedGridUpdates?: boolean;
}

/**
 * Запрос на вызов блока `Validate` операции при событии элемента формы.
 * @category model
 */
export interface MethodValidate {
  /** Идентификатор операции. */
  methodId: string;
  /** Тип события валидации. Поддерживается `VALIDATE`. */
  type?: ValidateType;
  /** Значение переменной P_INFO. */
  info: string;
  /** Флаг подтверждения транзакции. */
  doCommit?: boolean;
  /** Получать ли отладочный текст. */
  getDebugText?: boolean;
  /** Оптимизированные обновления грида. */
  optimizedGridUpdates?: boolean;
  /** Состояния элементов управления (может быть один или несколько). */
  controlsStates?: ControlState[];
  /** Параметры PLP-вызовов (может быть один или несколько). */
  plpCallParameters?: PLPCallParameter[];
}

/**
 * Тип события в запросе `MethodValidate`.
 * @category model
 */
export type ValidateType = "VALIDATE";

/**
 * Константа для PLP-вызова.
 * @category model
 */
export interface PLPConstant {
  /** Значение константы. */
  value: string;
}

/**
 * Переменная для PLP-вызова.
 * @category model
 */
export interface PLPVariable {
  /** Идентификатор операции. */
  methodId: string;
  /** Имя переменной. */
  name: string;
}

/**
 * Параметр для PLP-вызова.
 * @category model
 */
export interface PLPParameter {
  /** Идентификатор операции. */
  methodId: string;
  /** Имя параметра. */
  name: string;
}

/**
 * Объединённый тип сущности для PLP вызова.
 * @category model
 */
export type PLPEntity = { constant: PLPConstant } | { variable: PLPVariable } | { parameter: PLPParameter };

/**
 * Параметр PLP-вызова (источник и цель).
 * @category model
 */
export interface PLPCallParameter {
  /** Исходная сущность PLP. */
  source: PLPEntity[];
  /** Целевая сущность PLP. */
  target: PLPEntity[];
}

/**
 * Запрос на вызов блока `Execute` операции.
 * @category model
 */
export interface MethodExecute {
  /** Идентификатор операции. */
  methodId: string;
  /** Флаг подтверждения транзакции. */
  doCommit?: boolean;
  /** Оптимизированные обновления грида. */
  optimizedGridUpdates?: boolean;
  /** Состояния элементов управления (может быть один или несколько). */
  controlsStates?: ControlState[];
  /** Параметры PLP-вызовов (может быть один или несколько). */
  plpCallParameters?: PLPCallParameter[];
}

//======================================================================================================================
// Представления и данные
//======================================================================================================================

/**
 * Запрос данных представления с возможностью отмены.
 * @category model
 */
export interface ViewDataGetCancelable {
  /** Короткое имя представления. */
  viewShortName: string;
  /** Короткое имя ТБП. */
  classId: string;
  /** Подсказка для оптимизатора. По умолчанию `FIRST_ROWS`. */
  hint?: string;
  /** Разрешить миллисекунды в метках времени. По умолчанию `true`. */
  allowTimestampMilliseconds?: boolean;
  /** Максимальное число строк. По умолчанию 10. */
  rowsLimit?: number;
  /** Сортировка по колонке (опционально, например, `"C_2 ASC"`). */
  orderBy?: string;
  /** Фильтр по коллекции (опционально). */
  collectionFilter?: string;
  /** Фильтр по классу (опционально). */
  classFilter?: string;
  /** Дополнительный фильтр (опционально). */
  additionalFilterBindClause?: string;
  /** Фильтр по объекту (опционально). */
  objectIdFilter?: string;
  /** Дополнительный фильтр SQL (опционально). */
  extraFilter?: string;
  /** Дополнительные фильтры по колонкам (опционально). */
  userFilter?: UserFilter;
}


/**
 * Запрос на кол-во данных представления с возможностью отмены.
 * @category model
 */
export interface ViewDataCountGetCancelable {
  /** Короткое имя представления. */
  viewShortName: string;
  /** Короткое имя ТБП. */
  classId: string;
  /** Фильтр по коллекции (опционально). */
  collectionFilter?: string;
  /** Фильтр по классу (опционально). */
  classFilter?: string;
  /** Дополнительный фильтр (опционально). */
  additionalFilterBindClause?: string;
  /** Фильтр по объекту (опционально). */
  objectIdFilter?: string;
  /** Дополнительный фильтр SQL (опционально). */
  extraFilter?: string;
  /** Дополнительные фильтры по колонкам (опционально). */
  userFilter?: UserFilter;
}

/**
 * Пользовательский фильтр по колонкам представления.
 * @category model
 */
export type UserFilter = {
  /** Условия, которые должны выполняться одновременно. */
  and?: Filter[];
  /** Условия, из которых должно выполняться хотя бы одно. */
  or?: Filter[];
};

/**
 * Объединённый тип фильтра для представления.
 * @category model
 */
export type Filter =
  | { and: Filter[] }
  | { or: Filter[] }
  | { simpleFilter: SimpleFilter }
  | { caseInsensitiveFilter: CaseInsensitiveFilter };

/**
 * Простой фильтр для представления.
 * @category model
 */
export interface SimpleFilter {
  /** Имя колонки. */
  columnName: string;
  /** Оператор сравнения (например, "=", "LIKE"). */
  operator: string;
  /** Значение для сравнения (опционально). */
  value?: string;
}

/**
 * Регистронезависимый фильтр для представления.
 * @category model
 */
export interface CaseInsensitiveFilter {
  /** Имя колонки. */
  columnName: string;
  /** Оператор сравнения. */
  operator: string;
  /** Значение для сравнения (опционально). */
  value?: string;
}

//======================================================================================================================
// Блокировки
//======================================================================================================================

/**
 * Описание экземпляра для блокировки.
 * @category model
 */
export interface Object {
  /** Идентификатор экземпляра. */
  id: string;
  /** Короткое имя ТБП. */
  classId: string;
}
