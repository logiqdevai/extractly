
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Session
 * One row per login. The JWT carries the session id; logout revokes it.
 */
export type Session = $Result.DefaultSelection<Prisma.$SessionPayload>
/**
 * Model PasswordResetToken
 * 
 */
export type PasswordResetToken = $Result.DefaultSelection<Prisma.$PasswordResetTokenPayload>
/**
 * Model Template
 * 
 */
export type Template = $Result.DefaultSelection<Prisma.$TemplatePayload>
/**
 * Model TemplateColumn
 * 
 */
export type TemplateColumn = $Result.DefaultSelection<Prisma.$TemplateColumnPayload>
/**
 * Model Batch
 * A batch keeps a snapshot of its template's columns, so later template edits never change it.
 */
export type Batch = $Result.DefaultSelection<Prisma.$BatchPayload>
/**
 * Model Document
 * The job store for background processing: status + attempts + next_attempt_at drive the worker.
 */
export type Document = $Result.DefaultSelection<Prisma.$DocumentPayload>
/**
 * Model DocumentPage
 * 
 */
export type DocumentPage = $Result.DefaultSelection<Prisma.$DocumentPagePayload>
/**
 * Model ExtractedField
 * Current value for one template column of one document. ai_value keeps what the AI returned.
 */
export type ExtractedField = $Result.DefaultSelection<Prisma.$ExtractedFieldPayload>
/**
 * Model ExtractionRun
 * Every AI extraction is kept, so reprocessing never loses what was extracted before.
 */
export type ExtractionRun = $Result.DefaultSelection<Prisma.$ExtractionRunPayload>
/**
 * Model FieldChange
 * Audit trail of value changes (AI and user).
 */
export type FieldChange = $Result.DefaultSelection<Prisma.$FieldChangePayload>
/**
 * Model Export
 * An export is a snapshot of approved values; the Excel file is generated again on download.
 */
export type Export = $Result.DefaultSelection<Prisma.$ExportPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const AuthRole: {
  USER: 'USER',
  ADMIN: 'ADMIN',
  SUPER_ADMIN: 'SUPER_ADMIN',
  SUPPORT: 'SUPPORT'
};

export type AuthRole = (typeof AuthRole)[keyof typeof AuthRole]


export const ColumnType: {
  TEXT: 'TEXT',
  NUMBER: 'NUMBER',
  AMOUNT: 'AMOUNT',
  DATE: 'DATE',
  PERCENTAGE: 'PERCENTAGE'
};

export type ColumnType = (typeof ColumnType)[keyof typeof ColumnType]


export const ColumnSemantic: {
  GENERIC: 'GENERIC',
  DOCUMENT_DATE: 'DOCUMENT_DATE',
  DUE_DATE: 'DUE_DATE',
  INVOICE_NUMBER: 'INVOICE_NUMBER',
  SUPPLIER_NAME: 'SUPPLIER_NAME',
  SUPPLIER_VAT: 'SUPPLIER_VAT',
  CUSTOMER_NAME: 'CUSTOMER_NAME',
  CUSTOMER_VAT: 'CUSTOMER_VAT',
  NET_AMOUNT: 'NET_AMOUNT',
  VAT_AMOUNT: 'VAT_AMOUNT',
  TOTAL_AMOUNT: 'TOTAL_AMOUNT',
  VAT_RATE: 'VAT_RATE',
  CURRENCY: 'CURRENCY',
  DESCRIPTION: 'DESCRIPTION'
};

export type ColumnSemantic = (typeof ColumnSemantic)[keyof typeof ColumnSemantic]


export const DateFormat: {
  DD_MM_YYYY: 'DD_MM_YYYY',
  MM_DD_YYYY: 'MM_DD_YYYY',
  YYYY_MM_DD: 'YYYY_MM_DD'
};

export type DateFormat = (typeof DateFormat)[keyof typeof DateFormat]


export const DocumentStatus: {
  UPLOADED: 'UPLOADED',
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  NEEDS_REVIEW: 'NEEDS_REVIEW',
  FAILED: 'FAILED'
};

export type DocumentStatus = (typeof DocumentStatus)[keyof typeof DocumentStatus]


export const PageTextSource: {
  TEXT_LAYER: 'TEXT_LAYER',
  OCR: 'OCR',
  SPREADSHEET: 'SPREADSHEET'
};

export type PageTextSource = (typeof PageTextSource)[keyof typeof PageTextSource]


export const FieldChangeSource: {
  AI_EXTRACTION: 'AI_EXTRACTION',
  AI_REEXTRACTION: 'AI_REEXTRACTION',
  USER_EDIT: 'USER_EDIT'
};

export type FieldChangeSource = (typeof FieldChangeSource)[keyof typeof FieldChangeSource]

}

export type AuthRole = $Enums.AuthRole

export const AuthRole: typeof $Enums.AuthRole

export type ColumnType = $Enums.ColumnType

export const ColumnType: typeof $Enums.ColumnType

export type ColumnSemantic = $Enums.ColumnSemantic

export const ColumnSemantic: typeof $Enums.ColumnSemantic

export type DateFormat = $Enums.DateFormat

export const DateFormat: typeof $Enums.DateFormat

export type DocumentStatus = $Enums.DocumentStatus

export const DocumentStatus: typeof $Enums.DocumentStatus

export type PageTextSource = $Enums.PageTextSource

export const PageTextSource: typeof $Enums.PageTextSource

export type FieldChangeSource = $Enums.FieldChangeSource

export const FieldChangeSource: typeof $Enums.FieldChangeSource

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.session`: Exposes CRUD operations for the **Session** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sessions
    * const sessions = await prisma.session.findMany()
    * ```
    */
  get session(): Prisma.SessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.passwordResetToken`: Exposes CRUD operations for the **PasswordResetToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PasswordResetTokens
    * const passwordResetTokens = await prisma.passwordResetToken.findMany()
    * ```
    */
  get passwordResetToken(): Prisma.PasswordResetTokenDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.template`: Exposes CRUD operations for the **Template** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Templates
    * const templates = await prisma.template.findMany()
    * ```
    */
  get template(): Prisma.TemplateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.templateColumn`: Exposes CRUD operations for the **TemplateColumn** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TemplateColumns
    * const templateColumns = await prisma.templateColumn.findMany()
    * ```
    */
  get templateColumn(): Prisma.TemplateColumnDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.batch`: Exposes CRUD operations for the **Batch** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Batches
    * const batches = await prisma.batch.findMany()
    * ```
    */
  get batch(): Prisma.BatchDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.document`: Exposes CRUD operations for the **Document** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Documents
    * const documents = await prisma.document.findMany()
    * ```
    */
  get document(): Prisma.DocumentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.documentPage`: Exposes CRUD operations for the **DocumentPage** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DocumentPages
    * const documentPages = await prisma.documentPage.findMany()
    * ```
    */
  get documentPage(): Prisma.DocumentPageDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.extractedField`: Exposes CRUD operations for the **ExtractedField** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ExtractedFields
    * const extractedFields = await prisma.extractedField.findMany()
    * ```
    */
  get extractedField(): Prisma.ExtractedFieldDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.extractionRun`: Exposes CRUD operations for the **ExtractionRun** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ExtractionRuns
    * const extractionRuns = await prisma.extractionRun.findMany()
    * ```
    */
  get extractionRun(): Prisma.ExtractionRunDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.fieldChange`: Exposes CRUD operations for the **FieldChange** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FieldChanges
    * const fieldChanges = await prisma.fieldChange.findMany()
    * ```
    */
  get fieldChange(): Prisma.FieldChangeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.export`: Exposes CRUD operations for the **Export** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Exports
    * const exports = await prisma.export.findMany()
    * ```
    */
  get export(): Prisma.ExportDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.10.1
   * Query Engine version: d1b3f377ca835d73fd50954a5e22128b9ebdd6b8
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Session: 'Session',
    PasswordResetToken: 'PasswordResetToken',
    Template: 'Template',
    TemplateColumn: 'TemplateColumn',
    Batch: 'Batch',
    Document: 'Document',
    DocumentPage: 'DocumentPage',
    ExtractedField: 'ExtractedField',
    ExtractionRun: 'ExtractionRun',
    FieldChange: 'FieldChange',
    Export: 'Export'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "session" | "passwordResetToken" | "template" | "templateColumn" | "batch" | "document" | "documentPage" | "extractedField" | "extractionRun" | "fieldChange" | "export"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Session: {
        payload: Prisma.$SessionPayload<ExtArgs>
        fields: Prisma.SessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findFirst: {
            args: Prisma.SessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findMany: {
            args: Prisma.SessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          create: {
            args: Prisma.SessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          createMany: {
            args: Prisma.SessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          delete: {
            args: Prisma.SessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          update: {
            args: Prisma.SessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          deleteMany: {
            args: Prisma.SessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          upsert: {
            args: Prisma.SessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          aggregate: {
            args: Prisma.SessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSession>
          }
          groupBy: {
            args: Prisma.SessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SessionCountArgs<ExtArgs>
            result: $Utils.Optional<SessionCountAggregateOutputType> | number
          }
        }
      }
      PasswordResetToken: {
        payload: Prisma.$PasswordResetTokenPayload<ExtArgs>
        fields: Prisma.PasswordResetTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PasswordResetTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PasswordResetTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          findFirst: {
            args: Prisma.PasswordResetTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PasswordResetTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          findMany: {
            args: Prisma.PasswordResetTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>[]
          }
          create: {
            args: Prisma.PasswordResetTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          createMany: {
            args: Prisma.PasswordResetTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PasswordResetTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>[]
          }
          delete: {
            args: Prisma.PasswordResetTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          update: {
            args: Prisma.PasswordResetTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          deleteMany: {
            args: Prisma.PasswordResetTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PasswordResetTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PasswordResetTokenUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>[]
          }
          upsert: {
            args: Prisma.PasswordResetTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          aggregate: {
            args: Prisma.PasswordResetTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePasswordResetToken>
          }
          groupBy: {
            args: Prisma.PasswordResetTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<PasswordResetTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.PasswordResetTokenCountArgs<ExtArgs>
            result: $Utils.Optional<PasswordResetTokenCountAggregateOutputType> | number
          }
        }
      }
      Template: {
        payload: Prisma.$TemplatePayload<ExtArgs>
        fields: Prisma.TemplateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TemplateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TemplateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplatePayload>
          }
          findFirst: {
            args: Prisma.TemplateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TemplateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplatePayload>
          }
          findMany: {
            args: Prisma.TemplateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplatePayload>[]
          }
          create: {
            args: Prisma.TemplateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplatePayload>
          }
          createMany: {
            args: Prisma.TemplateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TemplateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplatePayload>[]
          }
          delete: {
            args: Prisma.TemplateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplatePayload>
          }
          update: {
            args: Prisma.TemplateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplatePayload>
          }
          deleteMany: {
            args: Prisma.TemplateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TemplateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TemplateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplatePayload>[]
          }
          upsert: {
            args: Prisma.TemplateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplatePayload>
          }
          aggregate: {
            args: Prisma.TemplateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTemplate>
          }
          groupBy: {
            args: Prisma.TemplateGroupByArgs<ExtArgs>
            result: $Utils.Optional<TemplateGroupByOutputType>[]
          }
          count: {
            args: Prisma.TemplateCountArgs<ExtArgs>
            result: $Utils.Optional<TemplateCountAggregateOutputType> | number
          }
        }
      }
      TemplateColumn: {
        payload: Prisma.$TemplateColumnPayload<ExtArgs>
        fields: Prisma.TemplateColumnFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TemplateColumnFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateColumnPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TemplateColumnFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateColumnPayload>
          }
          findFirst: {
            args: Prisma.TemplateColumnFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateColumnPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TemplateColumnFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateColumnPayload>
          }
          findMany: {
            args: Prisma.TemplateColumnFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateColumnPayload>[]
          }
          create: {
            args: Prisma.TemplateColumnCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateColumnPayload>
          }
          createMany: {
            args: Prisma.TemplateColumnCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TemplateColumnCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateColumnPayload>[]
          }
          delete: {
            args: Prisma.TemplateColumnDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateColumnPayload>
          }
          update: {
            args: Prisma.TemplateColumnUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateColumnPayload>
          }
          deleteMany: {
            args: Prisma.TemplateColumnDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TemplateColumnUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TemplateColumnUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateColumnPayload>[]
          }
          upsert: {
            args: Prisma.TemplateColumnUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TemplateColumnPayload>
          }
          aggregate: {
            args: Prisma.TemplateColumnAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTemplateColumn>
          }
          groupBy: {
            args: Prisma.TemplateColumnGroupByArgs<ExtArgs>
            result: $Utils.Optional<TemplateColumnGroupByOutputType>[]
          }
          count: {
            args: Prisma.TemplateColumnCountArgs<ExtArgs>
            result: $Utils.Optional<TemplateColumnCountAggregateOutputType> | number
          }
        }
      }
      Batch: {
        payload: Prisma.$BatchPayload<ExtArgs>
        fields: Prisma.BatchFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BatchFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BatchFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          findFirst: {
            args: Prisma.BatchFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BatchFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          findMany: {
            args: Prisma.BatchFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>[]
          }
          create: {
            args: Prisma.BatchCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          createMany: {
            args: Prisma.BatchCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BatchCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>[]
          }
          delete: {
            args: Prisma.BatchDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          update: {
            args: Prisma.BatchUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          deleteMany: {
            args: Prisma.BatchDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BatchUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BatchUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>[]
          }
          upsert: {
            args: Prisma.BatchUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          aggregate: {
            args: Prisma.BatchAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBatch>
          }
          groupBy: {
            args: Prisma.BatchGroupByArgs<ExtArgs>
            result: $Utils.Optional<BatchGroupByOutputType>[]
          }
          count: {
            args: Prisma.BatchCountArgs<ExtArgs>
            result: $Utils.Optional<BatchCountAggregateOutputType> | number
          }
        }
      }
      Document: {
        payload: Prisma.$DocumentPayload<ExtArgs>
        fields: Prisma.DocumentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DocumentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DocumentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          findFirst: {
            args: Prisma.DocumentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DocumentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          findMany: {
            args: Prisma.DocumentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>[]
          }
          create: {
            args: Prisma.DocumentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          createMany: {
            args: Prisma.DocumentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DocumentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>[]
          }
          delete: {
            args: Prisma.DocumentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          update: {
            args: Prisma.DocumentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          deleteMany: {
            args: Prisma.DocumentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DocumentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DocumentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>[]
          }
          upsert: {
            args: Prisma.DocumentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          aggregate: {
            args: Prisma.DocumentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDocument>
          }
          groupBy: {
            args: Prisma.DocumentGroupByArgs<ExtArgs>
            result: $Utils.Optional<DocumentGroupByOutputType>[]
          }
          count: {
            args: Prisma.DocumentCountArgs<ExtArgs>
            result: $Utils.Optional<DocumentCountAggregateOutputType> | number
          }
        }
      }
      DocumentPage: {
        payload: Prisma.$DocumentPagePayload<ExtArgs>
        fields: Prisma.DocumentPageFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DocumentPageFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPagePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DocumentPageFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPagePayload>
          }
          findFirst: {
            args: Prisma.DocumentPageFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPagePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DocumentPageFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPagePayload>
          }
          findMany: {
            args: Prisma.DocumentPageFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPagePayload>[]
          }
          create: {
            args: Prisma.DocumentPageCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPagePayload>
          }
          createMany: {
            args: Prisma.DocumentPageCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DocumentPageCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPagePayload>[]
          }
          delete: {
            args: Prisma.DocumentPageDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPagePayload>
          }
          update: {
            args: Prisma.DocumentPageUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPagePayload>
          }
          deleteMany: {
            args: Prisma.DocumentPageDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DocumentPageUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DocumentPageUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPagePayload>[]
          }
          upsert: {
            args: Prisma.DocumentPageUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPagePayload>
          }
          aggregate: {
            args: Prisma.DocumentPageAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDocumentPage>
          }
          groupBy: {
            args: Prisma.DocumentPageGroupByArgs<ExtArgs>
            result: $Utils.Optional<DocumentPageGroupByOutputType>[]
          }
          count: {
            args: Prisma.DocumentPageCountArgs<ExtArgs>
            result: $Utils.Optional<DocumentPageCountAggregateOutputType> | number
          }
        }
      }
      ExtractedField: {
        payload: Prisma.$ExtractedFieldPayload<ExtArgs>
        fields: Prisma.ExtractedFieldFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExtractedFieldFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedFieldPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExtractedFieldFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedFieldPayload>
          }
          findFirst: {
            args: Prisma.ExtractedFieldFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedFieldPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExtractedFieldFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedFieldPayload>
          }
          findMany: {
            args: Prisma.ExtractedFieldFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedFieldPayload>[]
          }
          create: {
            args: Prisma.ExtractedFieldCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedFieldPayload>
          }
          createMany: {
            args: Prisma.ExtractedFieldCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExtractedFieldCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedFieldPayload>[]
          }
          delete: {
            args: Prisma.ExtractedFieldDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedFieldPayload>
          }
          update: {
            args: Prisma.ExtractedFieldUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedFieldPayload>
          }
          deleteMany: {
            args: Prisma.ExtractedFieldDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExtractedFieldUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExtractedFieldUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedFieldPayload>[]
          }
          upsert: {
            args: Prisma.ExtractedFieldUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedFieldPayload>
          }
          aggregate: {
            args: Prisma.ExtractedFieldAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExtractedField>
          }
          groupBy: {
            args: Prisma.ExtractedFieldGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExtractedFieldGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExtractedFieldCountArgs<ExtArgs>
            result: $Utils.Optional<ExtractedFieldCountAggregateOutputType> | number
          }
        }
      }
      ExtractionRun: {
        payload: Prisma.$ExtractionRunPayload<ExtArgs>
        fields: Prisma.ExtractionRunFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExtractionRunFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractionRunPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExtractionRunFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractionRunPayload>
          }
          findFirst: {
            args: Prisma.ExtractionRunFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractionRunPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExtractionRunFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractionRunPayload>
          }
          findMany: {
            args: Prisma.ExtractionRunFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractionRunPayload>[]
          }
          create: {
            args: Prisma.ExtractionRunCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractionRunPayload>
          }
          createMany: {
            args: Prisma.ExtractionRunCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExtractionRunCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractionRunPayload>[]
          }
          delete: {
            args: Prisma.ExtractionRunDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractionRunPayload>
          }
          update: {
            args: Prisma.ExtractionRunUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractionRunPayload>
          }
          deleteMany: {
            args: Prisma.ExtractionRunDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExtractionRunUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExtractionRunUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractionRunPayload>[]
          }
          upsert: {
            args: Prisma.ExtractionRunUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractionRunPayload>
          }
          aggregate: {
            args: Prisma.ExtractionRunAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExtractionRun>
          }
          groupBy: {
            args: Prisma.ExtractionRunGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExtractionRunGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExtractionRunCountArgs<ExtArgs>
            result: $Utils.Optional<ExtractionRunCountAggregateOutputType> | number
          }
        }
      }
      FieldChange: {
        payload: Prisma.$FieldChangePayload<ExtArgs>
        fields: Prisma.FieldChangeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FieldChangeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldChangePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FieldChangeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldChangePayload>
          }
          findFirst: {
            args: Prisma.FieldChangeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldChangePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FieldChangeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldChangePayload>
          }
          findMany: {
            args: Prisma.FieldChangeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldChangePayload>[]
          }
          create: {
            args: Prisma.FieldChangeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldChangePayload>
          }
          createMany: {
            args: Prisma.FieldChangeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FieldChangeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldChangePayload>[]
          }
          delete: {
            args: Prisma.FieldChangeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldChangePayload>
          }
          update: {
            args: Prisma.FieldChangeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldChangePayload>
          }
          deleteMany: {
            args: Prisma.FieldChangeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FieldChangeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FieldChangeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldChangePayload>[]
          }
          upsert: {
            args: Prisma.FieldChangeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldChangePayload>
          }
          aggregate: {
            args: Prisma.FieldChangeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFieldChange>
          }
          groupBy: {
            args: Prisma.FieldChangeGroupByArgs<ExtArgs>
            result: $Utils.Optional<FieldChangeGroupByOutputType>[]
          }
          count: {
            args: Prisma.FieldChangeCountArgs<ExtArgs>
            result: $Utils.Optional<FieldChangeCountAggregateOutputType> | number
          }
        }
      }
      Export: {
        payload: Prisma.$ExportPayload<ExtArgs>
        fields: Prisma.ExportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExportPayload>
          }
          findFirst: {
            args: Prisma.ExportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExportPayload>
          }
          findMany: {
            args: Prisma.ExportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExportPayload>[]
          }
          create: {
            args: Prisma.ExportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExportPayload>
          }
          createMany: {
            args: Prisma.ExportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExportPayload>[]
          }
          delete: {
            args: Prisma.ExportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExportPayload>
          }
          update: {
            args: Prisma.ExportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExportPayload>
          }
          deleteMany: {
            args: Prisma.ExportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExportUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExportPayload>[]
          }
          upsert: {
            args: Prisma.ExportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExportPayload>
          }
          aggregate: {
            args: Prisma.ExportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExport>
          }
          groupBy: {
            args: Prisma.ExportGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExportGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExportCountArgs<ExtArgs>
            result: $Utils.Optional<ExportCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    session?: SessionOmit
    passwordResetToken?: PasswordResetTokenOmit
    template?: TemplateOmit
    templateColumn?: TemplateColumnOmit
    batch?: BatchOmit
    document?: DocumentOmit
    documentPage?: DocumentPageOmit
    extractedField?: ExtractedFieldOmit
    extractionRun?: ExtractionRunOmit
    fieldChange?: FieldChangeOmit
    export?: ExportOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    sessions: number
    password_reset_tokens: number
    templates: number
    batches: number
    documents: number
    exports: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sessions?: boolean | UserCountOutputTypeCountSessionsArgs
    password_reset_tokens?: boolean | UserCountOutputTypeCountPassword_reset_tokensArgs
    templates?: boolean | UserCountOutputTypeCountTemplatesArgs
    batches?: boolean | UserCountOutputTypeCountBatchesArgs
    documents?: boolean | UserCountOutputTypeCountDocumentsArgs
    exports?: boolean | UserCountOutputTypeCountExportsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountPassword_reset_tokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PasswordResetTokenWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountTemplatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TemplateWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountBatchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BatchWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountDocumentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountExportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExportWhereInput
  }


  /**
   * Count Type TemplateCountOutputType
   */

  export type TemplateCountOutputType = {
    columns: number
    batches: number
  }

  export type TemplateCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    columns?: boolean | TemplateCountOutputTypeCountColumnsArgs
    batches?: boolean | TemplateCountOutputTypeCountBatchesArgs
  }

  // Custom InputTypes
  /**
   * TemplateCountOutputType without action
   */
  export type TemplateCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateCountOutputType
     */
    select?: TemplateCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TemplateCountOutputType without action
   */
  export type TemplateCountOutputTypeCountColumnsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TemplateColumnWhereInput
  }

  /**
   * TemplateCountOutputType without action
   */
  export type TemplateCountOutputTypeCountBatchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BatchWhereInput
  }


  /**
   * Count Type BatchCountOutputType
   */

  export type BatchCountOutputType = {
    documents: number
    exports: number
  }

  export type BatchCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    documents?: boolean | BatchCountOutputTypeCountDocumentsArgs
    exports?: boolean | BatchCountOutputTypeCountExportsArgs
  }

  // Custom InputTypes
  /**
   * BatchCountOutputType without action
   */
  export type BatchCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BatchCountOutputType
     */
    select?: BatchCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * BatchCountOutputType without action
   */
  export type BatchCountOutputTypeCountDocumentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentWhereInput
  }

  /**
   * BatchCountOutputType without action
   */
  export type BatchCountOutputTypeCountExportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExportWhereInput
  }


  /**
   * Count Type DocumentCountOutputType
   */

  export type DocumentCountOutputType = {
    pages: number
    fields: number
    extraction_runs: number
    changes: number
  }

  export type DocumentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pages?: boolean | DocumentCountOutputTypeCountPagesArgs
    fields?: boolean | DocumentCountOutputTypeCountFieldsArgs
    extraction_runs?: boolean | DocumentCountOutputTypeCountExtraction_runsArgs
    changes?: boolean | DocumentCountOutputTypeCountChangesArgs
  }

  // Custom InputTypes
  /**
   * DocumentCountOutputType without action
   */
  export type DocumentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentCountOutputType
     */
    select?: DocumentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DocumentCountOutputType without action
   */
  export type DocumentCountOutputTypeCountPagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentPageWhereInput
  }

  /**
   * DocumentCountOutputType without action
   */
  export type DocumentCountOutputTypeCountFieldsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExtractedFieldWhereInput
  }

  /**
   * DocumentCountOutputType without action
   */
  export type DocumentCountOutputTypeCountExtraction_runsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExtractionRunWhereInput
  }

  /**
   * DocumentCountOutputType without action
   */
  export type DocumentCountOutputTypeCountChangesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FieldChangeWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    role: $Enums.AuthRole | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    role: $Enums.AuthRole | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    password: number
    role: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    password?: true
    role?: true
    created_at?: true
    updated_at?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    password?: true
    role?: true
    created_at?: true
    updated_at?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    password?: true
    role?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    password: string
    role: $Enums.AuthRole
    created_at: Date
    updated_at: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    created_at?: boolean
    updated_at?: boolean
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    password_reset_tokens?: boolean | User$password_reset_tokensArgs<ExtArgs>
    templates?: boolean | User$templatesArgs<ExtArgs>
    batches?: boolean | User$batchesArgs<ExtArgs>
    documents?: boolean | User$documentsArgs<ExtArgs>
    exports?: boolean | User$exportsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "password" | "role" | "created_at" | "updated_at", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    password_reset_tokens?: boolean | User$password_reset_tokensArgs<ExtArgs>
    templates?: boolean | User$templatesArgs<ExtArgs>
    batches?: boolean | User$batchesArgs<ExtArgs>
    documents?: boolean | User$documentsArgs<ExtArgs>
    exports?: boolean | User$exportsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      sessions: Prisma.$SessionPayload<ExtArgs>[]
      password_reset_tokens: Prisma.$PasswordResetTokenPayload<ExtArgs>[]
      templates: Prisma.$TemplatePayload<ExtArgs>[]
      batches: Prisma.$BatchPayload<ExtArgs>[]
      documents: Prisma.$DocumentPayload<ExtArgs>[]
      exports: Prisma.$ExportPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      password: string
      role: $Enums.AuthRole
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    sessions<T extends User$sessionsArgs<ExtArgs> = {}>(args?: Subset<T, User$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    password_reset_tokens<T extends User$password_reset_tokensArgs<ExtArgs> = {}>(args?: Subset<T, User$password_reset_tokensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    templates<T extends User$templatesArgs<ExtArgs> = {}>(args?: Subset<T, User$templatesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TemplatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    batches<T extends User$batchesArgs<ExtArgs> = {}>(args?: Subset<T, User$batchesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    documents<T extends User$documentsArgs<ExtArgs> = {}>(args?: Subset<T, User$documentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    exports<T extends User$exportsArgs<ExtArgs> = {}>(args?: Subset<T, User$exportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'AuthRole'>
    readonly created_at: FieldRef<"User", 'DateTime'>
    readonly updated_at: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.sessions
   */
  export type User$sessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    cursor?: SessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * User.password_reset_tokens
   */
  export type User$password_reset_tokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    where?: PasswordResetTokenWhereInput
    orderBy?: PasswordResetTokenOrderByWithRelationInput | PasswordResetTokenOrderByWithRelationInput[]
    cursor?: PasswordResetTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PasswordResetTokenScalarFieldEnum | PasswordResetTokenScalarFieldEnum[]
  }

  /**
   * User.templates
   */
  export type User$templatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Template
     */
    select?: TemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Template
     */
    omit?: TemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateInclude<ExtArgs> | null
    where?: TemplateWhereInput
    orderBy?: TemplateOrderByWithRelationInput | TemplateOrderByWithRelationInput[]
    cursor?: TemplateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TemplateScalarFieldEnum | TemplateScalarFieldEnum[]
  }

  /**
   * User.batches
   */
  export type User$batchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    where?: BatchWhereInput
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    cursor?: BatchWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BatchScalarFieldEnum | BatchScalarFieldEnum[]
  }

  /**
   * User.documents
   */
  export type User$documentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    where?: DocumentWhereInput
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    cursor?: DocumentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * User.exports
   */
  export type User$exportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export
     */
    select?: ExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export
     */
    omit?: ExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExportInclude<ExtArgs> | null
    where?: ExportWhereInput
    orderBy?: ExportOrderByWithRelationInput | ExportOrderByWithRelationInput[]
    cursor?: ExportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExportScalarFieldEnum | ExportScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Session
   */

  export type AggregateSession = {
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  export type SessionMinAggregateOutputType = {
    id: string | null
    user_id: string | null
    expires_at: Date | null
    revoked_at: Date | null
    created_at: Date | null
  }

  export type SessionMaxAggregateOutputType = {
    id: string | null
    user_id: string | null
    expires_at: Date | null
    revoked_at: Date | null
    created_at: Date | null
  }

  export type SessionCountAggregateOutputType = {
    id: number
    user_id: number
    expires_at: number
    revoked_at: number
    created_at: number
    _all: number
  }


  export type SessionMinAggregateInputType = {
    id?: true
    user_id?: true
    expires_at?: true
    revoked_at?: true
    created_at?: true
  }

  export type SessionMaxAggregateInputType = {
    id?: true
    user_id?: true
    expires_at?: true
    revoked_at?: true
    created_at?: true
  }

  export type SessionCountAggregateInputType = {
    id?: true
    user_id?: true
    expires_at?: true
    revoked_at?: true
    created_at?: true
    _all?: true
  }

  export type SessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Session to aggregate.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Sessions
    **/
    _count?: true | SessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SessionMaxAggregateInputType
  }

  export type GetSessionAggregateType<T extends SessionAggregateArgs> = {
        [P in keyof T & keyof AggregateSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSession[P]>
      : GetScalarType<T[P], AggregateSession[P]>
  }




  export type SessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithAggregationInput | SessionOrderByWithAggregationInput[]
    by: SessionScalarFieldEnum[] | SessionScalarFieldEnum
    having?: SessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SessionCountAggregateInputType | true
    _min?: SessionMinAggregateInputType
    _max?: SessionMaxAggregateInputType
  }

  export type SessionGroupByOutputType = {
    id: string
    user_id: string
    expires_at: Date
    revoked_at: Date | null
    created_at: Date
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  type GetSessionGroupByPayload<T extends SessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SessionGroupByOutputType[P]>
            : GetScalarType<T[P], SessionGroupByOutputType[P]>
        }
      >
    >


  export type SessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    expires_at?: boolean
    revoked_at?: boolean
    created_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    expires_at?: boolean
    revoked_at?: boolean
    created_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    expires_at?: boolean
    revoked_at?: boolean
    created_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectScalar = {
    id?: boolean
    user_id?: boolean
    expires_at?: boolean
    revoked_at?: boolean
    created_at?: boolean
  }

  export type SessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "expires_at" | "revoked_at" | "created_at", ExtArgs["result"]["session"]>
  export type SessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $SessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Session"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      user_id: string
      expires_at: Date
      revoked_at: Date | null
      created_at: Date
    }, ExtArgs["result"]["session"]>
    composites: {}
  }

  type SessionGetPayload<S extends boolean | null | undefined | SessionDefaultArgs> = $Result.GetResult<Prisma.$SessionPayload, S>

  type SessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SessionCountAggregateInputType | true
    }

  export interface SessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Session'], meta: { name: 'Session' } }
    /**
     * Find zero or one Session that matches the filter.
     * @param {SessionFindUniqueArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SessionFindUniqueArgs>(args: SelectSubset<T, SessionFindUniqueArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Session that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SessionFindUniqueOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SessionFindUniqueOrThrowArgs>(args: SelectSubset<T, SessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SessionFindFirstArgs>(args?: SelectSubset<T, SessionFindFirstArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SessionFindFirstOrThrowArgs>(args?: SelectSubset<T, SessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sessions
     * const sessions = await prisma.session.findMany()
     * 
     * // Get first 10 Sessions
     * const sessions = await prisma.session.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sessionWithIdOnly = await prisma.session.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SessionFindManyArgs>(args?: SelectSubset<T, SessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Session.
     * @param {SessionCreateArgs} args - Arguments to create a Session.
     * @example
     * // Create one Session
     * const Session = await prisma.session.create({
     *   data: {
     *     // ... data to create a Session
     *   }
     * })
     * 
     */
    create<T extends SessionCreateArgs>(args: SelectSubset<T, SessionCreateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sessions.
     * @param {SessionCreateManyArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SessionCreateManyArgs>(args?: SelectSubset<T, SessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Sessions and returns the data saved in the database.
     * @param {SessionCreateManyAndReturnArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SessionCreateManyAndReturnArgs>(args?: SelectSubset<T, SessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Session.
     * @param {SessionDeleteArgs} args - Arguments to delete one Session.
     * @example
     * // Delete one Session
     * const Session = await prisma.session.delete({
     *   where: {
     *     // ... filter to delete one Session
     *   }
     * })
     * 
     */
    delete<T extends SessionDeleteArgs>(args: SelectSubset<T, SessionDeleteArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Session.
     * @param {SessionUpdateArgs} args - Arguments to update one Session.
     * @example
     * // Update one Session
     * const session = await prisma.session.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SessionUpdateArgs>(args: SelectSubset<T, SessionUpdateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sessions.
     * @param {SessionDeleteManyArgs} args - Arguments to filter Sessions to delete.
     * @example
     * // Delete a few Sessions
     * const { count } = await prisma.session.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SessionDeleteManyArgs>(args?: SelectSubset<T, SessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SessionUpdateManyArgs>(args: SelectSubset<T, SessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions and returns the data updated in the database.
     * @param {SessionUpdateManyAndReturnArgs} args - Arguments to update many Sessions.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SessionUpdateManyAndReturnArgs>(args: SelectSubset<T, SessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Session.
     * @param {SessionUpsertArgs} args - Arguments to update or create a Session.
     * @example
     * // Update or create a Session
     * const session = await prisma.session.upsert({
     *   create: {
     *     // ... data to create a Session
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Session we want to update
     *   }
     * })
     */
    upsert<T extends SessionUpsertArgs>(args: SelectSubset<T, SessionUpsertArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCountArgs} args - Arguments to filter Sessions to count.
     * @example
     * // Count the number of Sessions
     * const count = await prisma.session.count({
     *   where: {
     *     // ... the filter for the Sessions we want to count
     *   }
     * })
    **/
    count<T extends SessionCountArgs>(
      args?: Subset<T, SessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SessionAggregateArgs>(args: Subset<T, SessionAggregateArgs>): Prisma.PrismaPromise<GetSessionAggregateType<T>>

    /**
     * Group by Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SessionGroupByArgs['orderBy'] }
        : { orderBy?: SessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Session model
   */
  readonly fields: SessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Session.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Session model
   */
  interface SessionFieldRefs {
    readonly id: FieldRef<"Session", 'String'>
    readonly user_id: FieldRef<"Session", 'String'>
    readonly expires_at: FieldRef<"Session", 'DateTime'>
    readonly revoked_at: FieldRef<"Session", 'DateTime'>
    readonly created_at: FieldRef<"Session", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Session findUnique
   */
  export type SessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findUniqueOrThrow
   */
  export type SessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findFirst
   */
  export type SessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findFirstOrThrow
   */
  export type SessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findMany
   */
  export type SessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Sessions to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session create
   */
  export type SessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to create a Session.
     */
    data: XOR<SessionCreateInput, SessionUncheckedCreateInput>
  }

  /**
   * Session createMany
   */
  export type SessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Session createManyAndReturn
   */
  export type SessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session update
   */
  export type SessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to update a Session.
     */
    data: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
    /**
     * Choose, which Session to update.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session updateMany
   */
  export type SessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
  }

  /**
   * Session updateManyAndReturn
   */
  export type SessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session upsert
   */
  export type SessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The filter to search for the Session to update in case it exists.
     */
    where: SessionWhereUniqueInput
    /**
     * In case the Session found by the `where` argument doesn't exist, create a new Session with this data.
     */
    create: XOR<SessionCreateInput, SessionUncheckedCreateInput>
    /**
     * In case the Session was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
  }

  /**
   * Session delete
   */
  export type SessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter which Session to delete.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session deleteMany
   */
  export type SessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sessions to delete
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to delete.
     */
    limit?: number
  }

  /**
   * Session without action
   */
  export type SessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
  }


  /**
   * Model PasswordResetToken
   */

  export type AggregatePasswordResetToken = {
    _count: PasswordResetTokenCountAggregateOutputType | null
    _min: PasswordResetTokenMinAggregateOutputType | null
    _max: PasswordResetTokenMaxAggregateOutputType | null
  }

  export type PasswordResetTokenMinAggregateOutputType = {
    id: string | null
    token_hash: string | null
    user_uuid: string | null
    expires_at: Date | null
    used_at: Date | null
    created_at: Date | null
  }

  export type PasswordResetTokenMaxAggregateOutputType = {
    id: string | null
    token_hash: string | null
    user_uuid: string | null
    expires_at: Date | null
    used_at: Date | null
    created_at: Date | null
  }

  export type PasswordResetTokenCountAggregateOutputType = {
    id: number
    token_hash: number
    user_uuid: number
    expires_at: number
    used_at: number
    created_at: number
    _all: number
  }


  export type PasswordResetTokenMinAggregateInputType = {
    id?: true
    token_hash?: true
    user_uuid?: true
    expires_at?: true
    used_at?: true
    created_at?: true
  }

  export type PasswordResetTokenMaxAggregateInputType = {
    id?: true
    token_hash?: true
    user_uuid?: true
    expires_at?: true
    used_at?: true
    created_at?: true
  }

  export type PasswordResetTokenCountAggregateInputType = {
    id?: true
    token_hash?: true
    user_uuid?: true
    expires_at?: true
    used_at?: true
    created_at?: true
    _all?: true
  }

  export type PasswordResetTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PasswordResetToken to aggregate.
     */
    where?: PasswordResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PasswordResetTokens to fetch.
     */
    orderBy?: PasswordResetTokenOrderByWithRelationInput | PasswordResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PasswordResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PasswordResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PasswordResetTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PasswordResetTokens
    **/
    _count?: true | PasswordResetTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PasswordResetTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PasswordResetTokenMaxAggregateInputType
  }

  export type GetPasswordResetTokenAggregateType<T extends PasswordResetTokenAggregateArgs> = {
        [P in keyof T & keyof AggregatePasswordResetToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePasswordResetToken[P]>
      : GetScalarType<T[P], AggregatePasswordResetToken[P]>
  }




  export type PasswordResetTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PasswordResetTokenWhereInput
    orderBy?: PasswordResetTokenOrderByWithAggregationInput | PasswordResetTokenOrderByWithAggregationInput[]
    by: PasswordResetTokenScalarFieldEnum[] | PasswordResetTokenScalarFieldEnum
    having?: PasswordResetTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PasswordResetTokenCountAggregateInputType | true
    _min?: PasswordResetTokenMinAggregateInputType
    _max?: PasswordResetTokenMaxAggregateInputType
  }

  export type PasswordResetTokenGroupByOutputType = {
    id: string
    token_hash: string
    user_uuid: string
    expires_at: Date
    used_at: Date | null
    created_at: Date
    _count: PasswordResetTokenCountAggregateOutputType | null
    _min: PasswordResetTokenMinAggregateOutputType | null
    _max: PasswordResetTokenMaxAggregateOutputType | null
  }

  type GetPasswordResetTokenGroupByPayload<T extends PasswordResetTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PasswordResetTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PasswordResetTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PasswordResetTokenGroupByOutputType[P]>
            : GetScalarType<T[P], PasswordResetTokenGroupByOutputType[P]>
        }
      >
    >


  export type PasswordResetTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token_hash?: boolean
    user_uuid?: boolean
    expires_at?: boolean
    used_at?: boolean
    created_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["passwordResetToken"]>

  export type PasswordResetTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token_hash?: boolean
    user_uuid?: boolean
    expires_at?: boolean
    used_at?: boolean
    created_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["passwordResetToken"]>

  export type PasswordResetTokenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token_hash?: boolean
    user_uuid?: boolean
    expires_at?: boolean
    used_at?: boolean
    created_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["passwordResetToken"]>

  export type PasswordResetTokenSelectScalar = {
    id?: boolean
    token_hash?: boolean
    user_uuid?: boolean
    expires_at?: boolean
    used_at?: boolean
    created_at?: boolean
  }

  export type PasswordResetTokenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "token_hash" | "user_uuid" | "expires_at" | "used_at" | "created_at", ExtArgs["result"]["passwordResetToken"]>
  export type PasswordResetTokenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type PasswordResetTokenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type PasswordResetTokenIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $PasswordResetTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PasswordResetToken"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      token_hash: string
      user_uuid: string
      expires_at: Date
      used_at: Date | null
      created_at: Date
    }, ExtArgs["result"]["passwordResetToken"]>
    composites: {}
  }

  type PasswordResetTokenGetPayload<S extends boolean | null | undefined | PasswordResetTokenDefaultArgs> = $Result.GetResult<Prisma.$PasswordResetTokenPayload, S>

  type PasswordResetTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PasswordResetTokenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PasswordResetTokenCountAggregateInputType | true
    }

  export interface PasswordResetTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PasswordResetToken'], meta: { name: 'PasswordResetToken' } }
    /**
     * Find zero or one PasswordResetToken that matches the filter.
     * @param {PasswordResetTokenFindUniqueArgs} args - Arguments to find a PasswordResetToken
     * @example
     * // Get one PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PasswordResetTokenFindUniqueArgs>(args: SelectSubset<T, PasswordResetTokenFindUniqueArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PasswordResetToken that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PasswordResetTokenFindUniqueOrThrowArgs} args - Arguments to find a PasswordResetToken
     * @example
     * // Get one PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PasswordResetTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, PasswordResetTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PasswordResetToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenFindFirstArgs} args - Arguments to find a PasswordResetToken
     * @example
     * // Get one PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PasswordResetTokenFindFirstArgs>(args?: SelectSubset<T, PasswordResetTokenFindFirstArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PasswordResetToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenFindFirstOrThrowArgs} args - Arguments to find a PasswordResetToken
     * @example
     * // Get one PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PasswordResetTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, PasswordResetTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PasswordResetTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PasswordResetTokens
     * const passwordResetTokens = await prisma.passwordResetToken.findMany()
     * 
     * // Get first 10 PasswordResetTokens
     * const passwordResetTokens = await prisma.passwordResetToken.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const passwordResetTokenWithIdOnly = await prisma.passwordResetToken.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PasswordResetTokenFindManyArgs>(args?: SelectSubset<T, PasswordResetTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PasswordResetToken.
     * @param {PasswordResetTokenCreateArgs} args - Arguments to create a PasswordResetToken.
     * @example
     * // Create one PasswordResetToken
     * const PasswordResetToken = await prisma.passwordResetToken.create({
     *   data: {
     *     // ... data to create a PasswordResetToken
     *   }
     * })
     * 
     */
    create<T extends PasswordResetTokenCreateArgs>(args: SelectSubset<T, PasswordResetTokenCreateArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PasswordResetTokens.
     * @param {PasswordResetTokenCreateManyArgs} args - Arguments to create many PasswordResetTokens.
     * @example
     * // Create many PasswordResetTokens
     * const passwordResetToken = await prisma.passwordResetToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PasswordResetTokenCreateManyArgs>(args?: SelectSubset<T, PasswordResetTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PasswordResetTokens and returns the data saved in the database.
     * @param {PasswordResetTokenCreateManyAndReturnArgs} args - Arguments to create many PasswordResetTokens.
     * @example
     * // Create many PasswordResetTokens
     * const passwordResetToken = await prisma.passwordResetToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PasswordResetTokens and only return the `id`
     * const passwordResetTokenWithIdOnly = await prisma.passwordResetToken.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PasswordResetTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, PasswordResetTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PasswordResetToken.
     * @param {PasswordResetTokenDeleteArgs} args - Arguments to delete one PasswordResetToken.
     * @example
     * // Delete one PasswordResetToken
     * const PasswordResetToken = await prisma.passwordResetToken.delete({
     *   where: {
     *     // ... filter to delete one PasswordResetToken
     *   }
     * })
     * 
     */
    delete<T extends PasswordResetTokenDeleteArgs>(args: SelectSubset<T, PasswordResetTokenDeleteArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PasswordResetToken.
     * @param {PasswordResetTokenUpdateArgs} args - Arguments to update one PasswordResetToken.
     * @example
     * // Update one PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PasswordResetTokenUpdateArgs>(args: SelectSubset<T, PasswordResetTokenUpdateArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PasswordResetTokens.
     * @param {PasswordResetTokenDeleteManyArgs} args - Arguments to filter PasswordResetTokens to delete.
     * @example
     * // Delete a few PasswordResetTokens
     * const { count } = await prisma.passwordResetToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PasswordResetTokenDeleteManyArgs>(args?: SelectSubset<T, PasswordResetTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PasswordResetTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PasswordResetTokens
     * const passwordResetToken = await prisma.passwordResetToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PasswordResetTokenUpdateManyArgs>(args: SelectSubset<T, PasswordResetTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PasswordResetTokens and returns the data updated in the database.
     * @param {PasswordResetTokenUpdateManyAndReturnArgs} args - Arguments to update many PasswordResetTokens.
     * @example
     * // Update many PasswordResetTokens
     * const passwordResetToken = await prisma.passwordResetToken.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PasswordResetTokens and only return the `id`
     * const passwordResetTokenWithIdOnly = await prisma.passwordResetToken.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PasswordResetTokenUpdateManyAndReturnArgs>(args: SelectSubset<T, PasswordResetTokenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PasswordResetToken.
     * @param {PasswordResetTokenUpsertArgs} args - Arguments to update or create a PasswordResetToken.
     * @example
     * // Update or create a PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.upsert({
     *   create: {
     *     // ... data to create a PasswordResetToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PasswordResetToken we want to update
     *   }
     * })
     */
    upsert<T extends PasswordResetTokenUpsertArgs>(args: SelectSubset<T, PasswordResetTokenUpsertArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PasswordResetTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenCountArgs} args - Arguments to filter PasswordResetTokens to count.
     * @example
     * // Count the number of PasswordResetTokens
     * const count = await prisma.passwordResetToken.count({
     *   where: {
     *     // ... the filter for the PasswordResetTokens we want to count
     *   }
     * })
    **/
    count<T extends PasswordResetTokenCountArgs>(
      args?: Subset<T, PasswordResetTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PasswordResetTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PasswordResetToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PasswordResetTokenAggregateArgs>(args: Subset<T, PasswordResetTokenAggregateArgs>): Prisma.PrismaPromise<GetPasswordResetTokenAggregateType<T>>

    /**
     * Group by PasswordResetToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PasswordResetTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PasswordResetTokenGroupByArgs['orderBy'] }
        : { orderBy?: PasswordResetTokenGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PasswordResetTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPasswordResetTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PasswordResetToken model
   */
  readonly fields: PasswordResetTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PasswordResetToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PasswordResetTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PasswordResetToken model
   */
  interface PasswordResetTokenFieldRefs {
    readonly id: FieldRef<"PasswordResetToken", 'String'>
    readonly token_hash: FieldRef<"PasswordResetToken", 'String'>
    readonly user_uuid: FieldRef<"PasswordResetToken", 'String'>
    readonly expires_at: FieldRef<"PasswordResetToken", 'DateTime'>
    readonly used_at: FieldRef<"PasswordResetToken", 'DateTime'>
    readonly created_at: FieldRef<"PasswordResetToken", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PasswordResetToken findUnique
   */
  export type PasswordResetTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which PasswordResetToken to fetch.
     */
    where: PasswordResetTokenWhereUniqueInput
  }

  /**
   * PasswordResetToken findUniqueOrThrow
   */
  export type PasswordResetTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which PasswordResetToken to fetch.
     */
    where: PasswordResetTokenWhereUniqueInput
  }

  /**
   * PasswordResetToken findFirst
   */
  export type PasswordResetTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which PasswordResetToken to fetch.
     */
    where?: PasswordResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PasswordResetTokens to fetch.
     */
    orderBy?: PasswordResetTokenOrderByWithRelationInput | PasswordResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PasswordResetTokens.
     */
    cursor?: PasswordResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PasswordResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PasswordResetTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PasswordResetTokens.
     */
    distinct?: PasswordResetTokenScalarFieldEnum | PasswordResetTokenScalarFieldEnum[]
  }

  /**
   * PasswordResetToken findFirstOrThrow
   */
  export type PasswordResetTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which PasswordResetToken to fetch.
     */
    where?: PasswordResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PasswordResetTokens to fetch.
     */
    orderBy?: PasswordResetTokenOrderByWithRelationInput | PasswordResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PasswordResetTokens.
     */
    cursor?: PasswordResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PasswordResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PasswordResetTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PasswordResetTokens.
     */
    distinct?: PasswordResetTokenScalarFieldEnum | PasswordResetTokenScalarFieldEnum[]
  }

  /**
   * PasswordResetToken findMany
   */
  export type PasswordResetTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which PasswordResetTokens to fetch.
     */
    where?: PasswordResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PasswordResetTokens to fetch.
     */
    orderBy?: PasswordResetTokenOrderByWithRelationInput | PasswordResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PasswordResetTokens.
     */
    cursor?: PasswordResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PasswordResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PasswordResetTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PasswordResetTokens.
     */
    distinct?: PasswordResetTokenScalarFieldEnum | PasswordResetTokenScalarFieldEnum[]
  }

  /**
   * PasswordResetToken create
   */
  export type PasswordResetTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * The data needed to create a PasswordResetToken.
     */
    data: XOR<PasswordResetTokenCreateInput, PasswordResetTokenUncheckedCreateInput>
  }

  /**
   * PasswordResetToken createMany
   */
  export type PasswordResetTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PasswordResetTokens.
     */
    data: PasswordResetTokenCreateManyInput | PasswordResetTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PasswordResetToken createManyAndReturn
   */
  export type PasswordResetTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * The data used to create many PasswordResetTokens.
     */
    data: PasswordResetTokenCreateManyInput | PasswordResetTokenCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PasswordResetToken update
   */
  export type PasswordResetTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * The data needed to update a PasswordResetToken.
     */
    data: XOR<PasswordResetTokenUpdateInput, PasswordResetTokenUncheckedUpdateInput>
    /**
     * Choose, which PasswordResetToken to update.
     */
    where: PasswordResetTokenWhereUniqueInput
  }

  /**
   * PasswordResetToken updateMany
   */
  export type PasswordResetTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PasswordResetTokens.
     */
    data: XOR<PasswordResetTokenUpdateManyMutationInput, PasswordResetTokenUncheckedUpdateManyInput>
    /**
     * Filter which PasswordResetTokens to update
     */
    where?: PasswordResetTokenWhereInput
    /**
     * Limit how many PasswordResetTokens to update.
     */
    limit?: number
  }

  /**
   * PasswordResetToken updateManyAndReturn
   */
  export type PasswordResetTokenUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * The data used to update PasswordResetTokens.
     */
    data: XOR<PasswordResetTokenUpdateManyMutationInput, PasswordResetTokenUncheckedUpdateManyInput>
    /**
     * Filter which PasswordResetTokens to update
     */
    where?: PasswordResetTokenWhereInput
    /**
     * Limit how many PasswordResetTokens to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PasswordResetToken upsert
   */
  export type PasswordResetTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * The filter to search for the PasswordResetToken to update in case it exists.
     */
    where: PasswordResetTokenWhereUniqueInput
    /**
     * In case the PasswordResetToken found by the `where` argument doesn't exist, create a new PasswordResetToken with this data.
     */
    create: XOR<PasswordResetTokenCreateInput, PasswordResetTokenUncheckedCreateInput>
    /**
     * In case the PasswordResetToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PasswordResetTokenUpdateInput, PasswordResetTokenUncheckedUpdateInput>
  }

  /**
   * PasswordResetToken delete
   */
  export type PasswordResetTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter which PasswordResetToken to delete.
     */
    where: PasswordResetTokenWhereUniqueInput
  }

  /**
   * PasswordResetToken deleteMany
   */
  export type PasswordResetTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PasswordResetTokens to delete
     */
    where?: PasswordResetTokenWhereInput
    /**
     * Limit how many PasswordResetTokens to delete.
     */
    limit?: number
  }

  /**
   * PasswordResetToken without action
   */
  export type PasswordResetTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
  }


  /**
   * Model Template
   */

  export type AggregateTemplate = {
    _count: TemplateCountAggregateOutputType | null
    _min: TemplateMinAggregateOutputType | null
    _max: TemplateMaxAggregateOutputType | null
  }

  export type TemplateMinAggregateOutputType = {
    id: string | null
    user_id: string | null
    name: string | null
    description: string | null
    date_format: $Enums.DateFormat | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type TemplateMaxAggregateOutputType = {
    id: string | null
    user_id: string | null
    name: string | null
    description: string | null
    date_format: $Enums.DateFormat | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type TemplateCountAggregateOutputType = {
    id: number
    user_id: number
    name: number
    description: number
    date_format: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type TemplateMinAggregateInputType = {
    id?: true
    user_id?: true
    name?: true
    description?: true
    date_format?: true
    created_at?: true
    updated_at?: true
  }

  export type TemplateMaxAggregateInputType = {
    id?: true
    user_id?: true
    name?: true
    description?: true
    date_format?: true
    created_at?: true
    updated_at?: true
  }

  export type TemplateCountAggregateInputType = {
    id?: true
    user_id?: true
    name?: true
    description?: true
    date_format?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type TemplateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Template to aggregate.
     */
    where?: TemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Templates to fetch.
     */
    orderBy?: TemplateOrderByWithRelationInput | TemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Templates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Templates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Templates
    **/
    _count?: true | TemplateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TemplateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TemplateMaxAggregateInputType
  }

  export type GetTemplateAggregateType<T extends TemplateAggregateArgs> = {
        [P in keyof T & keyof AggregateTemplate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTemplate[P]>
      : GetScalarType<T[P], AggregateTemplate[P]>
  }




  export type TemplateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TemplateWhereInput
    orderBy?: TemplateOrderByWithAggregationInput | TemplateOrderByWithAggregationInput[]
    by: TemplateScalarFieldEnum[] | TemplateScalarFieldEnum
    having?: TemplateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TemplateCountAggregateInputType | true
    _min?: TemplateMinAggregateInputType
    _max?: TemplateMaxAggregateInputType
  }

  export type TemplateGroupByOutputType = {
    id: string
    user_id: string
    name: string
    description: string | null
    date_format: $Enums.DateFormat
    created_at: Date
    updated_at: Date
    _count: TemplateCountAggregateOutputType | null
    _min: TemplateMinAggregateOutputType | null
    _max: TemplateMaxAggregateOutputType | null
  }

  type GetTemplateGroupByPayload<T extends TemplateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TemplateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TemplateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TemplateGroupByOutputType[P]>
            : GetScalarType<T[P], TemplateGroupByOutputType[P]>
        }
      >
    >


  export type TemplateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    name?: boolean
    description?: boolean
    date_format?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    columns?: boolean | Template$columnsArgs<ExtArgs>
    batches?: boolean | Template$batchesArgs<ExtArgs>
    _count?: boolean | TemplateCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["template"]>

  export type TemplateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    name?: boolean
    description?: boolean
    date_format?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["template"]>

  export type TemplateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    name?: boolean
    description?: boolean
    date_format?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["template"]>

  export type TemplateSelectScalar = {
    id?: boolean
    user_id?: boolean
    name?: boolean
    description?: boolean
    date_format?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type TemplateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "name" | "description" | "date_format" | "created_at" | "updated_at", ExtArgs["result"]["template"]>
  export type TemplateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    columns?: boolean | Template$columnsArgs<ExtArgs>
    batches?: boolean | Template$batchesArgs<ExtArgs>
    _count?: boolean | TemplateCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TemplateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type TemplateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $TemplatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Template"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      columns: Prisma.$TemplateColumnPayload<ExtArgs>[]
      batches: Prisma.$BatchPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      user_id: string
      name: string
      description: string | null
      date_format: $Enums.DateFormat
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["template"]>
    composites: {}
  }

  type TemplateGetPayload<S extends boolean | null | undefined | TemplateDefaultArgs> = $Result.GetResult<Prisma.$TemplatePayload, S>

  type TemplateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TemplateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TemplateCountAggregateInputType | true
    }

  export interface TemplateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Template'], meta: { name: 'Template' } }
    /**
     * Find zero or one Template that matches the filter.
     * @param {TemplateFindUniqueArgs} args - Arguments to find a Template
     * @example
     * // Get one Template
     * const template = await prisma.template.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TemplateFindUniqueArgs>(args: SelectSubset<T, TemplateFindUniqueArgs<ExtArgs>>): Prisma__TemplateClient<$Result.GetResult<Prisma.$TemplatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Template that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TemplateFindUniqueOrThrowArgs} args - Arguments to find a Template
     * @example
     * // Get one Template
     * const template = await prisma.template.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TemplateFindUniqueOrThrowArgs>(args: SelectSubset<T, TemplateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TemplateClient<$Result.GetResult<Prisma.$TemplatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Template that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateFindFirstArgs} args - Arguments to find a Template
     * @example
     * // Get one Template
     * const template = await prisma.template.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TemplateFindFirstArgs>(args?: SelectSubset<T, TemplateFindFirstArgs<ExtArgs>>): Prisma__TemplateClient<$Result.GetResult<Prisma.$TemplatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Template that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateFindFirstOrThrowArgs} args - Arguments to find a Template
     * @example
     * // Get one Template
     * const template = await prisma.template.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TemplateFindFirstOrThrowArgs>(args?: SelectSubset<T, TemplateFindFirstOrThrowArgs<ExtArgs>>): Prisma__TemplateClient<$Result.GetResult<Prisma.$TemplatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Templates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Templates
     * const templates = await prisma.template.findMany()
     * 
     * // Get first 10 Templates
     * const templates = await prisma.template.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const templateWithIdOnly = await prisma.template.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TemplateFindManyArgs>(args?: SelectSubset<T, TemplateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TemplatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Template.
     * @param {TemplateCreateArgs} args - Arguments to create a Template.
     * @example
     * // Create one Template
     * const Template = await prisma.template.create({
     *   data: {
     *     // ... data to create a Template
     *   }
     * })
     * 
     */
    create<T extends TemplateCreateArgs>(args: SelectSubset<T, TemplateCreateArgs<ExtArgs>>): Prisma__TemplateClient<$Result.GetResult<Prisma.$TemplatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Templates.
     * @param {TemplateCreateManyArgs} args - Arguments to create many Templates.
     * @example
     * // Create many Templates
     * const template = await prisma.template.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TemplateCreateManyArgs>(args?: SelectSubset<T, TemplateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Templates and returns the data saved in the database.
     * @param {TemplateCreateManyAndReturnArgs} args - Arguments to create many Templates.
     * @example
     * // Create many Templates
     * const template = await prisma.template.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Templates and only return the `id`
     * const templateWithIdOnly = await prisma.template.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TemplateCreateManyAndReturnArgs>(args?: SelectSubset<T, TemplateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TemplatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Template.
     * @param {TemplateDeleteArgs} args - Arguments to delete one Template.
     * @example
     * // Delete one Template
     * const Template = await prisma.template.delete({
     *   where: {
     *     // ... filter to delete one Template
     *   }
     * })
     * 
     */
    delete<T extends TemplateDeleteArgs>(args: SelectSubset<T, TemplateDeleteArgs<ExtArgs>>): Prisma__TemplateClient<$Result.GetResult<Prisma.$TemplatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Template.
     * @param {TemplateUpdateArgs} args - Arguments to update one Template.
     * @example
     * // Update one Template
     * const template = await prisma.template.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TemplateUpdateArgs>(args: SelectSubset<T, TemplateUpdateArgs<ExtArgs>>): Prisma__TemplateClient<$Result.GetResult<Prisma.$TemplatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Templates.
     * @param {TemplateDeleteManyArgs} args - Arguments to filter Templates to delete.
     * @example
     * // Delete a few Templates
     * const { count } = await prisma.template.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TemplateDeleteManyArgs>(args?: SelectSubset<T, TemplateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Templates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Templates
     * const template = await prisma.template.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TemplateUpdateManyArgs>(args: SelectSubset<T, TemplateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Templates and returns the data updated in the database.
     * @param {TemplateUpdateManyAndReturnArgs} args - Arguments to update many Templates.
     * @example
     * // Update many Templates
     * const template = await prisma.template.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Templates and only return the `id`
     * const templateWithIdOnly = await prisma.template.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TemplateUpdateManyAndReturnArgs>(args: SelectSubset<T, TemplateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TemplatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Template.
     * @param {TemplateUpsertArgs} args - Arguments to update or create a Template.
     * @example
     * // Update or create a Template
     * const template = await prisma.template.upsert({
     *   create: {
     *     // ... data to create a Template
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Template we want to update
     *   }
     * })
     */
    upsert<T extends TemplateUpsertArgs>(args: SelectSubset<T, TemplateUpsertArgs<ExtArgs>>): Prisma__TemplateClient<$Result.GetResult<Prisma.$TemplatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Templates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateCountArgs} args - Arguments to filter Templates to count.
     * @example
     * // Count the number of Templates
     * const count = await prisma.template.count({
     *   where: {
     *     // ... the filter for the Templates we want to count
     *   }
     * })
    **/
    count<T extends TemplateCountArgs>(
      args?: Subset<T, TemplateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TemplateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Template.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TemplateAggregateArgs>(args: Subset<T, TemplateAggregateArgs>): Prisma.PrismaPromise<GetTemplateAggregateType<T>>

    /**
     * Group by Template.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TemplateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TemplateGroupByArgs['orderBy'] }
        : { orderBy?: TemplateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TemplateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTemplateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Template model
   */
  readonly fields: TemplateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Template.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TemplateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    columns<T extends Template$columnsArgs<ExtArgs> = {}>(args?: Subset<T, Template$columnsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TemplateColumnPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    batches<T extends Template$batchesArgs<ExtArgs> = {}>(args?: Subset<T, Template$batchesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Template model
   */
  interface TemplateFieldRefs {
    readonly id: FieldRef<"Template", 'String'>
    readonly user_id: FieldRef<"Template", 'String'>
    readonly name: FieldRef<"Template", 'String'>
    readonly description: FieldRef<"Template", 'String'>
    readonly date_format: FieldRef<"Template", 'DateFormat'>
    readonly created_at: FieldRef<"Template", 'DateTime'>
    readonly updated_at: FieldRef<"Template", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Template findUnique
   */
  export type TemplateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Template
     */
    select?: TemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Template
     */
    omit?: TemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateInclude<ExtArgs> | null
    /**
     * Filter, which Template to fetch.
     */
    where: TemplateWhereUniqueInput
  }

  /**
   * Template findUniqueOrThrow
   */
  export type TemplateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Template
     */
    select?: TemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Template
     */
    omit?: TemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateInclude<ExtArgs> | null
    /**
     * Filter, which Template to fetch.
     */
    where: TemplateWhereUniqueInput
  }

  /**
   * Template findFirst
   */
  export type TemplateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Template
     */
    select?: TemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Template
     */
    omit?: TemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateInclude<ExtArgs> | null
    /**
     * Filter, which Template to fetch.
     */
    where?: TemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Templates to fetch.
     */
    orderBy?: TemplateOrderByWithRelationInput | TemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Templates.
     */
    cursor?: TemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Templates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Templates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Templates.
     */
    distinct?: TemplateScalarFieldEnum | TemplateScalarFieldEnum[]
  }

  /**
   * Template findFirstOrThrow
   */
  export type TemplateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Template
     */
    select?: TemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Template
     */
    omit?: TemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateInclude<ExtArgs> | null
    /**
     * Filter, which Template to fetch.
     */
    where?: TemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Templates to fetch.
     */
    orderBy?: TemplateOrderByWithRelationInput | TemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Templates.
     */
    cursor?: TemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Templates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Templates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Templates.
     */
    distinct?: TemplateScalarFieldEnum | TemplateScalarFieldEnum[]
  }

  /**
   * Template findMany
   */
  export type TemplateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Template
     */
    select?: TemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Template
     */
    omit?: TemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateInclude<ExtArgs> | null
    /**
     * Filter, which Templates to fetch.
     */
    where?: TemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Templates to fetch.
     */
    orderBy?: TemplateOrderByWithRelationInput | TemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Templates.
     */
    cursor?: TemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Templates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Templates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Templates.
     */
    distinct?: TemplateScalarFieldEnum | TemplateScalarFieldEnum[]
  }

  /**
   * Template create
   */
  export type TemplateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Template
     */
    select?: TemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Template
     */
    omit?: TemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateInclude<ExtArgs> | null
    /**
     * The data needed to create a Template.
     */
    data: XOR<TemplateCreateInput, TemplateUncheckedCreateInput>
  }

  /**
   * Template createMany
   */
  export type TemplateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Templates.
     */
    data: TemplateCreateManyInput | TemplateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Template createManyAndReturn
   */
  export type TemplateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Template
     */
    select?: TemplateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Template
     */
    omit?: TemplateOmit<ExtArgs> | null
    /**
     * The data used to create many Templates.
     */
    data: TemplateCreateManyInput | TemplateCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Template update
   */
  export type TemplateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Template
     */
    select?: TemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Template
     */
    omit?: TemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateInclude<ExtArgs> | null
    /**
     * The data needed to update a Template.
     */
    data: XOR<TemplateUpdateInput, TemplateUncheckedUpdateInput>
    /**
     * Choose, which Template to update.
     */
    where: TemplateWhereUniqueInput
  }

  /**
   * Template updateMany
   */
  export type TemplateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Templates.
     */
    data: XOR<TemplateUpdateManyMutationInput, TemplateUncheckedUpdateManyInput>
    /**
     * Filter which Templates to update
     */
    where?: TemplateWhereInput
    /**
     * Limit how many Templates to update.
     */
    limit?: number
  }

  /**
   * Template updateManyAndReturn
   */
  export type TemplateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Template
     */
    select?: TemplateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Template
     */
    omit?: TemplateOmit<ExtArgs> | null
    /**
     * The data used to update Templates.
     */
    data: XOR<TemplateUpdateManyMutationInput, TemplateUncheckedUpdateManyInput>
    /**
     * Filter which Templates to update
     */
    where?: TemplateWhereInput
    /**
     * Limit how many Templates to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Template upsert
   */
  export type TemplateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Template
     */
    select?: TemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Template
     */
    omit?: TemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateInclude<ExtArgs> | null
    /**
     * The filter to search for the Template to update in case it exists.
     */
    where: TemplateWhereUniqueInput
    /**
     * In case the Template found by the `where` argument doesn't exist, create a new Template with this data.
     */
    create: XOR<TemplateCreateInput, TemplateUncheckedCreateInput>
    /**
     * In case the Template was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TemplateUpdateInput, TemplateUncheckedUpdateInput>
  }

  /**
   * Template delete
   */
  export type TemplateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Template
     */
    select?: TemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Template
     */
    omit?: TemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateInclude<ExtArgs> | null
    /**
     * Filter which Template to delete.
     */
    where: TemplateWhereUniqueInput
  }

  /**
   * Template deleteMany
   */
  export type TemplateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Templates to delete
     */
    where?: TemplateWhereInput
    /**
     * Limit how many Templates to delete.
     */
    limit?: number
  }

  /**
   * Template.columns
   */
  export type Template$columnsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateColumn
     */
    select?: TemplateColumnSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TemplateColumn
     */
    omit?: TemplateColumnOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateColumnInclude<ExtArgs> | null
    where?: TemplateColumnWhereInput
    orderBy?: TemplateColumnOrderByWithRelationInput | TemplateColumnOrderByWithRelationInput[]
    cursor?: TemplateColumnWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TemplateColumnScalarFieldEnum | TemplateColumnScalarFieldEnum[]
  }

  /**
   * Template.batches
   */
  export type Template$batchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    where?: BatchWhereInput
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    cursor?: BatchWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BatchScalarFieldEnum | BatchScalarFieldEnum[]
  }

  /**
   * Template without action
   */
  export type TemplateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Template
     */
    select?: TemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Template
     */
    omit?: TemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateInclude<ExtArgs> | null
  }


  /**
   * Model TemplateColumn
   */

  export type AggregateTemplateColumn = {
    _count: TemplateColumnCountAggregateOutputType | null
    _avg: TemplateColumnAvgAggregateOutputType | null
    _sum: TemplateColumnSumAggregateOutputType | null
    _min: TemplateColumnMinAggregateOutputType | null
    _max: TemplateColumnMaxAggregateOutputType | null
  }

  export type TemplateColumnAvgAggregateOutputType = {
    position: number | null
  }

  export type TemplateColumnSumAggregateOutputType = {
    position: number | null
  }

  export type TemplateColumnMinAggregateOutputType = {
    id: string | null
    template_id: string | null
    position: number | null
    name: string | null
    type: $Enums.ColumnType | null
    semantic: $Enums.ColumnSemantic | null
    required: boolean | null
    description: string | null
  }

  export type TemplateColumnMaxAggregateOutputType = {
    id: string | null
    template_id: string | null
    position: number | null
    name: string | null
    type: $Enums.ColumnType | null
    semantic: $Enums.ColumnSemantic | null
    required: boolean | null
    description: string | null
  }

  export type TemplateColumnCountAggregateOutputType = {
    id: number
    template_id: number
    position: number
    name: number
    type: number
    semantic: number
    required: number
    description: number
    _all: number
  }


  export type TemplateColumnAvgAggregateInputType = {
    position?: true
  }

  export type TemplateColumnSumAggregateInputType = {
    position?: true
  }

  export type TemplateColumnMinAggregateInputType = {
    id?: true
    template_id?: true
    position?: true
    name?: true
    type?: true
    semantic?: true
    required?: true
    description?: true
  }

  export type TemplateColumnMaxAggregateInputType = {
    id?: true
    template_id?: true
    position?: true
    name?: true
    type?: true
    semantic?: true
    required?: true
    description?: true
  }

  export type TemplateColumnCountAggregateInputType = {
    id?: true
    template_id?: true
    position?: true
    name?: true
    type?: true
    semantic?: true
    required?: true
    description?: true
    _all?: true
  }

  export type TemplateColumnAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TemplateColumn to aggregate.
     */
    where?: TemplateColumnWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TemplateColumns to fetch.
     */
    orderBy?: TemplateColumnOrderByWithRelationInput | TemplateColumnOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TemplateColumnWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TemplateColumns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TemplateColumns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TemplateColumns
    **/
    _count?: true | TemplateColumnCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TemplateColumnAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TemplateColumnSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TemplateColumnMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TemplateColumnMaxAggregateInputType
  }

  export type GetTemplateColumnAggregateType<T extends TemplateColumnAggregateArgs> = {
        [P in keyof T & keyof AggregateTemplateColumn]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTemplateColumn[P]>
      : GetScalarType<T[P], AggregateTemplateColumn[P]>
  }




  export type TemplateColumnGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TemplateColumnWhereInput
    orderBy?: TemplateColumnOrderByWithAggregationInput | TemplateColumnOrderByWithAggregationInput[]
    by: TemplateColumnScalarFieldEnum[] | TemplateColumnScalarFieldEnum
    having?: TemplateColumnScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TemplateColumnCountAggregateInputType | true
    _avg?: TemplateColumnAvgAggregateInputType
    _sum?: TemplateColumnSumAggregateInputType
    _min?: TemplateColumnMinAggregateInputType
    _max?: TemplateColumnMaxAggregateInputType
  }

  export type TemplateColumnGroupByOutputType = {
    id: string
    template_id: string
    position: number
    name: string
    type: $Enums.ColumnType
    semantic: $Enums.ColumnSemantic
    required: boolean
    description: string | null
    _count: TemplateColumnCountAggregateOutputType | null
    _avg: TemplateColumnAvgAggregateOutputType | null
    _sum: TemplateColumnSumAggregateOutputType | null
    _min: TemplateColumnMinAggregateOutputType | null
    _max: TemplateColumnMaxAggregateOutputType | null
  }

  type GetTemplateColumnGroupByPayload<T extends TemplateColumnGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TemplateColumnGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TemplateColumnGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TemplateColumnGroupByOutputType[P]>
            : GetScalarType<T[P], TemplateColumnGroupByOutputType[P]>
        }
      >
    >


  export type TemplateColumnSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    template_id?: boolean
    position?: boolean
    name?: boolean
    type?: boolean
    semantic?: boolean
    required?: boolean
    description?: boolean
    template?: boolean | TemplateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["templateColumn"]>

  export type TemplateColumnSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    template_id?: boolean
    position?: boolean
    name?: boolean
    type?: boolean
    semantic?: boolean
    required?: boolean
    description?: boolean
    template?: boolean | TemplateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["templateColumn"]>

  export type TemplateColumnSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    template_id?: boolean
    position?: boolean
    name?: boolean
    type?: boolean
    semantic?: boolean
    required?: boolean
    description?: boolean
    template?: boolean | TemplateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["templateColumn"]>

  export type TemplateColumnSelectScalar = {
    id?: boolean
    template_id?: boolean
    position?: boolean
    name?: boolean
    type?: boolean
    semantic?: boolean
    required?: boolean
    description?: boolean
  }

  export type TemplateColumnOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "template_id" | "position" | "name" | "type" | "semantic" | "required" | "description", ExtArgs["result"]["templateColumn"]>
  export type TemplateColumnInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    template?: boolean | TemplateDefaultArgs<ExtArgs>
  }
  export type TemplateColumnIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    template?: boolean | TemplateDefaultArgs<ExtArgs>
  }
  export type TemplateColumnIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    template?: boolean | TemplateDefaultArgs<ExtArgs>
  }

  export type $TemplateColumnPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TemplateColumn"
    objects: {
      template: Prisma.$TemplatePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      template_id: string
      position: number
      name: string
      type: $Enums.ColumnType
      semantic: $Enums.ColumnSemantic
      required: boolean
      description: string | null
    }, ExtArgs["result"]["templateColumn"]>
    composites: {}
  }

  type TemplateColumnGetPayload<S extends boolean | null | undefined | TemplateColumnDefaultArgs> = $Result.GetResult<Prisma.$TemplateColumnPayload, S>

  type TemplateColumnCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TemplateColumnFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TemplateColumnCountAggregateInputType | true
    }

  export interface TemplateColumnDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TemplateColumn'], meta: { name: 'TemplateColumn' } }
    /**
     * Find zero or one TemplateColumn that matches the filter.
     * @param {TemplateColumnFindUniqueArgs} args - Arguments to find a TemplateColumn
     * @example
     * // Get one TemplateColumn
     * const templateColumn = await prisma.templateColumn.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TemplateColumnFindUniqueArgs>(args: SelectSubset<T, TemplateColumnFindUniqueArgs<ExtArgs>>): Prisma__TemplateColumnClient<$Result.GetResult<Prisma.$TemplateColumnPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TemplateColumn that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TemplateColumnFindUniqueOrThrowArgs} args - Arguments to find a TemplateColumn
     * @example
     * // Get one TemplateColumn
     * const templateColumn = await prisma.templateColumn.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TemplateColumnFindUniqueOrThrowArgs>(args: SelectSubset<T, TemplateColumnFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TemplateColumnClient<$Result.GetResult<Prisma.$TemplateColumnPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TemplateColumn that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateColumnFindFirstArgs} args - Arguments to find a TemplateColumn
     * @example
     * // Get one TemplateColumn
     * const templateColumn = await prisma.templateColumn.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TemplateColumnFindFirstArgs>(args?: SelectSubset<T, TemplateColumnFindFirstArgs<ExtArgs>>): Prisma__TemplateColumnClient<$Result.GetResult<Prisma.$TemplateColumnPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TemplateColumn that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateColumnFindFirstOrThrowArgs} args - Arguments to find a TemplateColumn
     * @example
     * // Get one TemplateColumn
     * const templateColumn = await prisma.templateColumn.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TemplateColumnFindFirstOrThrowArgs>(args?: SelectSubset<T, TemplateColumnFindFirstOrThrowArgs<ExtArgs>>): Prisma__TemplateColumnClient<$Result.GetResult<Prisma.$TemplateColumnPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TemplateColumns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateColumnFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TemplateColumns
     * const templateColumns = await prisma.templateColumn.findMany()
     * 
     * // Get first 10 TemplateColumns
     * const templateColumns = await prisma.templateColumn.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const templateColumnWithIdOnly = await prisma.templateColumn.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TemplateColumnFindManyArgs>(args?: SelectSubset<T, TemplateColumnFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TemplateColumnPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TemplateColumn.
     * @param {TemplateColumnCreateArgs} args - Arguments to create a TemplateColumn.
     * @example
     * // Create one TemplateColumn
     * const TemplateColumn = await prisma.templateColumn.create({
     *   data: {
     *     // ... data to create a TemplateColumn
     *   }
     * })
     * 
     */
    create<T extends TemplateColumnCreateArgs>(args: SelectSubset<T, TemplateColumnCreateArgs<ExtArgs>>): Prisma__TemplateColumnClient<$Result.GetResult<Prisma.$TemplateColumnPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TemplateColumns.
     * @param {TemplateColumnCreateManyArgs} args - Arguments to create many TemplateColumns.
     * @example
     * // Create many TemplateColumns
     * const templateColumn = await prisma.templateColumn.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TemplateColumnCreateManyArgs>(args?: SelectSubset<T, TemplateColumnCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TemplateColumns and returns the data saved in the database.
     * @param {TemplateColumnCreateManyAndReturnArgs} args - Arguments to create many TemplateColumns.
     * @example
     * // Create many TemplateColumns
     * const templateColumn = await prisma.templateColumn.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TemplateColumns and only return the `id`
     * const templateColumnWithIdOnly = await prisma.templateColumn.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TemplateColumnCreateManyAndReturnArgs>(args?: SelectSubset<T, TemplateColumnCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TemplateColumnPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TemplateColumn.
     * @param {TemplateColumnDeleteArgs} args - Arguments to delete one TemplateColumn.
     * @example
     * // Delete one TemplateColumn
     * const TemplateColumn = await prisma.templateColumn.delete({
     *   where: {
     *     // ... filter to delete one TemplateColumn
     *   }
     * })
     * 
     */
    delete<T extends TemplateColumnDeleteArgs>(args: SelectSubset<T, TemplateColumnDeleteArgs<ExtArgs>>): Prisma__TemplateColumnClient<$Result.GetResult<Prisma.$TemplateColumnPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TemplateColumn.
     * @param {TemplateColumnUpdateArgs} args - Arguments to update one TemplateColumn.
     * @example
     * // Update one TemplateColumn
     * const templateColumn = await prisma.templateColumn.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TemplateColumnUpdateArgs>(args: SelectSubset<T, TemplateColumnUpdateArgs<ExtArgs>>): Prisma__TemplateColumnClient<$Result.GetResult<Prisma.$TemplateColumnPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TemplateColumns.
     * @param {TemplateColumnDeleteManyArgs} args - Arguments to filter TemplateColumns to delete.
     * @example
     * // Delete a few TemplateColumns
     * const { count } = await prisma.templateColumn.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TemplateColumnDeleteManyArgs>(args?: SelectSubset<T, TemplateColumnDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TemplateColumns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateColumnUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TemplateColumns
     * const templateColumn = await prisma.templateColumn.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TemplateColumnUpdateManyArgs>(args: SelectSubset<T, TemplateColumnUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TemplateColumns and returns the data updated in the database.
     * @param {TemplateColumnUpdateManyAndReturnArgs} args - Arguments to update many TemplateColumns.
     * @example
     * // Update many TemplateColumns
     * const templateColumn = await prisma.templateColumn.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TemplateColumns and only return the `id`
     * const templateColumnWithIdOnly = await prisma.templateColumn.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TemplateColumnUpdateManyAndReturnArgs>(args: SelectSubset<T, TemplateColumnUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TemplateColumnPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TemplateColumn.
     * @param {TemplateColumnUpsertArgs} args - Arguments to update or create a TemplateColumn.
     * @example
     * // Update or create a TemplateColumn
     * const templateColumn = await prisma.templateColumn.upsert({
     *   create: {
     *     // ... data to create a TemplateColumn
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TemplateColumn we want to update
     *   }
     * })
     */
    upsert<T extends TemplateColumnUpsertArgs>(args: SelectSubset<T, TemplateColumnUpsertArgs<ExtArgs>>): Prisma__TemplateColumnClient<$Result.GetResult<Prisma.$TemplateColumnPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TemplateColumns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateColumnCountArgs} args - Arguments to filter TemplateColumns to count.
     * @example
     * // Count the number of TemplateColumns
     * const count = await prisma.templateColumn.count({
     *   where: {
     *     // ... the filter for the TemplateColumns we want to count
     *   }
     * })
    **/
    count<T extends TemplateColumnCountArgs>(
      args?: Subset<T, TemplateColumnCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TemplateColumnCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TemplateColumn.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateColumnAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TemplateColumnAggregateArgs>(args: Subset<T, TemplateColumnAggregateArgs>): Prisma.PrismaPromise<GetTemplateColumnAggregateType<T>>

    /**
     * Group by TemplateColumn.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TemplateColumnGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TemplateColumnGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TemplateColumnGroupByArgs['orderBy'] }
        : { orderBy?: TemplateColumnGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TemplateColumnGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTemplateColumnGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TemplateColumn model
   */
  readonly fields: TemplateColumnFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TemplateColumn.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TemplateColumnClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    template<T extends TemplateDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TemplateDefaultArgs<ExtArgs>>): Prisma__TemplateClient<$Result.GetResult<Prisma.$TemplatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TemplateColumn model
   */
  interface TemplateColumnFieldRefs {
    readonly id: FieldRef<"TemplateColumn", 'String'>
    readonly template_id: FieldRef<"TemplateColumn", 'String'>
    readonly position: FieldRef<"TemplateColumn", 'Int'>
    readonly name: FieldRef<"TemplateColumn", 'String'>
    readonly type: FieldRef<"TemplateColumn", 'ColumnType'>
    readonly semantic: FieldRef<"TemplateColumn", 'ColumnSemantic'>
    readonly required: FieldRef<"TemplateColumn", 'Boolean'>
    readonly description: FieldRef<"TemplateColumn", 'String'>
  }
    

  // Custom InputTypes
  /**
   * TemplateColumn findUnique
   */
  export type TemplateColumnFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateColumn
     */
    select?: TemplateColumnSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TemplateColumn
     */
    omit?: TemplateColumnOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateColumnInclude<ExtArgs> | null
    /**
     * Filter, which TemplateColumn to fetch.
     */
    where: TemplateColumnWhereUniqueInput
  }

  /**
   * TemplateColumn findUniqueOrThrow
   */
  export type TemplateColumnFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateColumn
     */
    select?: TemplateColumnSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TemplateColumn
     */
    omit?: TemplateColumnOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateColumnInclude<ExtArgs> | null
    /**
     * Filter, which TemplateColumn to fetch.
     */
    where: TemplateColumnWhereUniqueInput
  }

  /**
   * TemplateColumn findFirst
   */
  export type TemplateColumnFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateColumn
     */
    select?: TemplateColumnSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TemplateColumn
     */
    omit?: TemplateColumnOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateColumnInclude<ExtArgs> | null
    /**
     * Filter, which TemplateColumn to fetch.
     */
    where?: TemplateColumnWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TemplateColumns to fetch.
     */
    orderBy?: TemplateColumnOrderByWithRelationInput | TemplateColumnOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TemplateColumns.
     */
    cursor?: TemplateColumnWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TemplateColumns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TemplateColumns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TemplateColumns.
     */
    distinct?: TemplateColumnScalarFieldEnum | TemplateColumnScalarFieldEnum[]
  }

  /**
   * TemplateColumn findFirstOrThrow
   */
  export type TemplateColumnFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateColumn
     */
    select?: TemplateColumnSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TemplateColumn
     */
    omit?: TemplateColumnOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateColumnInclude<ExtArgs> | null
    /**
     * Filter, which TemplateColumn to fetch.
     */
    where?: TemplateColumnWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TemplateColumns to fetch.
     */
    orderBy?: TemplateColumnOrderByWithRelationInput | TemplateColumnOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TemplateColumns.
     */
    cursor?: TemplateColumnWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TemplateColumns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TemplateColumns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TemplateColumns.
     */
    distinct?: TemplateColumnScalarFieldEnum | TemplateColumnScalarFieldEnum[]
  }

  /**
   * TemplateColumn findMany
   */
  export type TemplateColumnFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateColumn
     */
    select?: TemplateColumnSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TemplateColumn
     */
    omit?: TemplateColumnOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateColumnInclude<ExtArgs> | null
    /**
     * Filter, which TemplateColumns to fetch.
     */
    where?: TemplateColumnWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TemplateColumns to fetch.
     */
    orderBy?: TemplateColumnOrderByWithRelationInput | TemplateColumnOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TemplateColumns.
     */
    cursor?: TemplateColumnWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TemplateColumns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TemplateColumns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TemplateColumns.
     */
    distinct?: TemplateColumnScalarFieldEnum | TemplateColumnScalarFieldEnum[]
  }

  /**
   * TemplateColumn create
   */
  export type TemplateColumnCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateColumn
     */
    select?: TemplateColumnSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TemplateColumn
     */
    omit?: TemplateColumnOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateColumnInclude<ExtArgs> | null
    /**
     * The data needed to create a TemplateColumn.
     */
    data: XOR<TemplateColumnCreateInput, TemplateColumnUncheckedCreateInput>
  }

  /**
   * TemplateColumn createMany
   */
  export type TemplateColumnCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TemplateColumns.
     */
    data: TemplateColumnCreateManyInput | TemplateColumnCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TemplateColumn createManyAndReturn
   */
  export type TemplateColumnCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateColumn
     */
    select?: TemplateColumnSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TemplateColumn
     */
    omit?: TemplateColumnOmit<ExtArgs> | null
    /**
     * The data used to create many TemplateColumns.
     */
    data: TemplateColumnCreateManyInput | TemplateColumnCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateColumnIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TemplateColumn update
   */
  export type TemplateColumnUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateColumn
     */
    select?: TemplateColumnSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TemplateColumn
     */
    omit?: TemplateColumnOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateColumnInclude<ExtArgs> | null
    /**
     * The data needed to update a TemplateColumn.
     */
    data: XOR<TemplateColumnUpdateInput, TemplateColumnUncheckedUpdateInput>
    /**
     * Choose, which TemplateColumn to update.
     */
    where: TemplateColumnWhereUniqueInput
  }

  /**
   * TemplateColumn updateMany
   */
  export type TemplateColumnUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TemplateColumns.
     */
    data: XOR<TemplateColumnUpdateManyMutationInput, TemplateColumnUncheckedUpdateManyInput>
    /**
     * Filter which TemplateColumns to update
     */
    where?: TemplateColumnWhereInput
    /**
     * Limit how many TemplateColumns to update.
     */
    limit?: number
  }

  /**
   * TemplateColumn updateManyAndReturn
   */
  export type TemplateColumnUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateColumn
     */
    select?: TemplateColumnSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TemplateColumn
     */
    omit?: TemplateColumnOmit<ExtArgs> | null
    /**
     * The data used to update TemplateColumns.
     */
    data: XOR<TemplateColumnUpdateManyMutationInput, TemplateColumnUncheckedUpdateManyInput>
    /**
     * Filter which TemplateColumns to update
     */
    where?: TemplateColumnWhereInput
    /**
     * Limit how many TemplateColumns to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateColumnIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TemplateColumn upsert
   */
  export type TemplateColumnUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateColumn
     */
    select?: TemplateColumnSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TemplateColumn
     */
    omit?: TemplateColumnOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateColumnInclude<ExtArgs> | null
    /**
     * The filter to search for the TemplateColumn to update in case it exists.
     */
    where: TemplateColumnWhereUniqueInput
    /**
     * In case the TemplateColumn found by the `where` argument doesn't exist, create a new TemplateColumn with this data.
     */
    create: XOR<TemplateColumnCreateInput, TemplateColumnUncheckedCreateInput>
    /**
     * In case the TemplateColumn was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TemplateColumnUpdateInput, TemplateColumnUncheckedUpdateInput>
  }

  /**
   * TemplateColumn delete
   */
  export type TemplateColumnDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateColumn
     */
    select?: TemplateColumnSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TemplateColumn
     */
    omit?: TemplateColumnOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateColumnInclude<ExtArgs> | null
    /**
     * Filter which TemplateColumn to delete.
     */
    where: TemplateColumnWhereUniqueInput
  }

  /**
   * TemplateColumn deleteMany
   */
  export type TemplateColumnDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TemplateColumns to delete
     */
    where?: TemplateColumnWhereInput
    /**
     * Limit how many TemplateColumns to delete.
     */
    limit?: number
  }

  /**
   * TemplateColumn without action
   */
  export type TemplateColumnDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TemplateColumn
     */
    select?: TemplateColumnSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TemplateColumn
     */
    omit?: TemplateColumnOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateColumnInclude<ExtArgs> | null
  }


  /**
   * Model Batch
   */

  export type AggregateBatch = {
    _count: BatchCountAggregateOutputType | null
    _min: BatchMinAggregateOutputType | null
    _max: BatchMaxAggregateOutputType | null
  }

  export type BatchMinAggregateOutputType = {
    id: string | null
    user_id: string | null
    template_id: string | null
    template_name: string | null
    date_format: $Enums.DateFormat | null
    name: string | null
    processing_completed_at: Date | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type BatchMaxAggregateOutputType = {
    id: string | null
    user_id: string | null
    template_id: string | null
    template_name: string | null
    date_format: $Enums.DateFormat | null
    name: string | null
    processing_completed_at: Date | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type BatchCountAggregateOutputType = {
    id: number
    user_id: number
    template_id: number
    template_name: number
    columns: number
    date_format: number
    name: number
    processing_completed_at: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type BatchMinAggregateInputType = {
    id?: true
    user_id?: true
    template_id?: true
    template_name?: true
    date_format?: true
    name?: true
    processing_completed_at?: true
    created_at?: true
    updated_at?: true
  }

  export type BatchMaxAggregateInputType = {
    id?: true
    user_id?: true
    template_id?: true
    template_name?: true
    date_format?: true
    name?: true
    processing_completed_at?: true
    created_at?: true
    updated_at?: true
  }

  export type BatchCountAggregateInputType = {
    id?: true
    user_id?: true
    template_id?: true
    template_name?: true
    columns?: true
    date_format?: true
    name?: true
    processing_completed_at?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type BatchAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Batch to aggregate.
     */
    where?: BatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batches to fetch.
     */
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Batches
    **/
    _count?: true | BatchCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BatchMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BatchMaxAggregateInputType
  }

  export type GetBatchAggregateType<T extends BatchAggregateArgs> = {
        [P in keyof T & keyof AggregateBatch]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBatch[P]>
      : GetScalarType<T[P], AggregateBatch[P]>
  }




  export type BatchGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BatchWhereInput
    orderBy?: BatchOrderByWithAggregationInput | BatchOrderByWithAggregationInput[]
    by: BatchScalarFieldEnum[] | BatchScalarFieldEnum
    having?: BatchScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BatchCountAggregateInputType | true
    _min?: BatchMinAggregateInputType
    _max?: BatchMaxAggregateInputType
  }

  export type BatchGroupByOutputType = {
    id: string
    user_id: string
    template_id: string | null
    template_name: string
    columns: JsonValue
    date_format: $Enums.DateFormat
    name: string
    processing_completed_at: Date | null
    created_at: Date
    updated_at: Date
    _count: BatchCountAggregateOutputType | null
    _min: BatchMinAggregateOutputType | null
    _max: BatchMaxAggregateOutputType | null
  }

  type GetBatchGroupByPayload<T extends BatchGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BatchGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BatchGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BatchGroupByOutputType[P]>
            : GetScalarType<T[P], BatchGroupByOutputType[P]>
        }
      >
    >


  export type BatchSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    template_id?: boolean
    template_name?: boolean
    columns?: boolean
    date_format?: boolean
    name?: boolean
    processing_completed_at?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    template?: boolean | Batch$templateArgs<ExtArgs>
    documents?: boolean | Batch$documentsArgs<ExtArgs>
    exports?: boolean | Batch$exportsArgs<ExtArgs>
    _count?: boolean | BatchCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["batch"]>

  export type BatchSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    template_id?: boolean
    template_name?: boolean
    columns?: boolean
    date_format?: boolean
    name?: boolean
    processing_completed_at?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    template?: boolean | Batch$templateArgs<ExtArgs>
  }, ExtArgs["result"]["batch"]>

  export type BatchSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    template_id?: boolean
    template_name?: boolean
    columns?: boolean
    date_format?: boolean
    name?: boolean
    processing_completed_at?: boolean
    created_at?: boolean
    updated_at?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    template?: boolean | Batch$templateArgs<ExtArgs>
  }, ExtArgs["result"]["batch"]>

  export type BatchSelectScalar = {
    id?: boolean
    user_id?: boolean
    template_id?: boolean
    template_name?: boolean
    columns?: boolean
    date_format?: boolean
    name?: boolean
    processing_completed_at?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type BatchOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "template_id" | "template_name" | "columns" | "date_format" | "name" | "processing_completed_at" | "created_at" | "updated_at", ExtArgs["result"]["batch"]>
  export type BatchInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    template?: boolean | Batch$templateArgs<ExtArgs>
    documents?: boolean | Batch$documentsArgs<ExtArgs>
    exports?: boolean | Batch$exportsArgs<ExtArgs>
    _count?: boolean | BatchCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type BatchIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    template?: boolean | Batch$templateArgs<ExtArgs>
  }
  export type BatchIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    template?: boolean | Batch$templateArgs<ExtArgs>
  }

  export type $BatchPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Batch"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      template: Prisma.$TemplatePayload<ExtArgs> | null
      documents: Prisma.$DocumentPayload<ExtArgs>[]
      exports: Prisma.$ExportPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      user_id: string
      template_id: string | null
      template_name: string
      columns: Prisma.JsonValue
      date_format: $Enums.DateFormat
      name: string
      processing_completed_at: Date | null
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["batch"]>
    composites: {}
  }

  type BatchGetPayload<S extends boolean | null | undefined | BatchDefaultArgs> = $Result.GetResult<Prisma.$BatchPayload, S>

  type BatchCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BatchFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BatchCountAggregateInputType | true
    }

  export interface BatchDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Batch'], meta: { name: 'Batch' } }
    /**
     * Find zero or one Batch that matches the filter.
     * @param {BatchFindUniqueArgs} args - Arguments to find a Batch
     * @example
     * // Get one Batch
     * const batch = await prisma.batch.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BatchFindUniqueArgs>(args: SelectSubset<T, BatchFindUniqueArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Batch that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BatchFindUniqueOrThrowArgs} args - Arguments to find a Batch
     * @example
     * // Get one Batch
     * const batch = await prisma.batch.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BatchFindUniqueOrThrowArgs>(args: SelectSubset<T, BatchFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Batch that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchFindFirstArgs} args - Arguments to find a Batch
     * @example
     * // Get one Batch
     * const batch = await prisma.batch.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BatchFindFirstArgs>(args?: SelectSubset<T, BatchFindFirstArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Batch that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchFindFirstOrThrowArgs} args - Arguments to find a Batch
     * @example
     * // Get one Batch
     * const batch = await prisma.batch.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BatchFindFirstOrThrowArgs>(args?: SelectSubset<T, BatchFindFirstOrThrowArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Batches that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Batches
     * const batches = await prisma.batch.findMany()
     * 
     * // Get first 10 Batches
     * const batches = await prisma.batch.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const batchWithIdOnly = await prisma.batch.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BatchFindManyArgs>(args?: SelectSubset<T, BatchFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Batch.
     * @param {BatchCreateArgs} args - Arguments to create a Batch.
     * @example
     * // Create one Batch
     * const Batch = await prisma.batch.create({
     *   data: {
     *     // ... data to create a Batch
     *   }
     * })
     * 
     */
    create<T extends BatchCreateArgs>(args: SelectSubset<T, BatchCreateArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Batches.
     * @param {BatchCreateManyArgs} args - Arguments to create many Batches.
     * @example
     * // Create many Batches
     * const batch = await prisma.batch.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BatchCreateManyArgs>(args?: SelectSubset<T, BatchCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Batches and returns the data saved in the database.
     * @param {BatchCreateManyAndReturnArgs} args - Arguments to create many Batches.
     * @example
     * // Create many Batches
     * const batch = await prisma.batch.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Batches and only return the `id`
     * const batchWithIdOnly = await prisma.batch.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BatchCreateManyAndReturnArgs>(args?: SelectSubset<T, BatchCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Batch.
     * @param {BatchDeleteArgs} args - Arguments to delete one Batch.
     * @example
     * // Delete one Batch
     * const Batch = await prisma.batch.delete({
     *   where: {
     *     // ... filter to delete one Batch
     *   }
     * })
     * 
     */
    delete<T extends BatchDeleteArgs>(args: SelectSubset<T, BatchDeleteArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Batch.
     * @param {BatchUpdateArgs} args - Arguments to update one Batch.
     * @example
     * // Update one Batch
     * const batch = await prisma.batch.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BatchUpdateArgs>(args: SelectSubset<T, BatchUpdateArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Batches.
     * @param {BatchDeleteManyArgs} args - Arguments to filter Batches to delete.
     * @example
     * // Delete a few Batches
     * const { count } = await prisma.batch.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BatchDeleteManyArgs>(args?: SelectSubset<T, BatchDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Batches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Batches
     * const batch = await prisma.batch.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BatchUpdateManyArgs>(args: SelectSubset<T, BatchUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Batches and returns the data updated in the database.
     * @param {BatchUpdateManyAndReturnArgs} args - Arguments to update many Batches.
     * @example
     * // Update many Batches
     * const batch = await prisma.batch.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Batches and only return the `id`
     * const batchWithIdOnly = await prisma.batch.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BatchUpdateManyAndReturnArgs>(args: SelectSubset<T, BatchUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Batch.
     * @param {BatchUpsertArgs} args - Arguments to update or create a Batch.
     * @example
     * // Update or create a Batch
     * const batch = await prisma.batch.upsert({
     *   create: {
     *     // ... data to create a Batch
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Batch we want to update
     *   }
     * })
     */
    upsert<T extends BatchUpsertArgs>(args: SelectSubset<T, BatchUpsertArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Batches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchCountArgs} args - Arguments to filter Batches to count.
     * @example
     * // Count the number of Batches
     * const count = await prisma.batch.count({
     *   where: {
     *     // ... the filter for the Batches we want to count
     *   }
     * })
    **/
    count<T extends BatchCountArgs>(
      args?: Subset<T, BatchCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BatchCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Batch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BatchAggregateArgs>(args: Subset<T, BatchAggregateArgs>): Prisma.PrismaPromise<GetBatchAggregateType<T>>

    /**
     * Group by Batch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BatchGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BatchGroupByArgs['orderBy'] }
        : { orderBy?: BatchGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BatchGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBatchGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Batch model
   */
  readonly fields: BatchFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Batch.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BatchClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    template<T extends Batch$templateArgs<ExtArgs> = {}>(args?: Subset<T, Batch$templateArgs<ExtArgs>>): Prisma__TemplateClient<$Result.GetResult<Prisma.$TemplatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    documents<T extends Batch$documentsArgs<ExtArgs> = {}>(args?: Subset<T, Batch$documentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    exports<T extends Batch$exportsArgs<ExtArgs> = {}>(args?: Subset<T, Batch$exportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Batch model
   */
  interface BatchFieldRefs {
    readonly id: FieldRef<"Batch", 'String'>
    readonly user_id: FieldRef<"Batch", 'String'>
    readonly template_id: FieldRef<"Batch", 'String'>
    readonly template_name: FieldRef<"Batch", 'String'>
    readonly columns: FieldRef<"Batch", 'Json'>
    readonly date_format: FieldRef<"Batch", 'DateFormat'>
    readonly name: FieldRef<"Batch", 'String'>
    readonly processing_completed_at: FieldRef<"Batch", 'DateTime'>
    readonly created_at: FieldRef<"Batch", 'DateTime'>
    readonly updated_at: FieldRef<"Batch", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Batch findUnique
   */
  export type BatchFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter, which Batch to fetch.
     */
    where: BatchWhereUniqueInput
  }

  /**
   * Batch findUniqueOrThrow
   */
  export type BatchFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter, which Batch to fetch.
     */
    where: BatchWhereUniqueInput
  }

  /**
   * Batch findFirst
   */
  export type BatchFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter, which Batch to fetch.
     */
    where?: BatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batches to fetch.
     */
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Batches.
     */
    cursor?: BatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Batches.
     */
    distinct?: BatchScalarFieldEnum | BatchScalarFieldEnum[]
  }

  /**
   * Batch findFirstOrThrow
   */
  export type BatchFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter, which Batch to fetch.
     */
    where?: BatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batches to fetch.
     */
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Batches.
     */
    cursor?: BatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Batches.
     */
    distinct?: BatchScalarFieldEnum | BatchScalarFieldEnum[]
  }

  /**
   * Batch findMany
   */
  export type BatchFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter, which Batches to fetch.
     */
    where?: BatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batches to fetch.
     */
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Batches.
     */
    cursor?: BatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Batches.
     */
    distinct?: BatchScalarFieldEnum | BatchScalarFieldEnum[]
  }

  /**
   * Batch create
   */
  export type BatchCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * The data needed to create a Batch.
     */
    data: XOR<BatchCreateInput, BatchUncheckedCreateInput>
  }

  /**
   * Batch createMany
   */
  export type BatchCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Batches.
     */
    data: BatchCreateManyInput | BatchCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Batch createManyAndReturn
   */
  export type BatchCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * The data used to create many Batches.
     */
    data: BatchCreateManyInput | BatchCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Batch update
   */
  export type BatchUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * The data needed to update a Batch.
     */
    data: XOR<BatchUpdateInput, BatchUncheckedUpdateInput>
    /**
     * Choose, which Batch to update.
     */
    where: BatchWhereUniqueInput
  }

  /**
   * Batch updateMany
   */
  export type BatchUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Batches.
     */
    data: XOR<BatchUpdateManyMutationInput, BatchUncheckedUpdateManyInput>
    /**
     * Filter which Batches to update
     */
    where?: BatchWhereInput
    /**
     * Limit how many Batches to update.
     */
    limit?: number
  }

  /**
   * Batch updateManyAndReturn
   */
  export type BatchUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * The data used to update Batches.
     */
    data: XOR<BatchUpdateManyMutationInput, BatchUncheckedUpdateManyInput>
    /**
     * Filter which Batches to update
     */
    where?: BatchWhereInput
    /**
     * Limit how many Batches to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Batch upsert
   */
  export type BatchUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * The filter to search for the Batch to update in case it exists.
     */
    where: BatchWhereUniqueInput
    /**
     * In case the Batch found by the `where` argument doesn't exist, create a new Batch with this data.
     */
    create: XOR<BatchCreateInput, BatchUncheckedCreateInput>
    /**
     * In case the Batch was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BatchUpdateInput, BatchUncheckedUpdateInput>
  }

  /**
   * Batch delete
   */
  export type BatchDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter which Batch to delete.
     */
    where: BatchWhereUniqueInput
  }

  /**
   * Batch deleteMany
   */
  export type BatchDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Batches to delete
     */
    where?: BatchWhereInput
    /**
     * Limit how many Batches to delete.
     */
    limit?: number
  }

  /**
   * Batch.template
   */
  export type Batch$templateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Template
     */
    select?: TemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Template
     */
    omit?: TemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TemplateInclude<ExtArgs> | null
    where?: TemplateWhereInput
  }

  /**
   * Batch.documents
   */
  export type Batch$documentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    where?: DocumentWhereInput
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    cursor?: DocumentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Batch.exports
   */
  export type Batch$exportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export
     */
    select?: ExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export
     */
    omit?: ExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExportInclude<ExtArgs> | null
    where?: ExportWhereInput
    orderBy?: ExportOrderByWithRelationInput | ExportOrderByWithRelationInput[]
    cursor?: ExportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExportScalarFieldEnum | ExportScalarFieldEnum[]
  }

  /**
   * Batch without action
   */
  export type BatchDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
  }


  /**
   * Model Document
   */

  export type AggregateDocument = {
    _count: DocumentCountAggregateOutputType | null
    _avg: DocumentAvgAggregateOutputType | null
    _sum: DocumentSumAggregateOutputType | null
    _min: DocumentMinAggregateOutputType | null
    _max: DocumentMaxAggregateOutputType | null
  }

  export type DocumentAvgAggregateOutputType = {
    size_bytes: number | null
    page_count: number | null
    attempts: number | null
    error_count: number | null
    warning_count: number | null
    missing_count: number | null
    low_confidence_count: number | null
  }

  export type DocumentSumAggregateOutputType = {
    size_bytes: number | null
    page_count: number | null
    attempts: number | null
    error_count: number | null
    warning_count: number | null
    missing_count: number | null
    low_confidence_count: number | null
  }

  export type DocumentMinAggregateOutputType = {
    id: string | null
    batch_id: string | null
    user_id: string | null
    file_name: string | null
    mime_type: string | null
    file_type: string | null
    size_bytes: number | null
    page_count: number | null
    content_hash: string | null
    status: $Enums.DocumentStatus | null
    attempts: number | null
    last_error: string | null
    needs_file: boolean | null
    next_attempt_at: Date | null
    processing_started_at: Date | null
    text_extracted_at: Date | null
    processed_at: Date | null
    approved_at: Date | null
    error_count: number | null
    warning_count: number | null
    missing_count: number | null
    low_confidence_count: number | null
    is_duplicate: boolean | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type DocumentMaxAggregateOutputType = {
    id: string | null
    batch_id: string | null
    user_id: string | null
    file_name: string | null
    mime_type: string | null
    file_type: string | null
    size_bytes: number | null
    page_count: number | null
    content_hash: string | null
    status: $Enums.DocumentStatus | null
    attempts: number | null
    last_error: string | null
    needs_file: boolean | null
    next_attempt_at: Date | null
    processing_started_at: Date | null
    text_extracted_at: Date | null
    processed_at: Date | null
    approved_at: Date | null
    error_count: number | null
    warning_count: number | null
    missing_count: number | null
    low_confidence_count: number | null
    is_duplicate: boolean | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type DocumentCountAggregateOutputType = {
    id: number
    batch_id: number
    user_id: number
    file_name: number
    mime_type: number
    file_type: number
    size_bytes: number
    page_count: number
    content_hash: number
    status: number
    attempts: number
    last_error: number
    needs_file: number
    next_attempt_at: number
    processing_started_at: number
    text_extracted_at: number
    processed_at: number
    approved_at: number
    issues: number
    error_count: number
    warning_count: number
    missing_count: number
    low_confidence_count: number
    is_duplicate: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type DocumentAvgAggregateInputType = {
    size_bytes?: true
    page_count?: true
    attempts?: true
    error_count?: true
    warning_count?: true
    missing_count?: true
    low_confidence_count?: true
  }

  export type DocumentSumAggregateInputType = {
    size_bytes?: true
    page_count?: true
    attempts?: true
    error_count?: true
    warning_count?: true
    missing_count?: true
    low_confidence_count?: true
  }

  export type DocumentMinAggregateInputType = {
    id?: true
    batch_id?: true
    user_id?: true
    file_name?: true
    mime_type?: true
    file_type?: true
    size_bytes?: true
    page_count?: true
    content_hash?: true
    status?: true
    attempts?: true
    last_error?: true
    needs_file?: true
    next_attempt_at?: true
    processing_started_at?: true
    text_extracted_at?: true
    processed_at?: true
    approved_at?: true
    error_count?: true
    warning_count?: true
    missing_count?: true
    low_confidence_count?: true
    is_duplicate?: true
    created_at?: true
    updated_at?: true
  }

  export type DocumentMaxAggregateInputType = {
    id?: true
    batch_id?: true
    user_id?: true
    file_name?: true
    mime_type?: true
    file_type?: true
    size_bytes?: true
    page_count?: true
    content_hash?: true
    status?: true
    attempts?: true
    last_error?: true
    needs_file?: true
    next_attempt_at?: true
    processing_started_at?: true
    text_extracted_at?: true
    processed_at?: true
    approved_at?: true
    error_count?: true
    warning_count?: true
    missing_count?: true
    low_confidence_count?: true
    is_duplicate?: true
    created_at?: true
    updated_at?: true
  }

  export type DocumentCountAggregateInputType = {
    id?: true
    batch_id?: true
    user_id?: true
    file_name?: true
    mime_type?: true
    file_type?: true
    size_bytes?: true
    page_count?: true
    content_hash?: true
    status?: true
    attempts?: true
    last_error?: true
    needs_file?: true
    next_attempt_at?: true
    processing_started_at?: true
    text_extracted_at?: true
    processed_at?: true
    approved_at?: true
    issues?: true
    error_count?: true
    warning_count?: true
    missing_count?: true
    low_confidence_count?: true
    is_duplicate?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type DocumentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Document to aggregate.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Documents
    **/
    _count?: true | DocumentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DocumentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DocumentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DocumentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DocumentMaxAggregateInputType
  }

  export type GetDocumentAggregateType<T extends DocumentAggregateArgs> = {
        [P in keyof T & keyof AggregateDocument]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDocument[P]>
      : GetScalarType<T[P], AggregateDocument[P]>
  }




  export type DocumentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentWhereInput
    orderBy?: DocumentOrderByWithAggregationInput | DocumentOrderByWithAggregationInput[]
    by: DocumentScalarFieldEnum[] | DocumentScalarFieldEnum
    having?: DocumentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DocumentCountAggregateInputType | true
    _avg?: DocumentAvgAggregateInputType
    _sum?: DocumentSumAggregateInputType
    _min?: DocumentMinAggregateInputType
    _max?: DocumentMaxAggregateInputType
  }

  export type DocumentGroupByOutputType = {
    id: string
    batch_id: string
    user_id: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count: number | null
    content_hash: string
    status: $Enums.DocumentStatus
    attempts: number
    last_error: string | null
    needs_file: boolean
    next_attempt_at: Date | null
    processing_started_at: Date | null
    text_extracted_at: Date | null
    processed_at: Date | null
    approved_at: Date | null
    issues: JsonValue
    error_count: number
    warning_count: number
    missing_count: number
    low_confidence_count: number
    is_duplicate: boolean
    created_at: Date
    updated_at: Date
    _count: DocumentCountAggregateOutputType | null
    _avg: DocumentAvgAggregateOutputType | null
    _sum: DocumentSumAggregateOutputType | null
    _min: DocumentMinAggregateOutputType | null
    _max: DocumentMaxAggregateOutputType | null
  }

  type GetDocumentGroupByPayload<T extends DocumentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DocumentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DocumentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DocumentGroupByOutputType[P]>
            : GetScalarType<T[P], DocumentGroupByOutputType[P]>
        }
      >
    >


  export type DocumentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    batch_id?: boolean
    user_id?: boolean
    file_name?: boolean
    mime_type?: boolean
    file_type?: boolean
    size_bytes?: boolean
    page_count?: boolean
    content_hash?: boolean
    status?: boolean
    attempts?: boolean
    last_error?: boolean
    needs_file?: boolean
    next_attempt_at?: boolean
    processing_started_at?: boolean
    text_extracted_at?: boolean
    processed_at?: boolean
    approved_at?: boolean
    issues?: boolean
    error_count?: boolean
    warning_count?: boolean
    missing_count?: boolean
    low_confidence_count?: boolean
    is_duplicate?: boolean
    created_at?: boolean
    updated_at?: boolean
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
    pages?: boolean | Document$pagesArgs<ExtArgs>
    fields?: boolean | Document$fieldsArgs<ExtArgs>
    extraction_runs?: boolean | Document$extraction_runsArgs<ExtArgs>
    changes?: boolean | Document$changesArgs<ExtArgs>
    _count?: boolean | DocumentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["document"]>

  export type DocumentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    batch_id?: boolean
    user_id?: boolean
    file_name?: boolean
    mime_type?: boolean
    file_type?: boolean
    size_bytes?: boolean
    page_count?: boolean
    content_hash?: boolean
    status?: boolean
    attempts?: boolean
    last_error?: boolean
    needs_file?: boolean
    next_attempt_at?: boolean
    processing_started_at?: boolean
    text_extracted_at?: boolean
    processed_at?: boolean
    approved_at?: boolean
    issues?: boolean
    error_count?: boolean
    warning_count?: boolean
    missing_count?: boolean
    low_confidence_count?: boolean
    is_duplicate?: boolean
    created_at?: boolean
    updated_at?: boolean
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["document"]>

  export type DocumentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    batch_id?: boolean
    user_id?: boolean
    file_name?: boolean
    mime_type?: boolean
    file_type?: boolean
    size_bytes?: boolean
    page_count?: boolean
    content_hash?: boolean
    status?: boolean
    attempts?: boolean
    last_error?: boolean
    needs_file?: boolean
    next_attempt_at?: boolean
    processing_started_at?: boolean
    text_extracted_at?: boolean
    processed_at?: boolean
    approved_at?: boolean
    issues?: boolean
    error_count?: boolean
    warning_count?: boolean
    missing_count?: boolean
    low_confidence_count?: boolean
    is_duplicate?: boolean
    created_at?: boolean
    updated_at?: boolean
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["document"]>

  export type DocumentSelectScalar = {
    id?: boolean
    batch_id?: boolean
    user_id?: boolean
    file_name?: boolean
    mime_type?: boolean
    file_type?: boolean
    size_bytes?: boolean
    page_count?: boolean
    content_hash?: boolean
    status?: boolean
    attempts?: boolean
    last_error?: boolean
    needs_file?: boolean
    next_attempt_at?: boolean
    processing_started_at?: boolean
    text_extracted_at?: boolean
    processed_at?: boolean
    approved_at?: boolean
    issues?: boolean
    error_count?: boolean
    warning_count?: boolean
    missing_count?: boolean
    low_confidence_count?: boolean
    is_duplicate?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type DocumentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "batch_id" | "user_id" | "file_name" | "mime_type" | "file_type" | "size_bytes" | "page_count" | "content_hash" | "status" | "attempts" | "last_error" | "needs_file" | "next_attempt_at" | "processing_started_at" | "text_extracted_at" | "processed_at" | "approved_at" | "issues" | "error_count" | "warning_count" | "missing_count" | "low_confidence_count" | "is_duplicate" | "created_at" | "updated_at", ExtArgs["result"]["document"]>
  export type DocumentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
    pages?: boolean | Document$pagesArgs<ExtArgs>
    fields?: boolean | Document$fieldsArgs<ExtArgs>
    extraction_runs?: boolean | Document$extraction_runsArgs<ExtArgs>
    changes?: boolean | Document$changesArgs<ExtArgs>
    _count?: boolean | DocumentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DocumentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type DocumentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $DocumentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Document"
    objects: {
      batch: Prisma.$BatchPayload<ExtArgs>
      user: Prisma.$UserPayload<ExtArgs>
      pages: Prisma.$DocumentPagePayload<ExtArgs>[]
      fields: Prisma.$ExtractedFieldPayload<ExtArgs>[]
      extraction_runs: Prisma.$ExtractionRunPayload<ExtArgs>[]
      changes: Prisma.$FieldChangePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      batch_id: string
      user_id: string
      file_name: string
      mime_type: string
      file_type: string
      size_bytes: number
      page_count: number | null
      content_hash: string
      status: $Enums.DocumentStatus
      attempts: number
      last_error: string | null
      needs_file: boolean
      next_attempt_at: Date | null
      processing_started_at: Date | null
      text_extracted_at: Date | null
      processed_at: Date | null
      approved_at: Date | null
      issues: Prisma.JsonValue
      error_count: number
      warning_count: number
      missing_count: number
      low_confidence_count: number
      is_duplicate: boolean
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["document"]>
    composites: {}
  }

  type DocumentGetPayload<S extends boolean | null | undefined | DocumentDefaultArgs> = $Result.GetResult<Prisma.$DocumentPayload, S>

  type DocumentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DocumentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DocumentCountAggregateInputType | true
    }

  export interface DocumentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Document'], meta: { name: 'Document' } }
    /**
     * Find zero or one Document that matches the filter.
     * @param {DocumentFindUniqueArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DocumentFindUniqueArgs>(args: SelectSubset<T, DocumentFindUniqueArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Document that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DocumentFindUniqueOrThrowArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DocumentFindUniqueOrThrowArgs>(args: SelectSubset<T, DocumentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Document that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentFindFirstArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DocumentFindFirstArgs>(args?: SelectSubset<T, DocumentFindFirstArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Document that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentFindFirstOrThrowArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DocumentFindFirstOrThrowArgs>(args?: SelectSubset<T, DocumentFindFirstOrThrowArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Documents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Documents
     * const documents = await prisma.document.findMany()
     * 
     * // Get first 10 Documents
     * const documents = await prisma.document.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const documentWithIdOnly = await prisma.document.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DocumentFindManyArgs>(args?: SelectSubset<T, DocumentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Document.
     * @param {DocumentCreateArgs} args - Arguments to create a Document.
     * @example
     * // Create one Document
     * const Document = await prisma.document.create({
     *   data: {
     *     // ... data to create a Document
     *   }
     * })
     * 
     */
    create<T extends DocumentCreateArgs>(args: SelectSubset<T, DocumentCreateArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Documents.
     * @param {DocumentCreateManyArgs} args - Arguments to create many Documents.
     * @example
     * // Create many Documents
     * const document = await prisma.document.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DocumentCreateManyArgs>(args?: SelectSubset<T, DocumentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Documents and returns the data saved in the database.
     * @param {DocumentCreateManyAndReturnArgs} args - Arguments to create many Documents.
     * @example
     * // Create many Documents
     * const document = await prisma.document.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Documents and only return the `id`
     * const documentWithIdOnly = await prisma.document.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DocumentCreateManyAndReturnArgs>(args?: SelectSubset<T, DocumentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Document.
     * @param {DocumentDeleteArgs} args - Arguments to delete one Document.
     * @example
     * // Delete one Document
     * const Document = await prisma.document.delete({
     *   where: {
     *     // ... filter to delete one Document
     *   }
     * })
     * 
     */
    delete<T extends DocumentDeleteArgs>(args: SelectSubset<T, DocumentDeleteArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Document.
     * @param {DocumentUpdateArgs} args - Arguments to update one Document.
     * @example
     * // Update one Document
     * const document = await prisma.document.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DocumentUpdateArgs>(args: SelectSubset<T, DocumentUpdateArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Documents.
     * @param {DocumentDeleteManyArgs} args - Arguments to filter Documents to delete.
     * @example
     * // Delete a few Documents
     * const { count } = await prisma.document.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DocumentDeleteManyArgs>(args?: SelectSubset<T, DocumentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Documents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Documents
     * const document = await prisma.document.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DocumentUpdateManyArgs>(args: SelectSubset<T, DocumentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Documents and returns the data updated in the database.
     * @param {DocumentUpdateManyAndReturnArgs} args - Arguments to update many Documents.
     * @example
     * // Update many Documents
     * const document = await prisma.document.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Documents and only return the `id`
     * const documentWithIdOnly = await prisma.document.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DocumentUpdateManyAndReturnArgs>(args: SelectSubset<T, DocumentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Document.
     * @param {DocumentUpsertArgs} args - Arguments to update or create a Document.
     * @example
     * // Update or create a Document
     * const document = await prisma.document.upsert({
     *   create: {
     *     // ... data to create a Document
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Document we want to update
     *   }
     * })
     */
    upsert<T extends DocumentUpsertArgs>(args: SelectSubset<T, DocumentUpsertArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Documents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentCountArgs} args - Arguments to filter Documents to count.
     * @example
     * // Count the number of Documents
     * const count = await prisma.document.count({
     *   where: {
     *     // ... the filter for the Documents we want to count
     *   }
     * })
    **/
    count<T extends DocumentCountArgs>(
      args?: Subset<T, DocumentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DocumentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Document.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DocumentAggregateArgs>(args: Subset<T, DocumentAggregateArgs>): Prisma.PrismaPromise<GetDocumentAggregateType<T>>

    /**
     * Group by Document.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DocumentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DocumentGroupByArgs['orderBy'] }
        : { orderBy?: DocumentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DocumentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDocumentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Document model
   */
  readonly fields: DocumentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Document.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DocumentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    batch<T extends BatchDefaultArgs<ExtArgs> = {}>(args?: Subset<T, BatchDefaultArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    pages<T extends Document$pagesArgs<ExtArgs> = {}>(args?: Subset<T, Document$pagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    fields<T extends Document$fieldsArgs<ExtArgs> = {}>(args?: Subset<T, Document$fieldsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExtractedFieldPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    extraction_runs<T extends Document$extraction_runsArgs<ExtArgs> = {}>(args?: Subset<T, Document$extraction_runsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExtractionRunPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    changes<T extends Document$changesArgs<ExtArgs> = {}>(args?: Subset<T, Document$changesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FieldChangePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Document model
   */
  interface DocumentFieldRefs {
    readonly id: FieldRef<"Document", 'String'>
    readonly batch_id: FieldRef<"Document", 'String'>
    readonly user_id: FieldRef<"Document", 'String'>
    readonly file_name: FieldRef<"Document", 'String'>
    readonly mime_type: FieldRef<"Document", 'String'>
    readonly file_type: FieldRef<"Document", 'String'>
    readonly size_bytes: FieldRef<"Document", 'Int'>
    readonly page_count: FieldRef<"Document", 'Int'>
    readonly content_hash: FieldRef<"Document", 'String'>
    readonly status: FieldRef<"Document", 'DocumentStatus'>
    readonly attempts: FieldRef<"Document", 'Int'>
    readonly last_error: FieldRef<"Document", 'String'>
    readonly needs_file: FieldRef<"Document", 'Boolean'>
    readonly next_attempt_at: FieldRef<"Document", 'DateTime'>
    readonly processing_started_at: FieldRef<"Document", 'DateTime'>
    readonly text_extracted_at: FieldRef<"Document", 'DateTime'>
    readonly processed_at: FieldRef<"Document", 'DateTime'>
    readonly approved_at: FieldRef<"Document", 'DateTime'>
    readonly issues: FieldRef<"Document", 'Json'>
    readonly error_count: FieldRef<"Document", 'Int'>
    readonly warning_count: FieldRef<"Document", 'Int'>
    readonly missing_count: FieldRef<"Document", 'Int'>
    readonly low_confidence_count: FieldRef<"Document", 'Int'>
    readonly is_duplicate: FieldRef<"Document", 'Boolean'>
    readonly created_at: FieldRef<"Document", 'DateTime'>
    readonly updated_at: FieldRef<"Document", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Document findUnique
   */
  export type DocumentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document findUniqueOrThrow
   */
  export type DocumentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document findFirst
   */
  export type DocumentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Documents.
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Documents.
     */
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Document findFirstOrThrow
   */
  export type DocumentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Documents.
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Documents.
     */
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Document findMany
   */
  export type DocumentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Documents to fetch.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Documents.
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Documents.
     */
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Document create
   */
  export type DocumentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * The data needed to create a Document.
     */
    data: XOR<DocumentCreateInput, DocumentUncheckedCreateInput>
  }

  /**
   * Document createMany
   */
  export type DocumentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Documents.
     */
    data: DocumentCreateManyInput | DocumentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Document createManyAndReturn
   */
  export type DocumentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * The data used to create many Documents.
     */
    data: DocumentCreateManyInput | DocumentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Document update
   */
  export type DocumentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * The data needed to update a Document.
     */
    data: XOR<DocumentUpdateInput, DocumentUncheckedUpdateInput>
    /**
     * Choose, which Document to update.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document updateMany
   */
  export type DocumentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Documents.
     */
    data: XOR<DocumentUpdateManyMutationInput, DocumentUncheckedUpdateManyInput>
    /**
     * Filter which Documents to update
     */
    where?: DocumentWhereInput
    /**
     * Limit how many Documents to update.
     */
    limit?: number
  }

  /**
   * Document updateManyAndReturn
   */
  export type DocumentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * The data used to update Documents.
     */
    data: XOR<DocumentUpdateManyMutationInput, DocumentUncheckedUpdateManyInput>
    /**
     * Filter which Documents to update
     */
    where?: DocumentWhereInput
    /**
     * Limit how many Documents to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Document upsert
   */
  export type DocumentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * The filter to search for the Document to update in case it exists.
     */
    where: DocumentWhereUniqueInput
    /**
     * In case the Document found by the `where` argument doesn't exist, create a new Document with this data.
     */
    create: XOR<DocumentCreateInput, DocumentUncheckedCreateInput>
    /**
     * In case the Document was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DocumentUpdateInput, DocumentUncheckedUpdateInput>
  }

  /**
   * Document delete
   */
  export type DocumentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter which Document to delete.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document deleteMany
   */
  export type DocumentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Documents to delete
     */
    where?: DocumentWhereInput
    /**
     * Limit how many Documents to delete.
     */
    limit?: number
  }

  /**
   * Document.pages
   */
  export type Document$pagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentPage
     */
    select?: DocumentPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentPage
     */
    omit?: DocumentPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentPageInclude<ExtArgs> | null
    where?: DocumentPageWhereInput
    orderBy?: DocumentPageOrderByWithRelationInput | DocumentPageOrderByWithRelationInput[]
    cursor?: DocumentPageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DocumentPageScalarFieldEnum | DocumentPageScalarFieldEnum[]
  }

  /**
   * Document.fields
   */
  export type Document$fieldsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedField
     */
    select?: ExtractedFieldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedField
     */
    omit?: ExtractedFieldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedFieldInclude<ExtArgs> | null
    where?: ExtractedFieldWhereInput
    orderBy?: ExtractedFieldOrderByWithRelationInput | ExtractedFieldOrderByWithRelationInput[]
    cursor?: ExtractedFieldWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExtractedFieldScalarFieldEnum | ExtractedFieldScalarFieldEnum[]
  }

  /**
   * Document.extraction_runs
   */
  export type Document$extraction_runsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractionRun
     */
    select?: ExtractionRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractionRun
     */
    omit?: ExtractionRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractionRunInclude<ExtArgs> | null
    where?: ExtractionRunWhereInput
    orderBy?: ExtractionRunOrderByWithRelationInput | ExtractionRunOrderByWithRelationInput[]
    cursor?: ExtractionRunWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExtractionRunScalarFieldEnum | ExtractionRunScalarFieldEnum[]
  }

  /**
   * Document.changes
   */
  export type Document$changesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldChange
     */
    select?: FieldChangeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldChange
     */
    omit?: FieldChangeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FieldChangeInclude<ExtArgs> | null
    where?: FieldChangeWhereInput
    orderBy?: FieldChangeOrderByWithRelationInput | FieldChangeOrderByWithRelationInput[]
    cursor?: FieldChangeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FieldChangeScalarFieldEnum | FieldChangeScalarFieldEnum[]
  }

  /**
   * Document without action
   */
  export type DocumentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
  }


  /**
   * Model DocumentPage
   */

  export type AggregateDocumentPage = {
    _count: DocumentPageCountAggregateOutputType | null
    _avg: DocumentPageAvgAggregateOutputType | null
    _sum: DocumentPageSumAggregateOutputType | null
    _min: DocumentPageMinAggregateOutputType | null
    _max: DocumentPageMaxAggregateOutputType | null
  }

  export type DocumentPageAvgAggregateOutputType = {
    page_number: number | null
  }

  export type DocumentPageSumAggregateOutputType = {
    page_number: number | null
  }

  export type DocumentPageMinAggregateOutputType = {
    id: string | null
    document_id: string | null
    page_number: number | null
    text: string | null
    source: $Enums.PageTextSource | null
  }

  export type DocumentPageMaxAggregateOutputType = {
    id: string | null
    document_id: string | null
    page_number: number | null
    text: string | null
    source: $Enums.PageTextSource | null
  }

  export type DocumentPageCountAggregateOutputType = {
    id: number
    document_id: number
    page_number: number
    text: number
    source: number
    _all: number
  }


  export type DocumentPageAvgAggregateInputType = {
    page_number?: true
  }

  export type DocumentPageSumAggregateInputType = {
    page_number?: true
  }

  export type DocumentPageMinAggregateInputType = {
    id?: true
    document_id?: true
    page_number?: true
    text?: true
    source?: true
  }

  export type DocumentPageMaxAggregateInputType = {
    id?: true
    document_id?: true
    page_number?: true
    text?: true
    source?: true
  }

  export type DocumentPageCountAggregateInputType = {
    id?: true
    document_id?: true
    page_number?: true
    text?: true
    source?: true
    _all?: true
  }

  export type DocumentPageAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DocumentPage to aggregate.
     */
    where?: DocumentPageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DocumentPages to fetch.
     */
    orderBy?: DocumentPageOrderByWithRelationInput | DocumentPageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DocumentPageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DocumentPages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DocumentPages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DocumentPages
    **/
    _count?: true | DocumentPageCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DocumentPageAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DocumentPageSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DocumentPageMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DocumentPageMaxAggregateInputType
  }

  export type GetDocumentPageAggregateType<T extends DocumentPageAggregateArgs> = {
        [P in keyof T & keyof AggregateDocumentPage]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDocumentPage[P]>
      : GetScalarType<T[P], AggregateDocumentPage[P]>
  }




  export type DocumentPageGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentPageWhereInput
    orderBy?: DocumentPageOrderByWithAggregationInput | DocumentPageOrderByWithAggregationInput[]
    by: DocumentPageScalarFieldEnum[] | DocumentPageScalarFieldEnum
    having?: DocumentPageScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DocumentPageCountAggregateInputType | true
    _avg?: DocumentPageAvgAggregateInputType
    _sum?: DocumentPageSumAggregateInputType
    _min?: DocumentPageMinAggregateInputType
    _max?: DocumentPageMaxAggregateInputType
  }

  export type DocumentPageGroupByOutputType = {
    id: string
    document_id: string
    page_number: number
    text: string
    source: $Enums.PageTextSource
    _count: DocumentPageCountAggregateOutputType | null
    _avg: DocumentPageAvgAggregateOutputType | null
    _sum: DocumentPageSumAggregateOutputType | null
    _min: DocumentPageMinAggregateOutputType | null
    _max: DocumentPageMaxAggregateOutputType | null
  }

  type GetDocumentPageGroupByPayload<T extends DocumentPageGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DocumentPageGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DocumentPageGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DocumentPageGroupByOutputType[P]>
            : GetScalarType<T[P], DocumentPageGroupByOutputType[P]>
        }
      >
    >


  export type DocumentPageSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    page_number?: boolean
    text?: boolean
    source?: boolean
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["documentPage"]>

  export type DocumentPageSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    page_number?: boolean
    text?: boolean
    source?: boolean
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["documentPage"]>

  export type DocumentPageSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    page_number?: boolean
    text?: boolean
    source?: boolean
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["documentPage"]>

  export type DocumentPageSelectScalar = {
    id?: boolean
    document_id?: boolean
    page_number?: boolean
    text?: boolean
    source?: boolean
  }

  export type DocumentPageOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "document_id" | "page_number" | "text" | "source", ExtArgs["result"]["documentPage"]>
  export type DocumentPageInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }
  export type DocumentPageIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }
  export type DocumentPageIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }

  export type $DocumentPagePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DocumentPage"
    objects: {
      document: Prisma.$DocumentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      document_id: string
      page_number: number
      text: string
      source: $Enums.PageTextSource
    }, ExtArgs["result"]["documentPage"]>
    composites: {}
  }

  type DocumentPageGetPayload<S extends boolean | null | undefined | DocumentPageDefaultArgs> = $Result.GetResult<Prisma.$DocumentPagePayload, S>

  type DocumentPageCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DocumentPageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DocumentPageCountAggregateInputType | true
    }

  export interface DocumentPageDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DocumentPage'], meta: { name: 'DocumentPage' } }
    /**
     * Find zero or one DocumentPage that matches the filter.
     * @param {DocumentPageFindUniqueArgs} args - Arguments to find a DocumentPage
     * @example
     * // Get one DocumentPage
     * const documentPage = await prisma.documentPage.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DocumentPageFindUniqueArgs>(args: SelectSubset<T, DocumentPageFindUniqueArgs<ExtArgs>>): Prisma__DocumentPageClient<$Result.GetResult<Prisma.$DocumentPagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DocumentPage that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DocumentPageFindUniqueOrThrowArgs} args - Arguments to find a DocumentPage
     * @example
     * // Get one DocumentPage
     * const documentPage = await prisma.documentPage.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DocumentPageFindUniqueOrThrowArgs>(args: SelectSubset<T, DocumentPageFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DocumentPageClient<$Result.GetResult<Prisma.$DocumentPagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DocumentPage that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentPageFindFirstArgs} args - Arguments to find a DocumentPage
     * @example
     * // Get one DocumentPage
     * const documentPage = await prisma.documentPage.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DocumentPageFindFirstArgs>(args?: SelectSubset<T, DocumentPageFindFirstArgs<ExtArgs>>): Prisma__DocumentPageClient<$Result.GetResult<Prisma.$DocumentPagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DocumentPage that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentPageFindFirstOrThrowArgs} args - Arguments to find a DocumentPage
     * @example
     * // Get one DocumentPage
     * const documentPage = await prisma.documentPage.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DocumentPageFindFirstOrThrowArgs>(args?: SelectSubset<T, DocumentPageFindFirstOrThrowArgs<ExtArgs>>): Prisma__DocumentPageClient<$Result.GetResult<Prisma.$DocumentPagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DocumentPages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentPageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DocumentPages
     * const documentPages = await prisma.documentPage.findMany()
     * 
     * // Get first 10 DocumentPages
     * const documentPages = await prisma.documentPage.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const documentPageWithIdOnly = await prisma.documentPage.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DocumentPageFindManyArgs>(args?: SelectSubset<T, DocumentPageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DocumentPage.
     * @param {DocumentPageCreateArgs} args - Arguments to create a DocumentPage.
     * @example
     * // Create one DocumentPage
     * const DocumentPage = await prisma.documentPage.create({
     *   data: {
     *     // ... data to create a DocumentPage
     *   }
     * })
     * 
     */
    create<T extends DocumentPageCreateArgs>(args: SelectSubset<T, DocumentPageCreateArgs<ExtArgs>>): Prisma__DocumentPageClient<$Result.GetResult<Prisma.$DocumentPagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DocumentPages.
     * @param {DocumentPageCreateManyArgs} args - Arguments to create many DocumentPages.
     * @example
     * // Create many DocumentPages
     * const documentPage = await prisma.documentPage.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DocumentPageCreateManyArgs>(args?: SelectSubset<T, DocumentPageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DocumentPages and returns the data saved in the database.
     * @param {DocumentPageCreateManyAndReturnArgs} args - Arguments to create many DocumentPages.
     * @example
     * // Create many DocumentPages
     * const documentPage = await prisma.documentPage.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DocumentPages and only return the `id`
     * const documentPageWithIdOnly = await prisma.documentPage.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DocumentPageCreateManyAndReturnArgs>(args?: SelectSubset<T, DocumentPageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPagePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DocumentPage.
     * @param {DocumentPageDeleteArgs} args - Arguments to delete one DocumentPage.
     * @example
     * // Delete one DocumentPage
     * const DocumentPage = await prisma.documentPage.delete({
     *   where: {
     *     // ... filter to delete one DocumentPage
     *   }
     * })
     * 
     */
    delete<T extends DocumentPageDeleteArgs>(args: SelectSubset<T, DocumentPageDeleteArgs<ExtArgs>>): Prisma__DocumentPageClient<$Result.GetResult<Prisma.$DocumentPagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DocumentPage.
     * @param {DocumentPageUpdateArgs} args - Arguments to update one DocumentPage.
     * @example
     * // Update one DocumentPage
     * const documentPage = await prisma.documentPage.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DocumentPageUpdateArgs>(args: SelectSubset<T, DocumentPageUpdateArgs<ExtArgs>>): Prisma__DocumentPageClient<$Result.GetResult<Prisma.$DocumentPagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DocumentPages.
     * @param {DocumentPageDeleteManyArgs} args - Arguments to filter DocumentPages to delete.
     * @example
     * // Delete a few DocumentPages
     * const { count } = await prisma.documentPage.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DocumentPageDeleteManyArgs>(args?: SelectSubset<T, DocumentPageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DocumentPages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentPageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DocumentPages
     * const documentPage = await prisma.documentPage.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DocumentPageUpdateManyArgs>(args: SelectSubset<T, DocumentPageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DocumentPages and returns the data updated in the database.
     * @param {DocumentPageUpdateManyAndReturnArgs} args - Arguments to update many DocumentPages.
     * @example
     * // Update many DocumentPages
     * const documentPage = await prisma.documentPage.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DocumentPages and only return the `id`
     * const documentPageWithIdOnly = await prisma.documentPage.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DocumentPageUpdateManyAndReturnArgs>(args: SelectSubset<T, DocumentPageUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPagePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DocumentPage.
     * @param {DocumentPageUpsertArgs} args - Arguments to update or create a DocumentPage.
     * @example
     * // Update or create a DocumentPage
     * const documentPage = await prisma.documentPage.upsert({
     *   create: {
     *     // ... data to create a DocumentPage
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DocumentPage we want to update
     *   }
     * })
     */
    upsert<T extends DocumentPageUpsertArgs>(args: SelectSubset<T, DocumentPageUpsertArgs<ExtArgs>>): Prisma__DocumentPageClient<$Result.GetResult<Prisma.$DocumentPagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DocumentPages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentPageCountArgs} args - Arguments to filter DocumentPages to count.
     * @example
     * // Count the number of DocumentPages
     * const count = await prisma.documentPage.count({
     *   where: {
     *     // ... the filter for the DocumentPages we want to count
     *   }
     * })
    **/
    count<T extends DocumentPageCountArgs>(
      args?: Subset<T, DocumentPageCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DocumentPageCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DocumentPage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentPageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DocumentPageAggregateArgs>(args: Subset<T, DocumentPageAggregateArgs>): Prisma.PrismaPromise<GetDocumentPageAggregateType<T>>

    /**
     * Group by DocumentPage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentPageGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DocumentPageGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DocumentPageGroupByArgs['orderBy'] }
        : { orderBy?: DocumentPageGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DocumentPageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDocumentPageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DocumentPage model
   */
  readonly fields: DocumentPageFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DocumentPage.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DocumentPageClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    document<T extends DocumentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DocumentDefaultArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DocumentPage model
   */
  interface DocumentPageFieldRefs {
    readonly id: FieldRef<"DocumentPage", 'String'>
    readonly document_id: FieldRef<"DocumentPage", 'String'>
    readonly page_number: FieldRef<"DocumentPage", 'Int'>
    readonly text: FieldRef<"DocumentPage", 'String'>
    readonly source: FieldRef<"DocumentPage", 'PageTextSource'>
  }
    

  // Custom InputTypes
  /**
   * DocumentPage findUnique
   */
  export type DocumentPageFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentPage
     */
    select?: DocumentPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentPage
     */
    omit?: DocumentPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentPageInclude<ExtArgs> | null
    /**
     * Filter, which DocumentPage to fetch.
     */
    where: DocumentPageWhereUniqueInput
  }

  /**
   * DocumentPage findUniqueOrThrow
   */
  export type DocumentPageFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentPage
     */
    select?: DocumentPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentPage
     */
    omit?: DocumentPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentPageInclude<ExtArgs> | null
    /**
     * Filter, which DocumentPage to fetch.
     */
    where: DocumentPageWhereUniqueInput
  }

  /**
   * DocumentPage findFirst
   */
  export type DocumentPageFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentPage
     */
    select?: DocumentPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentPage
     */
    omit?: DocumentPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentPageInclude<ExtArgs> | null
    /**
     * Filter, which DocumentPage to fetch.
     */
    where?: DocumentPageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DocumentPages to fetch.
     */
    orderBy?: DocumentPageOrderByWithRelationInput | DocumentPageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DocumentPages.
     */
    cursor?: DocumentPageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DocumentPages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DocumentPages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DocumentPages.
     */
    distinct?: DocumentPageScalarFieldEnum | DocumentPageScalarFieldEnum[]
  }

  /**
   * DocumentPage findFirstOrThrow
   */
  export type DocumentPageFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentPage
     */
    select?: DocumentPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentPage
     */
    omit?: DocumentPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentPageInclude<ExtArgs> | null
    /**
     * Filter, which DocumentPage to fetch.
     */
    where?: DocumentPageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DocumentPages to fetch.
     */
    orderBy?: DocumentPageOrderByWithRelationInput | DocumentPageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DocumentPages.
     */
    cursor?: DocumentPageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DocumentPages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DocumentPages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DocumentPages.
     */
    distinct?: DocumentPageScalarFieldEnum | DocumentPageScalarFieldEnum[]
  }

  /**
   * DocumentPage findMany
   */
  export type DocumentPageFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentPage
     */
    select?: DocumentPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentPage
     */
    omit?: DocumentPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentPageInclude<ExtArgs> | null
    /**
     * Filter, which DocumentPages to fetch.
     */
    where?: DocumentPageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DocumentPages to fetch.
     */
    orderBy?: DocumentPageOrderByWithRelationInput | DocumentPageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DocumentPages.
     */
    cursor?: DocumentPageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DocumentPages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DocumentPages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DocumentPages.
     */
    distinct?: DocumentPageScalarFieldEnum | DocumentPageScalarFieldEnum[]
  }

  /**
   * DocumentPage create
   */
  export type DocumentPageCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentPage
     */
    select?: DocumentPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentPage
     */
    omit?: DocumentPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentPageInclude<ExtArgs> | null
    /**
     * The data needed to create a DocumentPage.
     */
    data: XOR<DocumentPageCreateInput, DocumentPageUncheckedCreateInput>
  }

  /**
   * DocumentPage createMany
   */
  export type DocumentPageCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DocumentPages.
     */
    data: DocumentPageCreateManyInput | DocumentPageCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DocumentPage createManyAndReturn
   */
  export type DocumentPageCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentPage
     */
    select?: DocumentPageSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentPage
     */
    omit?: DocumentPageOmit<ExtArgs> | null
    /**
     * The data used to create many DocumentPages.
     */
    data: DocumentPageCreateManyInput | DocumentPageCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentPageIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DocumentPage update
   */
  export type DocumentPageUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentPage
     */
    select?: DocumentPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentPage
     */
    omit?: DocumentPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentPageInclude<ExtArgs> | null
    /**
     * The data needed to update a DocumentPage.
     */
    data: XOR<DocumentPageUpdateInput, DocumentPageUncheckedUpdateInput>
    /**
     * Choose, which DocumentPage to update.
     */
    where: DocumentPageWhereUniqueInput
  }

  /**
   * DocumentPage updateMany
   */
  export type DocumentPageUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DocumentPages.
     */
    data: XOR<DocumentPageUpdateManyMutationInput, DocumentPageUncheckedUpdateManyInput>
    /**
     * Filter which DocumentPages to update
     */
    where?: DocumentPageWhereInput
    /**
     * Limit how many DocumentPages to update.
     */
    limit?: number
  }

  /**
   * DocumentPage updateManyAndReturn
   */
  export type DocumentPageUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentPage
     */
    select?: DocumentPageSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentPage
     */
    omit?: DocumentPageOmit<ExtArgs> | null
    /**
     * The data used to update DocumentPages.
     */
    data: XOR<DocumentPageUpdateManyMutationInput, DocumentPageUncheckedUpdateManyInput>
    /**
     * Filter which DocumentPages to update
     */
    where?: DocumentPageWhereInput
    /**
     * Limit how many DocumentPages to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentPageIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DocumentPage upsert
   */
  export type DocumentPageUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentPage
     */
    select?: DocumentPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentPage
     */
    omit?: DocumentPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentPageInclude<ExtArgs> | null
    /**
     * The filter to search for the DocumentPage to update in case it exists.
     */
    where: DocumentPageWhereUniqueInput
    /**
     * In case the DocumentPage found by the `where` argument doesn't exist, create a new DocumentPage with this data.
     */
    create: XOR<DocumentPageCreateInput, DocumentPageUncheckedCreateInput>
    /**
     * In case the DocumentPage was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DocumentPageUpdateInput, DocumentPageUncheckedUpdateInput>
  }

  /**
   * DocumentPage delete
   */
  export type DocumentPageDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentPage
     */
    select?: DocumentPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentPage
     */
    omit?: DocumentPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentPageInclude<ExtArgs> | null
    /**
     * Filter which DocumentPage to delete.
     */
    where: DocumentPageWhereUniqueInput
  }

  /**
   * DocumentPage deleteMany
   */
  export type DocumentPageDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DocumentPages to delete
     */
    where?: DocumentPageWhereInput
    /**
     * Limit how many DocumentPages to delete.
     */
    limit?: number
  }

  /**
   * DocumentPage without action
   */
  export type DocumentPageDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentPage
     */
    select?: DocumentPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentPage
     */
    omit?: DocumentPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentPageInclude<ExtArgs> | null
  }


  /**
   * Model ExtractedField
   */

  export type AggregateExtractedField = {
    _count: ExtractedFieldCountAggregateOutputType | null
    _avg: ExtractedFieldAvgAggregateOutputType | null
    _sum: ExtractedFieldSumAggregateOutputType | null
    _min: ExtractedFieldMinAggregateOutputType | null
    _max: ExtractedFieldMaxAggregateOutputType | null
  }

  export type ExtractedFieldAvgAggregateOutputType = {
    confidence: number | null
    page_number: number | null
  }

  export type ExtractedFieldSumAggregateOutputType = {
    confidence: number | null
    page_number: number | null
  }

  export type ExtractedFieldMinAggregateOutputType = {
    id: string | null
    document_id: string | null
    column_key: string | null
    ai_value: string | null
    value: string | null
    confidence: number | null
    page_number: number | null
    source_label: string | null
    mapping_uncertain: boolean | null
    is_edited: boolean | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type ExtractedFieldMaxAggregateOutputType = {
    id: string | null
    document_id: string | null
    column_key: string | null
    ai_value: string | null
    value: string | null
    confidence: number | null
    page_number: number | null
    source_label: string | null
    mapping_uncertain: boolean | null
    is_edited: boolean | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type ExtractedFieldCountAggregateOutputType = {
    id: number
    document_id: number
    column_key: number
    ai_value: number
    value: number
    confidence: number
    page_number: number
    source_label: number
    mapping_uncertain: number
    is_edited: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type ExtractedFieldAvgAggregateInputType = {
    confidence?: true
    page_number?: true
  }

  export type ExtractedFieldSumAggregateInputType = {
    confidence?: true
    page_number?: true
  }

  export type ExtractedFieldMinAggregateInputType = {
    id?: true
    document_id?: true
    column_key?: true
    ai_value?: true
    value?: true
    confidence?: true
    page_number?: true
    source_label?: true
    mapping_uncertain?: true
    is_edited?: true
    created_at?: true
    updated_at?: true
  }

  export type ExtractedFieldMaxAggregateInputType = {
    id?: true
    document_id?: true
    column_key?: true
    ai_value?: true
    value?: true
    confidence?: true
    page_number?: true
    source_label?: true
    mapping_uncertain?: true
    is_edited?: true
    created_at?: true
    updated_at?: true
  }

  export type ExtractedFieldCountAggregateInputType = {
    id?: true
    document_id?: true
    column_key?: true
    ai_value?: true
    value?: true
    confidence?: true
    page_number?: true
    source_label?: true
    mapping_uncertain?: true
    is_edited?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type ExtractedFieldAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExtractedField to aggregate.
     */
    where?: ExtractedFieldWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExtractedFields to fetch.
     */
    orderBy?: ExtractedFieldOrderByWithRelationInput | ExtractedFieldOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExtractedFieldWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExtractedFields from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExtractedFields.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ExtractedFields
    **/
    _count?: true | ExtractedFieldCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExtractedFieldAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExtractedFieldSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExtractedFieldMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExtractedFieldMaxAggregateInputType
  }

  export type GetExtractedFieldAggregateType<T extends ExtractedFieldAggregateArgs> = {
        [P in keyof T & keyof AggregateExtractedField]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExtractedField[P]>
      : GetScalarType<T[P], AggregateExtractedField[P]>
  }




  export type ExtractedFieldGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExtractedFieldWhereInput
    orderBy?: ExtractedFieldOrderByWithAggregationInput | ExtractedFieldOrderByWithAggregationInput[]
    by: ExtractedFieldScalarFieldEnum[] | ExtractedFieldScalarFieldEnum
    having?: ExtractedFieldScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExtractedFieldCountAggregateInputType | true
    _avg?: ExtractedFieldAvgAggregateInputType
    _sum?: ExtractedFieldSumAggregateInputType
    _min?: ExtractedFieldMinAggregateInputType
    _max?: ExtractedFieldMaxAggregateInputType
  }

  export type ExtractedFieldGroupByOutputType = {
    id: string
    document_id: string
    column_key: string
    ai_value: string | null
    value: string | null
    confidence: number | null
    page_number: number | null
    source_label: string | null
    mapping_uncertain: boolean
    is_edited: boolean
    created_at: Date
    updated_at: Date
    _count: ExtractedFieldCountAggregateOutputType | null
    _avg: ExtractedFieldAvgAggregateOutputType | null
    _sum: ExtractedFieldSumAggregateOutputType | null
    _min: ExtractedFieldMinAggregateOutputType | null
    _max: ExtractedFieldMaxAggregateOutputType | null
  }

  type GetExtractedFieldGroupByPayload<T extends ExtractedFieldGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExtractedFieldGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExtractedFieldGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExtractedFieldGroupByOutputType[P]>
            : GetScalarType<T[P], ExtractedFieldGroupByOutputType[P]>
        }
      >
    >


  export type ExtractedFieldSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    column_key?: boolean
    ai_value?: boolean
    value?: boolean
    confidence?: boolean
    page_number?: boolean
    source_label?: boolean
    mapping_uncertain?: boolean
    is_edited?: boolean
    created_at?: boolean
    updated_at?: boolean
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["extractedField"]>

  export type ExtractedFieldSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    column_key?: boolean
    ai_value?: boolean
    value?: boolean
    confidence?: boolean
    page_number?: boolean
    source_label?: boolean
    mapping_uncertain?: boolean
    is_edited?: boolean
    created_at?: boolean
    updated_at?: boolean
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["extractedField"]>

  export type ExtractedFieldSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    column_key?: boolean
    ai_value?: boolean
    value?: boolean
    confidence?: boolean
    page_number?: boolean
    source_label?: boolean
    mapping_uncertain?: boolean
    is_edited?: boolean
    created_at?: boolean
    updated_at?: boolean
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["extractedField"]>

  export type ExtractedFieldSelectScalar = {
    id?: boolean
    document_id?: boolean
    column_key?: boolean
    ai_value?: boolean
    value?: boolean
    confidence?: boolean
    page_number?: boolean
    source_label?: boolean
    mapping_uncertain?: boolean
    is_edited?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type ExtractedFieldOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "document_id" | "column_key" | "ai_value" | "value" | "confidence" | "page_number" | "source_label" | "mapping_uncertain" | "is_edited" | "created_at" | "updated_at", ExtArgs["result"]["extractedField"]>
  export type ExtractedFieldInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }
  export type ExtractedFieldIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }
  export type ExtractedFieldIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }

  export type $ExtractedFieldPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ExtractedField"
    objects: {
      document: Prisma.$DocumentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      document_id: string
      column_key: string
      ai_value: string | null
      value: string | null
      confidence: number | null
      page_number: number | null
      source_label: string | null
      mapping_uncertain: boolean
      is_edited: boolean
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["extractedField"]>
    composites: {}
  }

  type ExtractedFieldGetPayload<S extends boolean | null | undefined | ExtractedFieldDefaultArgs> = $Result.GetResult<Prisma.$ExtractedFieldPayload, S>

  type ExtractedFieldCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExtractedFieldFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExtractedFieldCountAggregateInputType | true
    }

  export interface ExtractedFieldDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ExtractedField'], meta: { name: 'ExtractedField' } }
    /**
     * Find zero or one ExtractedField that matches the filter.
     * @param {ExtractedFieldFindUniqueArgs} args - Arguments to find a ExtractedField
     * @example
     * // Get one ExtractedField
     * const extractedField = await prisma.extractedField.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExtractedFieldFindUniqueArgs>(args: SelectSubset<T, ExtractedFieldFindUniqueArgs<ExtArgs>>): Prisma__ExtractedFieldClient<$Result.GetResult<Prisma.$ExtractedFieldPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ExtractedField that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExtractedFieldFindUniqueOrThrowArgs} args - Arguments to find a ExtractedField
     * @example
     * // Get one ExtractedField
     * const extractedField = await prisma.extractedField.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExtractedFieldFindUniqueOrThrowArgs>(args: SelectSubset<T, ExtractedFieldFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExtractedFieldClient<$Result.GetResult<Prisma.$ExtractedFieldPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExtractedField that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractedFieldFindFirstArgs} args - Arguments to find a ExtractedField
     * @example
     * // Get one ExtractedField
     * const extractedField = await prisma.extractedField.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExtractedFieldFindFirstArgs>(args?: SelectSubset<T, ExtractedFieldFindFirstArgs<ExtArgs>>): Prisma__ExtractedFieldClient<$Result.GetResult<Prisma.$ExtractedFieldPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExtractedField that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractedFieldFindFirstOrThrowArgs} args - Arguments to find a ExtractedField
     * @example
     * // Get one ExtractedField
     * const extractedField = await prisma.extractedField.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExtractedFieldFindFirstOrThrowArgs>(args?: SelectSubset<T, ExtractedFieldFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExtractedFieldClient<$Result.GetResult<Prisma.$ExtractedFieldPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ExtractedFields that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractedFieldFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ExtractedFields
     * const extractedFields = await prisma.extractedField.findMany()
     * 
     * // Get first 10 ExtractedFields
     * const extractedFields = await prisma.extractedField.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const extractedFieldWithIdOnly = await prisma.extractedField.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExtractedFieldFindManyArgs>(args?: SelectSubset<T, ExtractedFieldFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExtractedFieldPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ExtractedField.
     * @param {ExtractedFieldCreateArgs} args - Arguments to create a ExtractedField.
     * @example
     * // Create one ExtractedField
     * const ExtractedField = await prisma.extractedField.create({
     *   data: {
     *     // ... data to create a ExtractedField
     *   }
     * })
     * 
     */
    create<T extends ExtractedFieldCreateArgs>(args: SelectSubset<T, ExtractedFieldCreateArgs<ExtArgs>>): Prisma__ExtractedFieldClient<$Result.GetResult<Prisma.$ExtractedFieldPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ExtractedFields.
     * @param {ExtractedFieldCreateManyArgs} args - Arguments to create many ExtractedFields.
     * @example
     * // Create many ExtractedFields
     * const extractedField = await prisma.extractedField.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExtractedFieldCreateManyArgs>(args?: SelectSubset<T, ExtractedFieldCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ExtractedFields and returns the data saved in the database.
     * @param {ExtractedFieldCreateManyAndReturnArgs} args - Arguments to create many ExtractedFields.
     * @example
     * // Create many ExtractedFields
     * const extractedField = await prisma.extractedField.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ExtractedFields and only return the `id`
     * const extractedFieldWithIdOnly = await prisma.extractedField.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExtractedFieldCreateManyAndReturnArgs>(args?: SelectSubset<T, ExtractedFieldCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExtractedFieldPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ExtractedField.
     * @param {ExtractedFieldDeleteArgs} args - Arguments to delete one ExtractedField.
     * @example
     * // Delete one ExtractedField
     * const ExtractedField = await prisma.extractedField.delete({
     *   where: {
     *     // ... filter to delete one ExtractedField
     *   }
     * })
     * 
     */
    delete<T extends ExtractedFieldDeleteArgs>(args: SelectSubset<T, ExtractedFieldDeleteArgs<ExtArgs>>): Prisma__ExtractedFieldClient<$Result.GetResult<Prisma.$ExtractedFieldPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ExtractedField.
     * @param {ExtractedFieldUpdateArgs} args - Arguments to update one ExtractedField.
     * @example
     * // Update one ExtractedField
     * const extractedField = await prisma.extractedField.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExtractedFieldUpdateArgs>(args: SelectSubset<T, ExtractedFieldUpdateArgs<ExtArgs>>): Prisma__ExtractedFieldClient<$Result.GetResult<Prisma.$ExtractedFieldPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ExtractedFields.
     * @param {ExtractedFieldDeleteManyArgs} args - Arguments to filter ExtractedFields to delete.
     * @example
     * // Delete a few ExtractedFields
     * const { count } = await prisma.extractedField.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExtractedFieldDeleteManyArgs>(args?: SelectSubset<T, ExtractedFieldDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExtractedFields.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractedFieldUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ExtractedFields
     * const extractedField = await prisma.extractedField.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExtractedFieldUpdateManyArgs>(args: SelectSubset<T, ExtractedFieldUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExtractedFields and returns the data updated in the database.
     * @param {ExtractedFieldUpdateManyAndReturnArgs} args - Arguments to update many ExtractedFields.
     * @example
     * // Update many ExtractedFields
     * const extractedField = await prisma.extractedField.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ExtractedFields and only return the `id`
     * const extractedFieldWithIdOnly = await prisma.extractedField.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ExtractedFieldUpdateManyAndReturnArgs>(args: SelectSubset<T, ExtractedFieldUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExtractedFieldPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ExtractedField.
     * @param {ExtractedFieldUpsertArgs} args - Arguments to update or create a ExtractedField.
     * @example
     * // Update or create a ExtractedField
     * const extractedField = await prisma.extractedField.upsert({
     *   create: {
     *     // ... data to create a ExtractedField
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ExtractedField we want to update
     *   }
     * })
     */
    upsert<T extends ExtractedFieldUpsertArgs>(args: SelectSubset<T, ExtractedFieldUpsertArgs<ExtArgs>>): Prisma__ExtractedFieldClient<$Result.GetResult<Prisma.$ExtractedFieldPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ExtractedFields.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractedFieldCountArgs} args - Arguments to filter ExtractedFields to count.
     * @example
     * // Count the number of ExtractedFields
     * const count = await prisma.extractedField.count({
     *   where: {
     *     // ... the filter for the ExtractedFields we want to count
     *   }
     * })
    **/
    count<T extends ExtractedFieldCountArgs>(
      args?: Subset<T, ExtractedFieldCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExtractedFieldCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ExtractedField.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractedFieldAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExtractedFieldAggregateArgs>(args: Subset<T, ExtractedFieldAggregateArgs>): Prisma.PrismaPromise<GetExtractedFieldAggregateType<T>>

    /**
     * Group by ExtractedField.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractedFieldGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExtractedFieldGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExtractedFieldGroupByArgs['orderBy'] }
        : { orderBy?: ExtractedFieldGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExtractedFieldGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExtractedFieldGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ExtractedField model
   */
  readonly fields: ExtractedFieldFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ExtractedField.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExtractedFieldClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    document<T extends DocumentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DocumentDefaultArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ExtractedField model
   */
  interface ExtractedFieldFieldRefs {
    readonly id: FieldRef<"ExtractedField", 'String'>
    readonly document_id: FieldRef<"ExtractedField", 'String'>
    readonly column_key: FieldRef<"ExtractedField", 'String'>
    readonly ai_value: FieldRef<"ExtractedField", 'String'>
    readonly value: FieldRef<"ExtractedField", 'String'>
    readonly confidence: FieldRef<"ExtractedField", 'Float'>
    readonly page_number: FieldRef<"ExtractedField", 'Int'>
    readonly source_label: FieldRef<"ExtractedField", 'String'>
    readonly mapping_uncertain: FieldRef<"ExtractedField", 'Boolean'>
    readonly is_edited: FieldRef<"ExtractedField", 'Boolean'>
    readonly created_at: FieldRef<"ExtractedField", 'DateTime'>
    readonly updated_at: FieldRef<"ExtractedField", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ExtractedField findUnique
   */
  export type ExtractedFieldFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedField
     */
    select?: ExtractedFieldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedField
     */
    omit?: ExtractedFieldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedFieldInclude<ExtArgs> | null
    /**
     * Filter, which ExtractedField to fetch.
     */
    where: ExtractedFieldWhereUniqueInput
  }

  /**
   * ExtractedField findUniqueOrThrow
   */
  export type ExtractedFieldFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedField
     */
    select?: ExtractedFieldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedField
     */
    omit?: ExtractedFieldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedFieldInclude<ExtArgs> | null
    /**
     * Filter, which ExtractedField to fetch.
     */
    where: ExtractedFieldWhereUniqueInput
  }

  /**
   * ExtractedField findFirst
   */
  export type ExtractedFieldFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedField
     */
    select?: ExtractedFieldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedField
     */
    omit?: ExtractedFieldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedFieldInclude<ExtArgs> | null
    /**
     * Filter, which ExtractedField to fetch.
     */
    where?: ExtractedFieldWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExtractedFields to fetch.
     */
    orderBy?: ExtractedFieldOrderByWithRelationInput | ExtractedFieldOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExtractedFields.
     */
    cursor?: ExtractedFieldWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExtractedFields from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExtractedFields.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExtractedFields.
     */
    distinct?: ExtractedFieldScalarFieldEnum | ExtractedFieldScalarFieldEnum[]
  }

  /**
   * ExtractedField findFirstOrThrow
   */
  export type ExtractedFieldFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedField
     */
    select?: ExtractedFieldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedField
     */
    omit?: ExtractedFieldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedFieldInclude<ExtArgs> | null
    /**
     * Filter, which ExtractedField to fetch.
     */
    where?: ExtractedFieldWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExtractedFields to fetch.
     */
    orderBy?: ExtractedFieldOrderByWithRelationInput | ExtractedFieldOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExtractedFields.
     */
    cursor?: ExtractedFieldWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExtractedFields from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExtractedFields.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExtractedFields.
     */
    distinct?: ExtractedFieldScalarFieldEnum | ExtractedFieldScalarFieldEnum[]
  }

  /**
   * ExtractedField findMany
   */
  export type ExtractedFieldFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedField
     */
    select?: ExtractedFieldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedField
     */
    omit?: ExtractedFieldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedFieldInclude<ExtArgs> | null
    /**
     * Filter, which ExtractedFields to fetch.
     */
    where?: ExtractedFieldWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExtractedFields to fetch.
     */
    orderBy?: ExtractedFieldOrderByWithRelationInput | ExtractedFieldOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ExtractedFields.
     */
    cursor?: ExtractedFieldWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExtractedFields from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExtractedFields.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExtractedFields.
     */
    distinct?: ExtractedFieldScalarFieldEnum | ExtractedFieldScalarFieldEnum[]
  }

  /**
   * ExtractedField create
   */
  export type ExtractedFieldCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedField
     */
    select?: ExtractedFieldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedField
     */
    omit?: ExtractedFieldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedFieldInclude<ExtArgs> | null
    /**
     * The data needed to create a ExtractedField.
     */
    data: XOR<ExtractedFieldCreateInput, ExtractedFieldUncheckedCreateInput>
  }

  /**
   * ExtractedField createMany
   */
  export type ExtractedFieldCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ExtractedFields.
     */
    data: ExtractedFieldCreateManyInput | ExtractedFieldCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ExtractedField createManyAndReturn
   */
  export type ExtractedFieldCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedField
     */
    select?: ExtractedFieldSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedField
     */
    omit?: ExtractedFieldOmit<ExtArgs> | null
    /**
     * The data used to create many ExtractedFields.
     */
    data: ExtractedFieldCreateManyInput | ExtractedFieldCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedFieldIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExtractedField update
   */
  export type ExtractedFieldUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedField
     */
    select?: ExtractedFieldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedField
     */
    omit?: ExtractedFieldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedFieldInclude<ExtArgs> | null
    /**
     * The data needed to update a ExtractedField.
     */
    data: XOR<ExtractedFieldUpdateInput, ExtractedFieldUncheckedUpdateInput>
    /**
     * Choose, which ExtractedField to update.
     */
    where: ExtractedFieldWhereUniqueInput
  }

  /**
   * ExtractedField updateMany
   */
  export type ExtractedFieldUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ExtractedFields.
     */
    data: XOR<ExtractedFieldUpdateManyMutationInput, ExtractedFieldUncheckedUpdateManyInput>
    /**
     * Filter which ExtractedFields to update
     */
    where?: ExtractedFieldWhereInput
    /**
     * Limit how many ExtractedFields to update.
     */
    limit?: number
  }

  /**
   * ExtractedField updateManyAndReturn
   */
  export type ExtractedFieldUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedField
     */
    select?: ExtractedFieldSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedField
     */
    omit?: ExtractedFieldOmit<ExtArgs> | null
    /**
     * The data used to update ExtractedFields.
     */
    data: XOR<ExtractedFieldUpdateManyMutationInput, ExtractedFieldUncheckedUpdateManyInput>
    /**
     * Filter which ExtractedFields to update
     */
    where?: ExtractedFieldWhereInput
    /**
     * Limit how many ExtractedFields to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedFieldIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExtractedField upsert
   */
  export type ExtractedFieldUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedField
     */
    select?: ExtractedFieldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedField
     */
    omit?: ExtractedFieldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedFieldInclude<ExtArgs> | null
    /**
     * The filter to search for the ExtractedField to update in case it exists.
     */
    where: ExtractedFieldWhereUniqueInput
    /**
     * In case the ExtractedField found by the `where` argument doesn't exist, create a new ExtractedField with this data.
     */
    create: XOR<ExtractedFieldCreateInput, ExtractedFieldUncheckedCreateInput>
    /**
     * In case the ExtractedField was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExtractedFieldUpdateInput, ExtractedFieldUncheckedUpdateInput>
  }

  /**
   * ExtractedField delete
   */
  export type ExtractedFieldDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedField
     */
    select?: ExtractedFieldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedField
     */
    omit?: ExtractedFieldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedFieldInclude<ExtArgs> | null
    /**
     * Filter which ExtractedField to delete.
     */
    where: ExtractedFieldWhereUniqueInput
  }

  /**
   * ExtractedField deleteMany
   */
  export type ExtractedFieldDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExtractedFields to delete
     */
    where?: ExtractedFieldWhereInput
    /**
     * Limit how many ExtractedFields to delete.
     */
    limit?: number
  }

  /**
   * ExtractedField without action
   */
  export type ExtractedFieldDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedField
     */
    select?: ExtractedFieldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedField
     */
    omit?: ExtractedFieldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedFieldInclude<ExtArgs> | null
  }


  /**
   * Model ExtractionRun
   */

  export type AggregateExtractionRun = {
    _count: ExtractionRunCountAggregateOutputType | null
    _avg: ExtractionRunAvgAggregateOutputType | null
    _sum: ExtractionRunSumAggregateOutputType | null
    _min: ExtractionRunMinAggregateOutputType | null
    _max: ExtractionRunMaxAggregateOutputType | null
  }

  export type ExtractionRunAvgAggregateOutputType = {
    input_tokens: number | null
    output_tokens: number | null
  }

  export type ExtractionRunSumAggregateOutputType = {
    input_tokens: number | null
    output_tokens: number | null
  }

  export type ExtractionRunMinAggregateOutputType = {
    id: string | null
    document_id: string | null
    model: string | null
    template_name: string | null
    input_tokens: number | null
    output_tokens: number | null
    created_at: Date | null
  }

  export type ExtractionRunMaxAggregateOutputType = {
    id: string | null
    document_id: string | null
    model: string | null
    template_name: string | null
    input_tokens: number | null
    output_tokens: number | null
    created_at: Date | null
  }

  export type ExtractionRunCountAggregateOutputType = {
    id: number
    document_id: number
    model: number
    template_name: number
    columns: number
    result: number
    input_tokens: number
    output_tokens: number
    created_at: number
    _all: number
  }


  export type ExtractionRunAvgAggregateInputType = {
    input_tokens?: true
    output_tokens?: true
  }

  export type ExtractionRunSumAggregateInputType = {
    input_tokens?: true
    output_tokens?: true
  }

  export type ExtractionRunMinAggregateInputType = {
    id?: true
    document_id?: true
    model?: true
    template_name?: true
    input_tokens?: true
    output_tokens?: true
    created_at?: true
  }

  export type ExtractionRunMaxAggregateInputType = {
    id?: true
    document_id?: true
    model?: true
    template_name?: true
    input_tokens?: true
    output_tokens?: true
    created_at?: true
  }

  export type ExtractionRunCountAggregateInputType = {
    id?: true
    document_id?: true
    model?: true
    template_name?: true
    columns?: true
    result?: true
    input_tokens?: true
    output_tokens?: true
    created_at?: true
    _all?: true
  }

  export type ExtractionRunAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExtractionRun to aggregate.
     */
    where?: ExtractionRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExtractionRuns to fetch.
     */
    orderBy?: ExtractionRunOrderByWithRelationInput | ExtractionRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExtractionRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExtractionRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExtractionRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ExtractionRuns
    **/
    _count?: true | ExtractionRunCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExtractionRunAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExtractionRunSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExtractionRunMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExtractionRunMaxAggregateInputType
  }

  export type GetExtractionRunAggregateType<T extends ExtractionRunAggregateArgs> = {
        [P in keyof T & keyof AggregateExtractionRun]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExtractionRun[P]>
      : GetScalarType<T[P], AggregateExtractionRun[P]>
  }




  export type ExtractionRunGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExtractionRunWhereInput
    orderBy?: ExtractionRunOrderByWithAggregationInput | ExtractionRunOrderByWithAggregationInput[]
    by: ExtractionRunScalarFieldEnum[] | ExtractionRunScalarFieldEnum
    having?: ExtractionRunScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExtractionRunCountAggregateInputType | true
    _avg?: ExtractionRunAvgAggregateInputType
    _sum?: ExtractionRunSumAggregateInputType
    _min?: ExtractionRunMinAggregateInputType
    _max?: ExtractionRunMaxAggregateInputType
  }

  export type ExtractionRunGroupByOutputType = {
    id: string
    document_id: string
    model: string
    template_name: string
    columns: JsonValue
    result: JsonValue
    input_tokens: number | null
    output_tokens: number | null
    created_at: Date
    _count: ExtractionRunCountAggregateOutputType | null
    _avg: ExtractionRunAvgAggregateOutputType | null
    _sum: ExtractionRunSumAggregateOutputType | null
    _min: ExtractionRunMinAggregateOutputType | null
    _max: ExtractionRunMaxAggregateOutputType | null
  }

  type GetExtractionRunGroupByPayload<T extends ExtractionRunGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExtractionRunGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExtractionRunGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExtractionRunGroupByOutputType[P]>
            : GetScalarType<T[P], ExtractionRunGroupByOutputType[P]>
        }
      >
    >


  export type ExtractionRunSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    model?: boolean
    template_name?: boolean
    columns?: boolean
    result?: boolean
    input_tokens?: boolean
    output_tokens?: boolean
    created_at?: boolean
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["extractionRun"]>

  export type ExtractionRunSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    model?: boolean
    template_name?: boolean
    columns?: boolean
    result?: boolean
    input_tokens?: boolean
    output_tokens?: boolean
    created_at?: boolean
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["extractionRun"]>

  export type ExtractionRunSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    model?: boolean
    template_name?: boolean
    columns?: boolean
    result?: boolean
    input_tokens?: boolean
    output_tokens?: boolean
    created_at?: boolean
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["extractionRun"]>

  export type ExtractionRunSelectScalar = {
    id?: boolean
    document_id?: boolean
    model?: boolean
    template_name?: boolean
    columns?: boolean
    result?: boolean
    input_tokens?: boolean
    output_tokens?: boolean
    created_at?: boolean
  }

  export type ExtractionRunOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "document_id" | "model" | "template_name" | "columns" | "result" | "input_tokens" | "output_tokens" | "created_at", ExtArgs["result"]["extractionRun"]>
  export type ExtractionRunInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }
  export type ExtractionRunIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }
  export type ExtractionRunIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }

  export type $ExtractionRunPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ExtractionRun"
    objects: {
      document: Prisma.$DocumentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      document_id: string
      model: string
      template_name: string
      columns: Prisma.JsonValue
      result: Prisma.JsonValue
      input_tokens: number | null
      output_tokens: number | null
      created_at: Date
    }, ExtArgs["result"]["extractionRun"]>
    composites: {}
  }

  type ExtractionRunGetPayload<S extends boolean | null | undefined | ExtractionRunDefaultArgs> = $Result.GetResult<Prisma.$ExtractionRunPayload, S>

  type ExtractionRunCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExtractionRunFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExtractionRunCountAggregateInputType | true
    }

  export interface ExtractionRunDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ExtractionRun'], meta: { name: 'ExtractionRun' } }
    /**
     * Find zero or one ExtractionRun that matches the filter.
     * @param {ExtractionRunFindUniqueArgs} args - Arguments to find a ExtractionRun
     * @example
     * // Get one ExtractionRun
     * const extractionRun = await prisma.extractionRun.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExtractionRunFindUniqueArgs>(args: SelectSubset<T, ExtractionRunFindUniqueArgs<ExtArgs>>): Prisma__ExtractionRunClient<$Result.GetResult<Prisma.$ExtractionRunPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ExtractionRun that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExtractionRunFindUniqueOrThrowArgs} args - Arguments to find a ExtractionRun
     * @example
     * // Get one ExtractionRun
     * const extractionRun = await prisma.extractionRun.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExtractionRunFindUniqueOrThrowArgs>(args: SelectSubset<T, ExtractionRunFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExtractionRunClient<$Result.GetResult<Prisma.$ExtractionRunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExtractionRun that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractionRunFindFirstArgs} args - Arguments to find a ExtractionRun
     * @example
     * // Get one ExtractionRun
     * const extractionRun = await prisma.extractionRun.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExtractionRunFindFirstArgs>(args?: SelectSubset<T, ExtractionRunFindFirstArgs<ExtArgs>>): Prisma__ExtractionRunClient<$Result.GetResult<Prisma.$ExtractionRunPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExtractionRun that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractionRunFindFirstOrThrowArgs} args - Arguments to find a ExtractionRun
     * @example
     * // Get one ExtractionRun
     * const extractionRun = await prisma.extractionRun.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExtractionRunFindFirstOrThrowArgs>(args?: SelectSubset<T, ExtractionRunFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExtractionRunClient<$Result.GetResult<Prisma.$ExtractionRunPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ExtractionRuns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractionRunFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ExtractionRuns
     * const extractionRuns = await prisma.extractionRun.findMany()
     * 
     * // Get first 10 ExtractionRuns
     * const extractionRuns = await prisma.extractionRun.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const extractionRunWithIdOnly = await prisma.extractionRun.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExtractionRunFindManyArgs>(args?: SelectSubset<T, ExtractionRunFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExtractionRunPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ExtractionRun.
     * @param {ExtractionRunCreateArgs} args - Arguments to create a ExtractionRun.
     * @example
     * // Create one ExtractionRun
     * const ExtractionRun = await prisma.extractionRun.create({
     *   data: {
     *     // ... data to create a ExtractionRun
     *   }
     * })
     * 
     */
    create<T extends ExtractionRunCreateArgs>(args: SelectSubset<T, ExtractionRunCreateArgs<ExtArgs>>): Prisma__ExtractionRunClient<$Result.GetResult<Prisma.$ExtractionRunPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ExtractionRuns.
     * @param {ExtractionRunCreateManyArgs} args - Arguments to create many ExtractionRuns.
     * @example
     * // Create many ExtractionRuns
     * const extractionRun = await prisma.extractionRun.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExtractionRunCreateManyArgs>(args?: SelectSubset<T, ExtractionRunCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ExtractionRuns and returns the data saved in the database.
     * @param {ExtractionRunCreateManyAndReturnArgs} args - Arguments to create many ExtractionRuns.
     * @example
     * // Create many ExtractionRuns
     * const extractionRun = await prisma.extractionRun.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ExtractionRuns and only return the `id`
     * const extractionRunWithIdOnly = await prisma.extractionRun.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExtractionRunCreateManyAndReturnArgs>(args?: SelectSubset<T, ExtractionRunCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExtractionRunPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ExtractionRun.
     * @param {ExtractionRunDeleteArgs} args - Arguments to delete one ExtractionRun.
     * @example
     * // Delete one ExtractionRun
     * const ExtractionRun = await prisma.extractionRun.delete({
     *   where: {
     *     // ... filter to delete one ExtractionRun
     *   }
     * })
     * 
     */
    delete<T extends ExtractionRunDeleteArgs>(args: SelectSubset<T, ExtractionRunDeleteArgs<ExtArgs>>): Prisma__ExtractionRunClient<$Result.GetResult<Prisma.$ExtractionRunPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ExtractionRun.
     * @param {ExtractionRunUpdateArgs} args - Arguments to update one ExtractionRun.
     * @example
     * // Update one ExtractionRun
     * const extractionRun = await prisma.extractionRun.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExtractionRunUpdateArgs>(args: SelectSubset<T, ExtractionRunUpdateArgs<ExtArgs>>): Prisma__ExtractionRunClient<$Result.GetResult<Prisma.$ExtractionRunPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ExtractionRuns.
     * @param {ExtractionRunDeleteManyArgs} args - Arguments to filter ExtractionRuns to delete.
     * @example
     * // Delete a few ExtractionRuns
     * const { count } = await prisma.extractionRun.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExtractionRunDeleteManyArgs>(args?: SelectSubset<T, ExtractionRunDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExtractionRuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractionRunUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ExtractionRuns
     * const extractionRun = await prisma.extractionRun.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExtractionRunUpdateManyArgs>(args: SelectSubset<T, ExtractionRunUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExtractionRuns and returns the data updated in the database.
     * @param {ExtractionRunUpdateManyAndReturnArgs} args - Arguments to update many ExtractionRuns.
     * @example
     * // Update many ExtractionRuns
     * const extractionRun = await prisma.extractionRun.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ExtractionRuns and only return the `id`
     * const extractionRunWithIdOnly = await prisma.extractionRun.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ExtractionRunUpdateManyAndReturnArgs>(args: SelectSubset<T, ExtractionRunUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExtractionRunPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ExtractionRun.
     * @param {ExtractionRunUpsertArgs} args - Arguments to update or create a ExtractionRun.
     * @example
     * // Update or create a ExtractionRun
     * const extractionRun = await prisma.extractionRun.upsert({
     *   create: {
     *     // ... data to create a ExtractionRun
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ExtractionRun we want to update
     *   }
     * })
     */
    upsert<T extends ExtractionRunUpsertArgs>(args: SelectSubset<T, ExtractionRunUpsertArgs<ExtArgs>>): Prisma__ExtractionRunClient<$Result.GetResult<Prisma.$ExtractionRunPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ExtractionRuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractionRunCountArgs} args - Arguments to filter ExtractionRuns to count.
     * @example
     * // Count the number of ExtractionRuns
     * const count = await prisma.extractionRun.count({
     *   where: {
     *     // ... the filter for the ExtractionRuns we want to count
     *   }
     * })
    **/
    count<T extends ExtractionRunCountArgs>(
      args?: Subset<T, ExtractionRunCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExtractionRunCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ExtractionRun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractionRunAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExtractionRunAggregateArgs>(args: Subset<T, ExtractionRunAggregateArgs>): Prisma.PrismaPromise<GetExtractionRunAggregateType<T>>

    /**
     * Group by ExtractionRun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractionRunGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExtractionRunGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExtractionRunGroupByArgs['orderBy'] }
        : { orderBy?: ExtractionRunGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExtractionRunGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExtractionRunGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ExtractionRun model
   */
  readonly fields: ExtractionRunFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ExtractionRun.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExtractionRunClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    document<T extends DocumentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DocumentDefaultArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ExtractionRun model
   */
  interface ExtractionRunFieldRefs {
    readonly id: FieldRef<"ExtractionRun", 'String'>
    readonly document_id: FieldRef<"ExtractionRun", 'String'>
    readonly model: FieldRef<"ExtractionRun", 'String'>
    readonly template_name: FieldRef<"ExtractionRun", 'String'>
    readonly columns: FieldRef<"ExtractionRun", 'Json'>
    readonly result: FieldRef<"ExtractionRun", 'Json'>
    readonly input_tokens: FieldRef<"ExtractionRun", 'Int'>
    readonly output_tokens: FieldRef<"ExtractionRun", 'Int'>
    readonly created_at: FieldRef<"ExtractionRun", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ExtractionRun findUnique
   */
  export type ExtractionRunFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractionRun
     */
    select?: ExtractionRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractionRun
     */
    omit?: ExtractionRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractionRunInclude<ExtArgs> | null
    /**
     * Filter, which ExtractionRun to fetch.
     */
    where: ExtractionRunWhereUniqueInput
  }

  /**
   * ExtractionRun findUniqueOrThrow
   */
  export type ExtractionRunFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractionRun
     */
    select?: ExtractionRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractionRun
     */
    omit?: ExtractionRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractionRunInclude<ExtArgs> | null
    /**
     * Filter, which ExtractionRun to fetch.
     */
    where: ExtractionRunWhereUniqueInput
  }

  /**
   * ExtractionRun findFirst
   */
  export type ExtractionRunFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractionRun
     */
    select?: ExtractionRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractionRun
     */
    omit?: ExtractionRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractionRunInclude<ExtArgs> | null
    /**
     * Filter, which ExtractionRun to fetch.
     */
    where?: ExtractionRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExtractionRuns to fetch.
     */
    orderBy?: ExtractionRunOrderByWithRelationInput | ExtractionRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExtractionRuns.
     */
    cursor?: ExtractionRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExtractionRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExtractionRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExtractionRuns.
     */
    distinct?: ExtractionRunScalarFieldEnum | ExtractionRunScalarFieldEnum[]
  }

  /**
   * ExtractionRun findFirstOrThrow
   */
  export type ExtractionRunFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractionRun
     */
    select?: ExtractionRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractionRun
     */
    omit?: ExtractionRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractionRunInclude<ExtArgs> | null
    /**
     * Filter, which ExtractionRun to fetch.
     */
    where?: ExtractionRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExtractionRuns to fetch.
     */
    orderBy?: ExtractionRunOrderByWithRelationInput | ExtractionRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExtractionRuns.
     */
    cursor?: ExtractionRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExtractionRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExtractionRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExtractionRuns.
     */
    distinct?: ExtractionRunScalarFieldEnum | ExtractionRunScalarFieldEnum[]
  }

  /**
   * ExtractionRun findMany
   */
  export type ExtractionRunFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractionRun
     */
    select?: ExtractionRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractionRun
     */
    omit?: ExtractionRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractionRunInclude<ExtArgs> | null
    /**
     * Filter, which ExtractionRuns to fetch.
     */
    where?: ExtractionRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExtractionRuns to fetch.
     */
    orderBy?: ExtractionRunOrderByWithRelationInput | ExtractionRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ExtractionRuns.
     */
    cursor?: ExtractionRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExtractionRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExtractionRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExtractionRuns.
     */
    distinct?: ExtractionRunScalarFieldEnum | ExtractionRunScalarFieldEnum[]
  }

  /**
   * ExtractionRun create
   */
  export type ExtractionRunCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractionRun
     */
    select?: ExtractionRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractionRun
     */
    omit?: ExtractionRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractionRunInclude<ExtArgs> | null
    /**
     * The data needed to create a ExtractionRun.
     */
    data: XOR<ExtractionRunCreateInput, ExtractionRunUncheckedCreateInput>
  }

  /**
   * ExtractionRun createMany
   */
  export type ExtractionRunCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ExtractionRuns.
     */
    data: ExtractionRunCreateManyInput | ExtractionRunCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ExtractionRun createManyAndReturn
   */
  export type ExtractionRunCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractionRun
     */
    select?: ExtractionRunSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractionRun
     */
    omit?: ExtractionRunOmit<ExtArgs> | null
    /**
     * The data used to create many ExtractionRuns.
     */
    data: ExtractionRunCreateManyInput | ExtractionRunCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractionRunIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExtractionRun update
   */
  export type ExtractionRunUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractionRun
     */
    select?: ExtractionRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractionRun
     */
    omit?: ExtractionRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractionRunInclude<ExtArgs> | null
    /**
     * The data needed to update a ExtractionRun.
     */
    data: XOR<ExtractionRunUpdateInput, ExtractionRunUncheckedUpdateInput>
    /**
     * Choose, which ExtractionRun to update.
     */
    where: ExtractionRunWhereUniqueInput
  }

  /**
   * ExtractionRun updateMany
   */
  export type ExtractionRunUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ExtractionRuns.
     */
    data: XOR<ExtractionRunUpdateManyMutationInput, ExtractionRunUncheckedUpdateManyInput>
    /**
     * Filter which ExtractionRuns to update
     */
    where?: ExtractionRunWhereInput
    /**
     * Limit how many ExtractionRuns to update.
     */
    limit?: number
  }

  /**
   * ExtractionRun updateManyAndReturn
   */
  export type ExtractionRunUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractionRun
     */
    select?: ExtractionRunSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractionRun
     */
    omit?: ExtractionRunOmit<ExtArgs> | null
    /**
     * The data used to update ExtractionRuns.
     */
    data: XOR<ExtractionRunUpdateManyMutationInput, ExtractionRunUncheckedUpdateManyInput>
    /**
     * Filter which ExtractionRuns to update
     */
    where?: ExtractionRunWhereInput
    /**
     * Limit how many ExtractionRuns to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractionRunIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExtractionRun upsert
   */
  export type ExtractionRunUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractionRun
     */
    select?: ExtractionRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractionRun
     */
    omit?: ExtractionRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractionRunInclude<ExtArgs> | null
    /**
     * The filter to search for the ExtractionRun to update in case it exists.
     */
    where: ExtractionRunWhereUniqueInput
    /**
     * In case the ExtractionRun found by the `where` argument doesn't exist, create a new ExtractionRun with this data.
     */
    create: XOR<ExtractionRunCreateInput, ExtractionRunUncheckedCreateInput>
    /**
     * In case the ExtractionRun was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExtractionRunUpdateInput, ExtractionRunUncheckedUpdateInput>
  }

  /**
   * ExtractionRun delete
   */
  export type ExtractionRunDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractionRun
     */
    select?: ExtractionRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractionRun
     */
    omit?: ExtractionRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractionRunInclude<ExtArgs> | null
    /**
     * Filter which ExtractionRun to delete.
     */
    where: ExtractionRunWhereUniqueInput
  }

  /**
   * ExtractionRun deleteMany
   */
  export type ExtractionRunDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExtractionRuns to delete
     */
    where?: ExtractionRunWhereInput
    /**
     * Limit how many ExtractionRuns to delete.
     */
    limit?: number
  }

  /**
   * ExtractionRun without action
   */
  export type ExtractionRunDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractionRun
     */
    select?: ExtractionRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractionRun
     */
    omit?: ExtractionRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractionRunInclude<ExtArgs> | null
  }


  /**
   * Model FieldChange
   */

  export type AggregateFieldChange = {
    _count: FieldChangeCountAggregateOutputType | null
    _min: FieldChangeMinAggregateOutputType | null
    _max: FieldChangeMaxAggregateOutputType | null
  }

  export type FieldChangeMinAggregateOutputType = {
    id: string | null
    document_id: string | null
    batch_id: string | null
    user_id: string | null
    column_key: string | null
    column_name: string | null
    old_value: string | null
    new_value: string | null
    source: $Enums.FieldChangeSource | null
    created_at: Date | null
  }

  export type FieldChangeMaxAggregateOutputType = {
    id: string | null
    document_id: string | null
    batch_id: string | null
    user_id: string | null
    column_key: string | null
    column_name: string | null
    old_value: string | null
    new_value: string | null
    source: $Enums.FieldChangeSource | null
    created_at: Date | null
  }

  export type FieldChangeCountAggregateOutputType = {
    id: number
    document_id: number
    batch_id: number
    user_id: number
    column_key: number
    column_name: number
    old_value: number
    new_value: number
    source: number
    created_at: number
    _all: number
  }


  export type FieldChangeMinAggregateInputType = {
    id?: true
    document_id?: true
    batch_id?: true
    user_id?: true
    column_key?: true
    column_name?: true
    old_value?: true
    new_value?: true
    source?: true
    created_at?: true
  }

  export type FieldChangeMaxAggregateInputType = {
    id?: true
    document_id?: true
    batch_id?: true
    user_id?: true
    column_key?: true
    column_name?: true
    old_value?: true
    new_value?: true
    source?: true
    created_at?: true
  }

  export type FieldChangeCountAggregateInputType = {
    id?: true
    document_id?: true
    batch_id?: true
    user_id?: true
    column_key?: true
    column_name?: true
    old_value?: true
    new_value?: true
    source?: true
    created_at?: true
    _all?: true
  }

  export type FieldChangeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FieldChange to aggregate.
     */
    where?: FieldChangeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FieldChanges to fetch.
     */
    orderBy?: FieldChangeOrderByWithRelationInput | FieldChangeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FieldChangeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FieldChanges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FieldChanges.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FieldChanges
    **/
    _count?: true | FieldChangeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FieldChangeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FieldChangeMaxAggregateInputType
  }

  export type GetFieldChangeAggregateType<T extends FieldChangeAggregateArgs> = {
        [P in keyof T & keyof AggregateFieldChange]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFieldChange[P]>
      : GetScalarType<T[P], AggregateFieldChange[P]>
  }




  export type FieldChangeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FieldChangeWhereInput
    orderBy?: FieldChangeOrderByWithAggregationInput | FieldChangeOrderByWithAggregationInput[]
    by: FieldChangeScalarFieldEnum[] | FieldChangeScalarFieldEnum
    having?: FieldChangeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FieldChangeCountAggregateInputType | true
    _min?: FieldChangeMinAggregateInputType
    _max?: FieldChangeMaxAggregateInputType
  }

  export type FieldChangeGroupByOutputType = {
    id: string
    document_id: string
    batch_id: string
    user_id: string | null
    column_key: string
    column_name: string
    old_value: string | null
    new_value: string | null
    source: $Enums.FieldChangeSource
    created_at: Date
    _count: FieldChangeCountAggregateOutputType | null
    _min: FieldChangeMinAggregateOutputType | null
    _max: FieldChangeMaxAggregateOutputType | null
  }

  type GetFieldChangeGroupByPayload<T extends FieldChangeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FieldChangeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FieldChangeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FieldChangeGroupByOutputType[P]>
            : GetScalarType<T[P], FieldChangeGroupByOutputType[P]>
        }
      >
    >


  export type FieldChangeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    batch_id?: boolean
    user_id?: boolean
    column_key?: boolean
    column_name?: boolean
    old_value?: boolean
    new_value?: boolean
    source?: boolean
    created_at?: boolean
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fieldChange"]>

  export type FieldChangeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    batch_id?: boolean
    user_id?: boolean
    column_key?: boolean
    column_name?: boolean
    old_value?: boolean
    new_value?: boolean
    source?: boolean
    created_at?: boolean
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fieldChange"]>

  export type FieldChangeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    batch_id?: boolean
    user_id?: boolean
    column_key?: boolean
    column_name?: boolean
    old_value?: boolean
    new_value?: boolean
    source?: boolean
    created_at?: boolean
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fieldChange"]>

  export type FieldChangeSelectScalar = {
    id?: boolean
    document_id?: boolean
    batch_id?: boolean
    user_id?: boolean
    column_key?: boolean
    column_name?: boolean
    old_value?: boolean
    new_value?: boolean
    source?: boolean
    created_at?: boolean
  }

  export type FieldChangeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "document_id" | "batch_id" | "user_id" | "column_key" | "column_name" | "old_value" | "new_value" | "source" | "created_at", ExtArgs["result"]["fieldChange"]>
  export type FieldChangeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }
  export type FieldChangeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }
  export type FieldChangeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }

  export type $FieldChangePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FieldChange"
    objects: {
      document: Prisma.$DocumentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      document_id: string
      batch_id: string
      user_id: string | null
      column_key: string
      column_name: string
      old_value: string | null
      new_value: string | null
      source: $Enums.FieldChangeSource
      created_at: Date
    }, ExtArgs["result"]["fieldChange"]>
    composites: {}
  }

  type FieldChangeGetPayload<S extends boolean | null | undefined | FieldChangeDefaultArgs> = $Result.GetResult<Prisma.$FieldChangePayload, S>

  type FieldChangeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FieldChangeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FieldChangeCountAggregateInputType | true
    }

  export interface FieldChangeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FieldChange'], meta: { name: 'FieldChange' } }
    /**
     * Find zero or one FieldChange that matches the filter.
     * @param {FieldChangeFindUniqueArgs} args - Arguments to find a FieldChange
     * @example
     * // Get one FieldChange
     * const fieldChange = await prisma.fieldChange.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FieldChangeFindUniqueArgs>(args: SelectSubset<T, FieldChangeFindUniqueArgs<ExtArgs>>): Prisma__FieldChangeClient<$Result.GetResult<Prisma.$FieldChangePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FieldChange that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FieldChangeFindUniqueOrThrowArgs} args - Arguments to find a FieldChange
     * @example
     * // Get one FieldChange
     * const fieldChange = await prisma.fieldChange.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FieldChangeFindUniqueOrThrowArgs>(args: SelectSubset<T, FieldChangeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FieldChangeClient<$Result.GetResult<Prisma.$FieldChangePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FieldChange that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FieldChangeFindFirstArgs} args - Arguments to find a FieldChange
     * @example
     * // Get one FieldChange
     * const fieldChange = await prisma.fieldChange.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FieldChangeFindFirstArgs>(args?: SelectSubset<T, FieldChangeFindFirstArgs<ExtArgs>>): Prisma__FieldChangeClient<$Result.GetResult<Prisma.$FieldChangePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FieldChange that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FieldChangeFindFirstOrThrowArgs} args - Arguments to find a FieldChange
     * @example
     * // Get one FieldChange
     * const fieldChange = await prisma.fieldChange.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FieldChangeFindFirstOrThrowArgs>(args?: SelectSubset<T, FieldChangeFindFirstOrThrowArgs<ExtArgs>>): Prisma__FieldChangeClient<$Result.GetResult<Prisma.$FieldChangePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FieldChanges that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FieldChangeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FieldChanges
     * const fieldChanges = await prisma.fieldChange.findMany()
     * 
     * // Get first 10 FieldChanges
     * const fieldChanges = await prisma.fieldChange.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fieldChangeWithIdOnly = await prisma.fieldChange.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FieldChangeFindManyArgs>(args?: SelectSubset<T, FieldChangeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FieldChangePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FieldChange.
     * @param {FieldChangeCreateArgs} args - Arguments to create a FieldChange.
     * @example
     * // Create one FieldChange
     * const FieldChange = await prisma.fieldChange.create({
     *   data: {
     *     // ... data to create a FieldChange
     *   }
     * })
     * 
     */
    create<T extends FieldChangeCreateArgs>(args: SelectSubset<T, FieldChangeCreateArgs<ExtArgs>>): Prisma__FieldChangeClient<$Result.GetResult<Prisma.$FieldChangePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FieldChanges.
     * @param {FieldChangeCreateManyArgs} args - Arguments to create many FieldChanges.
     * @example
     * // Create many FieldChanges
     * const fieldChange = await prisma.fieldChange.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FieldChangeCreateManyArgs>(args?: SelectSubset<T, FieldChangeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FieldChanges and returns the data saved in the database.
     * @param {FieldChangeCreateManyAndReturnArgs} args - Arguments to create many FieldChanges.
     * @example
     * // Create many FieldChanges
     * const fieldChange = await prisma.fieldChange.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FieldChanges and only return the `id`
     * const fieldChangeWithIdOnly = await prisma.fieldChange.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FieldChangeCreateManyAndReturnArgs>(args?: SelectSubset<T, FieldChangeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FieldChangePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FieldChange.
     * @param {FieldChangeDeleteArgs} args - Arguments to delete one FieldChange.
     * @example
     * // Delete one FieldChange
     * const FieldChange = await prisma.fieldChange.delete({
     *   where: {
     *     // ... filter to delete one FieldChange
     *   }
     * })
     * 
     */
    delete<T extends FieldChangeDeleteArgs>(args: SelectSubset<T, FieldChangeDeleteArgs<ExtArgs>>): Prisma__FieldChangeClient<$Result.GetResult<Prisma.$FieldChangePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FieldChange.
     * @param {FieldChangeUpdateArgs} args - Arguments to update one FieldChange.
     * @example
     * // Update one FieldChange
     * const fieldChange = await prisma.fieldChange.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FieldChangeUpdateArgs>(args: SelectSubset<T, FieldChangeUpdateArgs<ExtArgs>>): Prisma__FieldChangeClient<$Result.GetResult<Prisma.$FieldChangePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FieldChanges.
     * @param {FieldChangeDeleteManyArgs} args - Arguments to filter FieldChanges to delete.
     * @example
     * // Delete a few FieldChanges
     * const { count } = await prisma.fieldChange.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FieldChangeDeleteManyArgs>(args?: SelectSubset<T, FieldChangeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FieldChanges.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FieldChangeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FieldChanges
     * const fieldChange = await prisma.fieldChange.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FieldChangeUpdateManyArgs>(args: SelectSubset<T, FieldChangeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FieldChanges and returns the data updated in the database.
     * @param {FieldChangeUpdateManyAndReturnArgs} args - Arguments to update many FieldChanges.
     * @example
     * // Update many FieldChanges
     * const fieldChange = await prisma.fieldChange.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FieldChanges and only return the `id`
     * const fieldChangeWithIdOnly = await prisma.fieldChange.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FieldChangeUpdateManyAndReturnArgs>(args: SelectSubset<T, FieldChangeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FieldChangePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FieldChange.
     * @param {FieldChangeUpsertArgs} args - Arguments to update or create a FieldChange.
     * @example
     * // Update or create a FieldChange
     * const fieldChange = await prisma.fieldChange.upsert({
     *   create: {
     *     // ... data to create a FieldChange
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FieldChange we want to update
     *   }
     * })
     */
    upsert<T extends FieldChangeUpsertArgs>(args: SelectSubset<T, FieldChangeUpsertArgs<ExtArgs>>): Prisma__FieldChangeClient<$Result.GetResult<Prisma.$FieldChangePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FieldChanges.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FieldChangeCountArgs} args - Arguments to filter FieldChanges to count.
     * @example
     * // Count the number of FieldChanges
     * const count = await prisma.fieldChange.count({
     *   where: {
     *     // ... the filter for the FieldChanges we want to count
     *   }
     * })
    **/
    count<T extends FieldChangeCountArgs>(
      args?: Subset<T, FieldChangeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FieldChangeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FieldChange.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FieldChangeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FieldChangeAggregateArgs>(args: Subset<T, FieldChangeAggregateArgs>): Prisma.PrismaPromise<GetFieldChangeAggregateType<T>>

    /**
     * Group by FieldChange.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FieldChangeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FieldChangeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FieldChangeGroupByArgs['orderBy'] }
        : { orderBy?: FieldChangeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FieldChangeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFieldChangeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FieldChange model
   */
  readonly fields: FieldChangeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FieldChange.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FieldChangeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    document<T extends DocumentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DocumentDefaultArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FieldChange model
   */
  interface FieldChangeFieldRefs {
    readonly id: FieldRef<"FieldChange", 'String'>
    readonly document_id: FieldRef<"FieldChange", 'String'>
    readonly batch_id: FieldRef<"FieldChange", 'String'>
    readonly user_id: FieldRef<"FieldChange", 'String'>
    readonly column_key: FieldRef<"FieldChange", 'String'>
    readonly column_name: FieldRef<"FieldChange", 'String'>
    readonly old_value: FieldRef<"FieldChange", 'String'>
    readonly new_value: FieldRef<"FieldChange", 'String'>
    readonly source: FieldRef<"FieldChange", 'FieldChangeSource'>
    readonly created_at: FieldRef<"FieldChange", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FieldChange findUnique
   */
  export type FieldChangeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldChange
     */
    select?: FieldChangeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldChange
     */
    omit?: FieldChangeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FieldChangeInclude<ExtArgs> | null
    /**
     * Filter, which FieldChange to fetch.
     */
    where: FieldChangeWhereUniqueInput
  }

  /**
   * FieldChange findUniqueOrThrow
   */
  export type FieldChangeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldChange
     */
    select?: FieldChangeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldChange
     */
    omit?: FieldChangeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FieldChangeInclude<ExtArgs> | null
    /**
     * Filter, which FieldChange to fetch.
     */
    where: FieldChangeWhereUniqueInput
  }

  /**
   * FieldChange findFirst
   */
  export type FieldChangeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldChange
     */
    select?: FieldChangeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldChange
     */
    omit?: FieldChangeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FieldChangeInclude<ExtArgs> | null
    /**
     * Filter, which FieldChange to fetch.
     */
    where?: FieldChangeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FieldChanges to fetch.
     */
    orderBy?: FieldChangeOrderByWithRelationInput | FieldChangeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FieldChanges.
     */
    cursor?: FieldChangeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FieldChanges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FieldChanges.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FieldChanges.
     */
    distinct?: FieldChangeScalarFieldEnum | FieldChangeScalarFieldEnum[]
  }

  /**
   * FieldChange findFirstOrThrow
   */
  export type FieldChangeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldChange
     */
    select?: FieldChangeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldChange
     */
    omit?: FieldChangeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FieldChangeInclude<ExtArgs> | null
    /**
     * Filter, which FieldChange to fetch.
     */
    where?: FieldChangeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FieldChanges to fetch.
     */
    orderBy?: FieldChangeOrderByWithRelationInput | FieldChangeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FieldChanges.
     */
    cursor?: FieldChangeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FieldChanges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FieldChanges.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FieldChanges.
     */
    distinct?: FieldChangeScalarFieldEnum | FieldChangeScalarFieldEnum[]
  }

  /**
   * FieldChange findMany
   */
  export type FieldChangeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldChange
     */
    select?: FieldChangeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldChange
     */
    omit?: FieldChangeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FieldChangeInclude<ExtArgs> | null
    /**
     * Filter, which FieldChanges to fetch.
     */
    where?: FieldChangeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FieldChanges to fetch.
     */
    orderBy?: FieldChangeOrderByWithRelationInput | FieldChangeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FieldChanges.
     */
    cursor?: FieldChangeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FieldChanges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FieldChanges.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FieldChanges.
     */
    distinct?: FieldChangeScalarFieldEnum | FieldChangeScalarFieldEnum[]
  }

  /**
   * FieldChange create
   */
  export type FieldChangeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldChange
     */
    select?: FieldChangeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldChange
     */
    omit?: FieldChangeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FieldChangeInclude<ExtArgs> | null
    /**
     * The data needed to create a FieldChange.
     */
    data: XOR<FieldChangeCreateInput, FieldChangeUncheckedCreateInput>
  }

  /**
   * FieldChange createMany
   */
  export type FieldChangeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FieldChanges.
     */
    data: FieldChangeCreateManyInput | FieldChangeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FieldChange createManyAndReturn
   */
  export type FieldChangeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldChange
     */
    select?: FieldChangeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FieldChange
     */
    omit?: FieldChangeOmit<ExtArgs> | null
    /**
     * The data used to create many FieldChanges.
     */
    data: FieldChangeCreateManyInput | FieldChangeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FieldChangeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FieldChange update
   */
  export type FieldChangeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldChange
     */
    select?: FieldChangeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldChange
     */
    omit?: FieldChangeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FieldChangeInclude<ExtArgs> | null
    /**
     * The data needed to update a FieldChange.
     */
    data: XOR<FieldChangeUpdateInput, FieldChangeUncheckedUpdateInput>
    /**
     * Choose, which FieldChange to update.
     */
    where: FieldChangeWhereUniqueInput
  }

  /**
   * FieldChange updateMany
   */
  export type FieldChangeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FieldChanges.
     */
    data: XOR<FieldChangeUpdateManyMutationInput, FieldChangeUncheckedUpdateManyInput>
    /**
     * Filter which FieldChanges to update
     */
    where?: FieldChangeWhereInput
    /**
     * Limit how many FieldChanges to update.
     */
    limit?: number
  }

  /**
   * FieldChange updateManyAndReturn
   */
  export type FieldChangeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldChange
     */
    select?: FieldChangeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FieldChange
     */
    omit?: FieldChangeOmit<ExtArgs> | null
    /**
     * The data used to update FieldChanges.
     */
    data: XOR<FieldChangeUpdateManyMutationInput, FieldChangeUncheckedUpdateManyInput>
    /**
     * Filter which FieldChanges to update
     */
    where?: FieldChangeWhereInput
    /**
     * Limit how many FieldChanges to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FieldChangeIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FieldChange upsert
   */
  export type FieldChangeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldChange
     */
    select?: FieldChangeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldChange
     */
    omit?: FieldChangeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FieldChangeInclude<ExtArgs> | null
    /**
     * The filter to search for the FieldChange to update in case it exists.
     */
    where: FieldChangeWhereUniqueInput
    /**
     * In case the FieldChange found by the `where` argument doesn't exist, create a new FieldChange with this data.
     */
    create: XOR<FieldChangeCreateInput, FieldChangeUncheckedCreateInput>
    /**
     * In case the FieldChange was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FieldChangeUpdateInput, FieldChangeUncheckedUpdateInput>
  }

  /**
   * FieldChange delete
   */
  export type FieldChangeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldChange
     */
    select?: FieldChangeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldChange
     */
    omit?: FieldChangeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FieldChangeInclude<ExtArgs> | null
    /**
     * Filter which FieldChange to delete.
     */
    where: FieldChangeWhereUniqueInput
  }

  /**
   * FieldChange deleteMany
   */
  export type FieldChangeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FieldChanges to delete
     */
    where?: FieldChangeWhereInput
    /**
     * Limit how many FieldChanges to delete.
     */
    limit?: number
  }

  /**
   * FieldChange without action
   */
  export type FieldChangeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldChange
     */
    select?: FieldChangeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldChange
     */
    omit?: FieldChangeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FieldChangeInclude<ExtArgs> | null
  }


  /**
   * Model Export
   */

  export type AggregateExport = {
    _count: ExportCountAggregateOutputType | null
    _avg: ExportAvgAggregateOutputType | null
    _sum: ExportSumAggregateOutputType | null
    _min: ExportMinAggregateOutputType | null
    _max: ExportMaxAggregateOutputType | null
  }

  export type ExportAvgAggregateOutputType = {
    record_count: number | null
  }

  export type ExportSumAggregateOutputType = {
    record_count: number | null
  }

  export type ExportMinAggregateOutputType = {
    id: string | null
    batch_id: string | null
    user_id: string | null
    file_name: string | null
    record_count: number | null
    date_format: $Enums.DateFormat | null
    created_at: Date | null
  }

  export type ExportMaxAggregateOutputType = {
    id: string | null
    batch_id: string | null
    user_id: string | null
    file_name: string | null
    record_count: number | null
    date_format: $Enums.DateFormat | null
    created_at: Date | null
  }

  export type ExportCountAggregateOutputType = {
    id: number
    batch_id: number
    user_id: number
    file_name: number
    record_count: number
    columns: number
    rows: number
    date_format: number
    created_at: number
    _all: number
  }


  export type ExportAvgAggregateInputType = {
    record_count?: true
  }

  export type ExportSumAggregateInputType = {
    record_count?: true
  }

  export type ExportMinAggregateInputType = {
    id?: true
    batch_id?: true
    user_id?: true
    file_name?: true
    record_count?: true
    date_format?: true
    created_at?: true
  }

  export type ExportMaxAggregateInputType = {
    id?: true
    batch_id?: true
    user_id?: true
    file_name?: true
    record_count?: true
    date_format?: true
    created_at?: true
  }

  export type ExportCountAggregateInputType = {
    id?: true
    batch_id?: true
    user_id?: true
    file_name?: true
    record_count?: true
    columns?: true
    rows?: true
    date_format?: true
    created_at?: true
    _all?: true
  }

  export type ExportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Export to aggregate.
     */
    where?: ExportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Exports to fetch.
     */
    orderBy?: ExportOrderByWithRelationInput | ExportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Exports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Exports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Exports
    **/
    _count?: true | ExportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExportAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExportSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExportMaxAggregateInputType
  }

  export type GetExportAggregateType<T extends ExportAggregateArgs> = {
        [P in keyof T & keyof AggregateExport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExport[P]>
      : GetScalarType<T[P], AggregateExport[P]>
  }




  export type ExportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExportWhereInput
    orderBy?: ExportOrderByWithAggregationInput | ExportOrderByWithAggregationInput[]
    by: ExportScalarFieldEnum[] | ExportScalarFieldEnum
    having?: ExportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExportCountAggregateInputType | true
    _avg?: ExportAvgAggregateInputType
    _sum?: ExportSumAggregateInputType
    _min?: ExportMinAggregateInputType
    _max?: ExportMaxAggregateInputType
  }

  export type ExportGroupByOutputType = {
    id: string
    batch_id: string
    user_id: string
    file_name: string
    record_count: number
    columns: JsonValue
    rows: JsonValue
    date_format: $Enums.DateFormat
    created_at: Date
    _count: ExportCountAggregateOutputType | null
    _avg: ExportAvgAggregateOutputType | null
    _sum: ExportSumAggregateOutputType | null
    _min: ExportMinAggregateOutputType | null
    _max: ExportMaxAggregateOutputType | null
  }

  type GetExportGroupByPayload<T extends ExportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExportGroupByOutputType[P]>
            : GetScalarType<T[P], ExportGroupByOutputType[P]>
        }
      >
    >


  export type ExportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    batch_id?: boolean
    user_id?: boolean
    file_name?: boolean
    record_count?: boolean
    columns?: boolean
    rows?: boolean
    date_format?: boolean
    created_at?: boolean
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["export"]>

  export type ExportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    batch_id?: boolean
    user_id?: boolean
    file_name?: boolean
    record_count?: boolean
    columns?: boolean
    rows?: boolean
    date_format?: boolean
    created_at?: boolean
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["export"]>

  export type ExportSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    batch_id?: boolean
    user_id?: boolean
    file_name?: boolean
    record_count?: boolean
    columns?: boolean
    rows?: boolean
    date_format?: boolean
    created_at?: boolean
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["export"]>

  export type ExportSelectScalar = {
    id?: boolean
    batch_id?: boolean
    user_id?: boolean
    file_name?: boolean
    record_count?: boolean
    columns?: boolean
    rows?: boolean
    date_format?: boolean
    created_at?: boolean
  }

  export type ExportOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "batch_id" | "user_id" | "file_name" | "record_count" | "columns" | "rows" | "date_format" | "created_at", ExtArgs["result"]["export"]>
  export type ExportInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ExportIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ExportIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ExportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Export"
    objects: {
      batch: Prisma.$BatchPayload<ExtArgs>
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      batch_id: string
      user_id: string
      file_name: string
      record_count: number
      columns: Prisma.JsonValue
      rows: Prisma.JsonValue
      date_format: $Enums.DateFormat
      created_at: Date
    }, ExtArgs["result"]["export"]>
    composites: {}
  }

  type ExportGetPayload<S extends boolean | null | undefined | ExportDefaultArgs> = $Result.GetResult<Prisma.$ExportPayload, S>

  type ExportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExportCountAggregateInputType | true
    }

  export interface ExportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Export'], meta: { name: 'Export' } }
    /**
     * Find zero or one Export that matches the filter.
     * @param {ExportFindUniqueArgs} args - Arguments to find a Export
     * @example
     * // Get one Export
     * const export = await prisma.export.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExportFindUniqueArgs>(args: SelectSubset<T, ExportFindUniqueArgs<ExtArgs>>): Prisma__ExportClient<$Result.GetResult<Prisma.$ExportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Export that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExportFindUniqueOrThrowArgs} args - Arguments to find a Export
     * @example
     * // Get one Export
     * const export = await prisma.export.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExportFindUniqueOrThrowArgs>(args: SelectSubset<T, ExportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExportClient<$Result.GetResult<Prisma.$ExportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Export that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExportFindFirstArgs} args - Arguments to find a Export
     * @example
     * // Get one Export
     * const export = await prisma.export.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExportFindFirstArgs>(args?: SelectSubset<T, ExportFindFirstArgs<ExtArgs>>): Prisma__ExportClient<$Result.GetResult<Prisma.$ExportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Export that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExportFindFirstOrThrowArgs} args - Arguments to find a Export
     * @example
     * // Get one Export
     * const export = await prisma.export.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExportFindFirstOrThrowArgs>(args?: SelectSubset<T, ExportFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExportClient<$Result.GetResult<Prisma.$ExportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Exports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Exports
     * const exports = await prisma.export.findMany()
     * 
     * // Get first 10 Exports
     * const exports = await prisma.export.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const exportWithIdOnly = await prisma.export.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExportFindManyArgs>(args?: SelectSubset<T, ExportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Export.
     * @param {ExportCreateArgs} args - Arguments to create a Export.
     * @example
     * // Create one Export
     * const Export = await prisma.export.create({
     *   data: {
     *     // ... data to create a Export
     *   }
     * })
     * 
     */
    create<T extends ExportCreateArgs>(args: SelectSubset<T, ExportCreateArgs<ExtArgs>>): Prisma__ExportClient<$Result.GetResult<Prisma.$ExportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Exports.
     * @param {ExportCreateManyArgs} args - Arguments to create many Exports.
     * @example
     * // Create many Exports
     * const export = await prisma.export.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExportCreateManyArgs>(args?: SelectSubset<T, ExportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Exports and returns the data saved in the database.
     * @param {ExportCreateManyAndReturnArgs} args - Arguments to create many Exports.
     * @example
     * // Create many Exports
     * const export = await prisma.export.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Exports and only return the `id`
     * const exportWithIdOnly = await prisma.export.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExportCreateManyAndReturnArgs>(args?: SelectSubset<T, ExportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Export.
     * @param {ExportDeleteArgs} args - Arguments to delete one Export.
     * @example
     * // Delete one Export
     * const Export = await prisma.export.delete({
     *   where: {
     *     // ... filter to delete one Export
     *   }
     * })
     * 
     */
    delete<T extends ExportDeleteArgs>(args: SelectSubset<T, ExportDeleteArgs<ExtArgs>>): Prisma__ExportClient<$Result.GetResult<Prisma.$ExportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Export.
     * @param {ExportUpdateArgs} args - Arguments to update one Export.
     * @example
     * // Update one Export
     * const export = await prisma.export.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExportUpdateArgs>(args: SelectSubset<T, ExportUpdateArgs<ExtArgs>>): Prisma__ExportClient<$Result.GetResult<Prisma.$ExportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Exports.
     * @param {ExportDeleteManyArgs} args - Arguments to filter Exports to delete.
     * @example
     * // Delete a few Exports
     * const { count } = await prisma.export.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExportDeleteManyArgs>(args?: SelectSubset<T, ExportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Exports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Exports
     * const export = await prisma.export.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExportUpdateManyArgs>(args: SelectSubset<T, ExportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Exports and returns the data updated in the database.
     * @param {ExportUpdateManyAndReturnArgs} args - Arguments to update many Exports.
     * @example
     * // Update many Exports
     * const export = await prisma.export.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Exports and only return the `id`
     * const exportWithIdOnly = await prisma.export.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ExportUpdateManyAndReturnArgs>(args: SelectSubset<T, ExportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Export.
     * @param {ExportUpsertArgs} args - Arguments to update or create a Export.
     * @example
     * // Update or create a Export
     * const export = await prisma.export.upsert({
     *   create: {
     *     // ... data to create a Export
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Export we want to update
     *   }
     * })
     */
    upsert<T extends ExportUpsertArgs>(args: SelectSubset<T, ExportUpsertArgs<ExtArgs>>): Prisma__ExportClient<$Result.GetResult<Prisma.$ExportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Exports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExportCountArgs} args - Arguments to filter Exports to count.
     * @example
     * // Count the number of Exports
     * const count = await prisma.export.count({
     *   where: {
     *     // ... the filter for the Exports we want to count
     *   }
     * })
    **/
    count<T extends ExportCountArgs>(
      args?: Subset<T, ExportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Export.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExportAggregateArgs>(args: Subset<T, ExportAggregateArgs>): Prisma.PrismaPromise<GetExportAggregateType<T>>

    /**
     * Group by Export.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExportGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExportGroupByArgs['orderBy'] }
        : { orderBy?: ExportGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Export model
   */
  readonly fields: ExportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Export.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    batch<T extends BatchDefaultArgs<ExtArgs> = {}>(args?: Subset<T, BatchDefaultArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Export model
   */
  interface ExportFieldRefs {
    readonly id: FieldRef<"Export", 'String'>
    readonly batch_id: FieldRef<"Export", 'String'>
    readonly user_id: FieldRef<"Export", 'String'>
    readonly file_name: FieldRef<"Export", 'String'>
    readonly record_count: FieldRef<"Export", 'Int'>
    readonly columns: FieldRef<"Export", 'Json'>
    readonly rows: FieldRef<"Export", 'Json'>
    readonly date_format: FieldRef<"Export", 'DateFormat'>
    readonly created_at: FieldRef<"Export", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Export findUnique
   */
  export type ExportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export
     */
    select?: ExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export
     */
    omit?: ExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExportInclude<ExtArgs> | null
    /**
     * Filter, which Export to fetch.
     */
    where: ExportWhereUniqueInput
  }

  /**
   * Export findUniqueOrThrow
   */
  export type ExportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export
     */
    select?: ExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export
     */
    omit?: ExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExportInclude<ExtArgs> | null
    /**
     * Filter, which Export to fetch.
     */
    where: ExportWhereUniqueInput
  }

  /**
   * Export findFirst
   */
  export type ExportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export
     */
    select?: ExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export
     */
    omit?: ExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExportInclude<ExtArgs> | null
    /**
     * Filter, which Export to fetch.
     */
    where?: ExportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Exports to fetch.
     */
    orderBy?: ExportOrderByWithRelationInput | ExportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Exports.
     */
    cursor?: ExportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Exports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Exports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Exports.
     */
    distinct?: ExportScalarFieldEnum | ExportScalarFieldEnum[]
  }

  /**
   * Export findFirstOrThrow
   */
  export type ExportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export
     */
    select?: ExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export
     */
    omit?: ExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExportInclude<ExtArgs> | null
    /**
     * Filter, which Export to fetch.
     */
    where?: ExportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Exports to fetch.
     */
    orderBy?: ExportOrderByWithRelationInput | ExportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Exports.
     */
    cursor?: ExportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Exports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Exports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Exports.
     */
    distinct?: ExportScalarFieldEnum | ExportScalarFieldEnum[]
  }

  /**
   * Export findMany
   */
  export type ExportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export
     */
    select?: ExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export
     */
    omit?: ExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExportInclude<ExtArgs> | null
    /**
     * Filter, which Exports to fetch.
     */
    where?: ExportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Exports to fetch.
     */
    orderBy?: ExportOrderByWithRelationInput | ExportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Exports.
     */
    cursor?: ExportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Exports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Exports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Exports.
     */
    distinct?: ExportScalarFieldEnum | ExportScalarFieldEnum[]
  }

  /**
   * Export create
   */
  export type ExportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export
     */
    select?: ExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export
     */
    omit?: ExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExportInclude<ExtArgs> | null
    /**
     * The data needed to create a Export.
     */
    data: XOR<ExportCreateInput, ExportUncheckedCreateInput>
  }

  /**
   * Export createMany
   */
  export type ExportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Exports.
     */
    data: ExportCreateManyInput | ExportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Export createManyAndReturn
   */
  export type ExportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export
     */
    select?: ExportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Export
     */
    omit?: ExportOmit<ExtArgs> | null
    /**
     * The data used to create many Exports.
     */
    data: ExportCreateManyInput | ExportCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExportIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Export update
   */
  export type ExportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export
     */
    select?: ExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export
     */
    omit?: ExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExportInclude<ExtArgs> | null
    /**
     * The data needed to update a Export.
     */
    data: XOR<ExportUpdateInput, ExportUncheckedUpdateInput>
    /**
     * Choose, which Export to update.
     */
    where: ExportWhereUniqueInput
  }

  /**
   * Export updateMany
   */
  export type ExportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Exports.
     */
    data: XOR<ExportUpdateManyMutationInput, ExportUncheckedUpdateManyInput>
    /**
     * Filter which Exports to update
     */
    where?: ExportWhereInput
    /**
     * Limit how many Exports to update.
     */
    limit?: number
  }

  /**
   * Export updateManyAndReturn
   */
  export type ExportUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export
     */
    select?: ExportSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Export
     */
    omit?: ExportOmit<ExtArgs> | null
    /**
     * The data used to update Exports.
     */
    data: XOR<ExportUpdateManyMutationInput, ExportUncheckedUpdateManyInput>
    /**
     * Filter which Exports to update
     */
    where?: ExportWhereInput
    /**
     * Limit how many Exports to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExportIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Export upsert
   */
  export type ExportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export
     */
    select?: ExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export
     */
    omit?: ExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExportInclude<ExtArgs> | null
    /**
     * The filter to search for the Export to update in case it exists.
     */
    where: ExportWhereUniqueInput
    /**
     * In case the Export found by the `where` argument doesn't exist, create a new Export with this data.
     */
    create: XOR<ExportCreateInput, ExportUncheckedCreateInput>
    /**
     * In case the Export was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExportUpdateInput, ExportUncheckedUpdateInput>
  }

  /**
   * Export delete
   */
  export type ExportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export
     */
    select?: ExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export
     */
    omit?: ExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExportInclude<ExtArgs> | null
    /**
     * Filter which Export to delete.
     */
    where: ExportWhereUniqueInput
  }

  /**
   * Export deleteMany
   */
  export type ExportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Exports to delete
     */
    where?: ExportWhereInput
    /**
     * Limit how many Exports to delete.
     */
    limit?: number
  }

  /**
   * Export without action
   */
  export type ExportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export
     */
    select?: ExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export
     */
    omit?: ExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExportInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    password: 'password',
    role: 'role',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const SessionScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    expires_at: 'expires_at',
    revoked_at: 'revoked_at',
    created_at: 'created_at'
  };

  export type SessionScalarFieldEnum = (typeof SessionScalarFieldEnum)[keyof typeof SessionScalarFieldEnum]


  export const PasswordResetTokenScalarFieldEnum: {
    id: 'id',
    token_hash: 'token_hash',
    user_uuid: 'user_uuid',
    expires_at: 'expires_at',
    used_at: 'used_at',
    created_at: 'created_at'
  };

  export type PasswordResetTokenScalarFieldEnum = (typeof PasswordResetTokenScalarFieldEnum)[keyof typeof PasswordResetTokenScalarFieldEnum]


  export const TemplateScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    name: 'name',
    description: 'description',
    date_format: 'date_format',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type TemplateScalarFieldEnum = (typeof TemplateScalarFieldEnum)[keyof typeof TemplateScalarFieldEnum]


  export const TemplateColumnScalarFieldEnum: {
    id: 'id',
    template_id: 'template_id',
    position: 'position',
    name: 'name',
    type: 'type',
    semantic: 'semantic',
    required: 'required',
    description: 'description'
  };

  export type TemplateColumnScalarFieldEnum = (typeof TemplateColumnScalarFieldEnum)[keyof typeof TemplateColumnScalarFieldEnum]


  export const BatchScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    template_id: 'template_id',
    template_name: 'template_name',
    columns: 'columns',
    date_format: 'date_format',
    name: 'name',
    processing_completed_at: 'processing_completed_at',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type BatchScalarFieldEnum = (typeof BatchScalarFieldEnum)[keyof typeof BatchScalarFieldEnum]


  export const DocumentScalarFieldEnum: {
    id: 'id',
    batch_id: 'batch_id',
    user_id: 'user_id',
    file_name: 'file_name',
    mime_type: 'mime_type',
    file_type: 'file_type',
    size_bytes: 'size_bytes',
    page_count: 'page_count',
    content_hash: 'content_hash',
    status: 'status',
    attempts: 'attempts',
    last_error: 'last_error',
    needs_file: 'needs_file',
    next_attempt_at: 'next_attempt_at',
    processing_started_at: 'processing_started_at',
    text_extracted_at: 'text_extracted_at',
    processed_at: 'processed_at',
    approved_at: 'approved_at',
    issues: 'issues',
    error_count: 'error_count',
    warning_count: 'warning_count',
    missing_count: 'missing_count',
    low_confidence_count: 'low_confidence_count',
    is_duplicate: 'is_duplicate',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type DocumentScalarFieldEnum = (typeof DocumentScalarFieldEnum)[keyof typeof DocumentScalarFieldEnum]


  export const DocumentPageScalarFieldEnum: {
    id: 'id',
    document_id: 'document_id',
    page_number: 'page_number',
    text: 'text',
    source: 'source'
  };

  export type DocumentPageScalarFieldEnum = (typeof DocumentPageScalarFieldEnum)[keyof typeof DocumentPageScalarFieldEnum]


  export const ExtractedFieldScalarFieldEnum: {
    id: 'id',
    document_id: 'document_id',
    column_key: 'column_key',
    ai_value: 'ai_value',
    value: 'value',
    confidence: 'confidence',
    page_number: 'page_number',
    source_label: 'source_label',
    mapping_uncertain: 'mapping_uncertain',
    is_edited: 'is_edited',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type ExtractedFieldScalarFieldEnum = (typeof ExtractedFieldScalarFieldEnum)[keyof typeof ExtractedFieldScalarFieldEnum]


  export const ExtractionRunScalarFieldEnum: {
    id: 'id',
    document_id: 'document_id',
    model: 'model',
    template_name: 'template_name',
    columns: 'columns',
    result: 'result',
    input_tokens: 'input_tokens',
    output_tokens: 'output_tokens',
    created_at: 'created_at'
  };

  export type ExtractionRunScalarFieldEnum = (typeof ExtractionRunScalarFieldEnum)[keyof typeof ExtractionRunScalarFieldEnum]


  export const FieldChangeScalarFieldEnum: {
    id: 'id',
    document_id: 'document_id',
    batch_id: 'batch_id',
    user_id: 'user_id',
    column_key: 'column_key',
    column_name: 'column_name',
    old_value: 'old_value',
    new_value: 'new_value',
    source: 'source',
    created_at: 'created_at'
  };

  export type FieldChangeScalarFieldEnum = (typeof FieldChangeScalarFieldEnum)[keyof typeof FieldChangeScalarFieldEnum]


  export const ExportScalarFieldEnum: {
    id: 'id',
    batch_id: 'batch_id',
    user_id: 'user_id',
    file_name: 'file_name',
    record_count: 'record_count',
    columns: 'columns',
    rows: 'rows',
    date_format: 'date_format',
    created_at: 'created_at'
  };

  export type ExportScalarFieldEnum = (typeof ExportScalarFieldEnum)[keyof typeof ExportScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'AuthRole'
   */
  export type EnumAuthRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AuthRole'>
    


  /**
   * Reference to a field of type 'AuthRole[]'
   */
  export type ListEnumAuthRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AuthRole[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'DateFormat'
   */
  export type EnumDateFormatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateFormat'>
    


  /**
   * Reference to a field of type 'DateFormat[]'
   */
  export type ListEnumDateFormatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateFormat[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'ColumnType'
   */
  export type EnumColumnTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ColumnType'>
    


  /**
   * Reference to a field of type 'ColumnType[]'
   */
  export type ListEnumColumnTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ColumnType[]'>
    


  /**
   * Reference to a field of type 'ColumnSemantic'
   */
  export type EnumColumnSemanticFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ColumnSemantic'>
    


  /**
   * Reference to a field of type 'ColumnSemantic[]'
   */
  export type ListEnumColumnSemanticFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ColumnSemantic[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'DocumentStatus'
   */
  export type EnumDocumentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DocumentStatus'>
    


  /**
   * Reference to a field of type 'DocumentStatus[]'
   */
  export type ListEnumDocumentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DocumentStatus[]'>
    


  /**
   * Reference to a field of type 'PageTextSource'
   */
  export type EnumPageTextSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PageTextSource'>
    


  /**
   * Reference to a field of type 'PageTextSource[]'
   */
  export type ListEnumPageTextSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PageTextSource[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'FieldChangeSource'
   */
  export type EnumFieldChangeSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FieldChangeSource'>
    


  /**
   * Reference to a field of type 'FieldChangeSource[]'
   */
  export type ListEnumFieldChangeSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FieldChangeSource[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    role?: EnumAuthRoleFilter<"User"> | $Enums.AuthRole
    created_at?: DateTimeFilter<"User"> | Date | string
    updated_at?: DateTimeFilter<"User"> | Date | string
    sessions?: SessionListRelationFilter
    password_reset_tokens?: PasswordResetTokenListRelationFilter
    templates?: TemplateListRelationFilter
    batches?: BatchListRelationFilter
    documents?: DocumentListRelationFilter
    exports?: ExportListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    sessions?: SessionOrderByRelationAggregateInput
    password_reset_tokens?: PasswordResetTokenOrderByRelationAggregateInput
    templates?: TemplateOrderByRelationAggregateInput
    batches?: BatchOrderByRelationAggregateInput
    documents?: DocumentOrderByRelationAggregateInput
    exports?: ExportOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
    role?: EnumAuthRoleFilter<"User"> | $Enums.AuthRole
    created_at?: DateTimeFilter<"User"> | Date | string
    updated_at?: DateTimeFilter<"User"> | Date | string
    sessions?: SessionListRelationFilter
    password_reset_tokens?: PasswordResetTokenListRelationFilter
    templates?: TemplateListRelationFilter
    batches?: BatchListRelationFilter
    documents?: DocumentListRelationFilter
    exports?: ExportListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    role?: EnumAuthRoleWithAggregatesFilter<"User"> | $Enums.AuthRole
    created_at?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type SessionWhereInput = {
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    id?: StringFilter<"Session"> | string
    user_id?: StringFilter<"Session"> | string
    expires_at?: DateTimeFilter<"Session"> | Date | string
    revoked_at?: DateTimeNullableFilter<"Session"> | Date | string | null
    created_at?: DateTimeFilter<"Session"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type SessionOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    expires_at?: SortOrder
    revoked_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type SessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    user_id?: StringFilter<"Session"> | string
    expires_at?: DateTimeFilter<"Session"> | Date | string
    revoked_at?: DateTimeNullableFilter<"Session"> | Date | string | null
    created_at?: DateTimeFilter<"Session"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type SessionOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    expires_at?: SortOrder
    revoked_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    _count?: SessionCountOrderByAggregateInput
    _max?: SessionMaxOrderByAggregateInput
    _min?: SessionMinOrderByAggregateInput
  }

  export type SessionScalarWhereWithAggregatesInput = {
    AND?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    OR?: SessionScalarWhereWithAggregatesInput[]
    NOT?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Session"> | string
    user_id?: StringWithAggregatesFilter<"Session"> | string
    expires_at?: DateTimeWithAggregatesFilter<"Session"> | Date | string
    revoked_at?: DateTimeNullableWithAggregatesFilter<"Session"> | Date | string | null
    created_at?: DateTimeWithAggregatesFilter<"Session"> | Date | string
  }

  export type PasswordResetTokenWhereInput = {
    AND?: PasswordResetTokenWhereInput | PasswordResetTokenWhereInput[]
    OR?: PasswordResetTokenWhereInput[]
    NOT?: PasswordResetTokenWhereInput | PasswordResetTokenWhereInput[]
    id?: StringFilter<"PasswordResetToken"> | string
    token_hash?: StringFilter<"PasswordResetToken"> | string
    user_uuid?: StringFilter<"PasswordResetToken"> | string
    expires_at?: DateTimeFilter<"PasswordResetToken"> | Date | string
    used_at?: DateTimeNullableFilter<"PasswordResetToken"> | Date | string | null
    created_at?: DateTimeFilter<"PasswordResetToken"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type PasswordResetTokenOrderByWithRelationInput = {
    id?: SortOrder
    token_hash?: SortOrder
    user_uuid?: SortOrder
    expires_at?: SortOrder
    used_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type PasswordResetTokenWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    token_hash?: string
    AND?: PasswordResetTokenWhereInput | PasswordResetTokenWhereInput[]
    OR?: PasswordResetTokenWhereInput[]
    NOT?: PasswordResetTokenWhereInput | PasswordResetTokenWhereInput[]
    user_uuid?: StringFilter<"PasswordResetToken"> | string
    expires_at?: DateTimeFilter<"PasswordResetToken"> | Date | string
    used_at?: DateTimeNullableFilter<"PasswordResetToken"> | Date | string | null
    created_at?: DateTimeFilter<"PasswordResetToken"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "token_hash">

  export type PasswordResetTokenOrderByWithAggregationInput = {
    id?: SortOrder
    token_hash?: SortOrder
    user_uuid?: SortOrder
    expires_at?: SortOrder
    used_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    _count?: PasswordResetTokenCountOrderByAggregateInput
    _max?: PasswordResetTokenMaxOrderByAggregateInput
    _min?: PasswordResetTokenMinOrderByAggregateInput
  }

  export type PasswordResetTokenScalarWhereWithAggregatesInput = {
    AND?: PasswordResetTokenScalarWhereWithAggregatesInput | PasswordResetTokenScalarWhereWithAggregatesInput[]
    OR?: PasswordResetTokenScalarWhereWithAggregatesInput[]
    NOT?: PasswordResetTokenScalarWhereWithAggregatesInput | PasswordResetTokenScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PasswordResetToken"> | string
    token_hash?: StringWithAggregatesFilter<"PasswordResetToken"> | string
    user_uuid?: StringWithAggregatesFilter<"PasswordResetToken"> | string
    expires_at?: DateTimeWithAggregatesFilter<"PasswordResetToken"> | Date | string
    used_at?: DateTimeNullableWithAggregatesFilter<"PasswordResetToken"> | Date | string | null
    created_at?: DateTimeWithAggregatesFilter<"PasswordResetToken"> | Date | string
  }

  export type TemplateWhereInput = {
    AND?: TemplateWhereInput | TemplateWhereInput[]
    OR?: TemplateWhereInput[]
    NOT?: TemplateWhereInput | TemplateWhereInput[]
    id?: StringFilter<"Template"> | string
    user_id?: StringFilter<"Template"> | string
    name?: StringFilter<"Template"> | string
    description?: StringNullableFilter<"Template"> | string | null
    date_format?: EnumDateFormatFilter<"Template"> | $Enums.DateFormat
    created_at?: DateTimeFilter<"Template"> | Date | string
    updated_at?: DateTimeFilter<"Template"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    columns?: TemplateColumnListRelationFilter
    batches?: BatchListRelationFilter
  }

  export type TemplateOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    date_format?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    user?: UserOrderByWithRelationInput
    columns?: TemplateColumnOrderByRelationAggregateInput
    batches?: BatchOrderByRelationAggregateInput
  }

  export type TemplateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: TemplateWhereInput | TemplateWhereInput[]
    OR?: TemplateWhereInput[]
    NOT?: TemplateWhereInput | TemplateWhereInput[]
    user_id?: StringFilter<"Template"> | string
    name?: StringFilter<"Template"> | string
    description?: StringNullableFilter<"Template"> | string | null
    date_format?: EnumDateFormatFilter<"Template"> | $Enums.DateFormat
    created_at?: DateTimeFilter<"Template"> | Date | string
    updated_at?: DateTimeFilter<"Template"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    columns?: TemplateColumnListRelationFilter
    batches?: BatchListRelationFilter
  }, "id">

  export type TemplateOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    date_format?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: TemplateCountOrderByAggregateInput
    _max?: TemplateMaxOrderByAggregateInput
    _min?: TemplateMinOrderByAggregateInput
  }

  export type TemplateScalarWhereWithAggregatesInput = {
    AND?: TemplateScalarWhereWithAggregatesInput | TemplateScalarWhereWithAggregatesInput[]
    OR?: TemplateScalarWhereWithAggregatesInput[]
    NOT?: TemplateScalarWhereWithAggregatesInput | TemplateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Template"> | string
    user_id?: StringWithAggregatesFilter<"Template"> | string
    name?: StringWithAggregatesFilter<"Template"> | string
    description?: StringNullableWithAggregatesFilter<"Template"> | string | null
    date_format?: EnumDateFormatWithAggregatesFilter<"Template"> | $Enums.DateFormat
    created_at?: DateTimeWithAggregatesFilter<"Template"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Template"> | Date | string
  }

  export type TemplateColumnWhereInput = {
    AND?: TemplateColumnWhereInput | TemplateColumnWhereInput[]
    OR?: TemplateColumnWhereInput[]
    NOT?: TemplateColumnWhereInput | TemplateColumnWhereInput[]
    id?: StringFilter<"TemplateColumn"> | string
    template_id?: StringFilter<"TemplateColumn"> | string
    position?: IntFilter<"TemplateColumn"> | number
    name?: StringFilter<"TemplateColumn"> | string
    type?: EnumColumnTypeFilter<"TemplateColumn"> | $Enums.ColumnType
    semantic?: EnumColumnSemanticFilter<"TemplateColumn"> | $Enums.ColumnSemantic
    required?: BoolFilter<"TemplateColumn"> | boolean
    description?: StringNullableFilter<"TemplateColumn"> | string | null
    template?: XOR<TemplateScalarRelationFilter, TemplateWhereInput>
  }

  export type TemplateColumnOrderByWithRelationInput = {
    id?: SortOrder
    template_id?: SortOrder
    position?: SortOrder
    name?: SortOrder
    type?: SortOrder
    semantic?: SortOrder
    required?: SortOrder
    description?: SortOrderInput | SortOrder
    template?: TemplateOrderByWithRelationInput
  }

  export type TemplateColumnWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: TemplateColumnWhereInput | TemplateColumnWhereInput[]
    OR?: TemplateColumnWhereInput[]
    NOT?: TemplateColumnWhereInput | TemplateColumnWhereInput[]
    template_id?: StringFilter<"TemplateColumn"> | string
    position?: IntFilter<"TemplateColumn"> | number
    name?: StringFilter<"TemplateColumn"> | string
    type?: EnumColumnTypeFilter<"TemplateColumn"> | $Enums.ColumnType
    semantic?: EnumColumnSemanticFilter<"TemplateColumn"> | $Enums.ColumnSemantic
    required?: BoolFilter<"TemplateColumn"> | boolean
    description?: StringNullableFilter<"TemplateColumn"> | string | null
    template?: XOR<TemplateScalarRelationFilter, TemplateWhereInput>
  }, "id">

  export type TemplateColumnOrderByWithAggregationInput = {
    id?: SortOrder
    template_id?: SortOrder
    position?: SortOrder
    name?: SortOrder
    type?: SortOrder
    semantic?: SortOrder
    required?: SortOrder
    description?: SortOrderInput | SortOrder
    _count?: TemplateColumnCountOrderByAggregateInput
    _avg?: TemplateColumnAvgOrderByAggregateInput
    _max?: TemplateColumnMaxOrderByAggregateInput
    _min?: TemplateColumnMinOrderByAggregateInput
    _sum?: TemplateColumnSumOrderByAggregateInput
  }

  export type TemplateColumnScalarWhereWithAggregatesInput = {
    AND?: TemplateColumnScalarWhereWithAggregatesInput | TemplateColumnScalarWhereWithAggregatesInput[]
    OR?: TemplateColumnScalarWhereWithAggregatesInput[]
    NOT?: TemplateColumnScalarWhereWithAggregatesInput | TemplateColumnScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"TemplateColumn"> | string
    template_id?: StringWithAggregatesFilter<"TemplateColumn"> | string
    position?: IntWithAggregatesFilter<"TemplateColumn"> | number
    name?: StringWithAggregatesFilter<"TemplateColumn"> | string
    type?: EnumColumnTypeWithAggregatesFilter<"TemplateColumn"> | $Enums.ColumnType
    semantic?: EnumColumnSemanticWithAggregatesFilter<"TemplateColumn"> | $Enums.ColumnSemantic
    required?: BoolWithAggregatesFilter<"TemplateColumn"> | boolean
    description?: StringNullableWithAggregatesFilter<"TemplateColumn"> | string | null
  }

  export type BatchWhereInput = {
    AND?: BatchWhereInput | BatchWhereInput[]
    OR?: BatchWhereInput[]
    NOT?: BatchWhereInput | BatchWhereInput[]
    id?: StringFilter<"Batch"> | string
    user_id?: StringFilter<"Batch"> | string
    template_id?: StringNullableFilter<"Batch"> | string | null
    template_name?: StringFilter<"Batch"> | string
    columns?: JsonFilter<"Batch">
    date_format?: EnumDateFormatFilter<"Batch"> | $Enums.DateFormat
    name?: StringFilter<"Batch"> | string
    processing_completed_at?: DateTimeNullableFilter<"Batch"> | Date | string | null
    created_at?: DateTimeFilter<"Batch"> | Date | string
    updated_at?: DateTimeFilter<"Batch"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    template?: XOR<TemplateNullableScalarRelationFilter, TemplateWhereInput> | null
    documents?: DocumentListRelationFilter
    exports?: ExportListRelationFilter
  }

  export type BatchOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    template_id?: SortOrderInput | SortOrder
    template_name?: SortOrder
    columns?: SortOrder
    date_format?: SortOrder
    name?: SortOrder
    processing_completed_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    user?: UserOrderByWithRelationInput
    template?: TemplateOrderByWithRelationInput
    documents?: DocumentOrderByRelationAggregateInput
    exports?: ExportOrderByRelationAggregateInput
  }

  export type BatchWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: BatchWhereInput | BatchWhereInput[]
    OR?: BatchWhereInput[]
    NOT?: BatchWhereInput | BatchWhereInput[]
    user_id?: StringFilter<"Batch"> | string
    template_id?: StringNullableFilter<"Batch"> | string | null
    template_name?: StringFilter<"Batch"> | string
    columns?: JsonFilter<"Batch">
    date_format?: EnumDateFormatFilter<"Batch"> | $Enums.DateFormat
    name?: StringFilter<"Batch"> | string
    processing_completed_at?: DateTimeNullableFilter<"Batch"> | Date | string | null
    created_at?: DateTimeFilter<"Batch"> | Date | string
    updated_at?: DateTimeFilter<"Batch"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    template?: XOR<TemplateNullableScalarRelationFilter, TemplateWhereInput> | null
    documents?: DocumentListRelationFilter
    exports?: ExportListRelationFilter
  }, "id">

  export type BatchOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    template_id?: SortOrderInput | SortOrder
    template_name?: SortOrder
    columns?: SortOrder
    date_format?: SortOrder
    name?: SortOrder
    processing_completed_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: BatchCountOrderByAggregateInput
    _max?: BatchMaxOrderByAggregateInput
    _min?: BatchMinOrderByAggregateInput
  }

  export type BatchScalarWhereWithAggregatesInput = {
    AND?: BatchScalarWhereWithAggregatesInput | BatchScalarWhereWithAggregatesInput[]
    OR?: BatchScalarWhereWithAggregatesInput[]
    NOT?: BatchScalarWhereWithAggregatesInput | BatchScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Batch"> | string
    user_id?: StringWithAggregatesFilter<"Batch"> | string
    template_id?: StringNullableWithAggregatesFilter<"Batch"> | string | null
    template_name?: StringWithAggregatesFilter<"Batch"> | string
    columns?: JsonWithAggregatesFilter<"Batch">
    date_format?: EnumDateFormatWithAggregatesFilter<"Batch"> | $Enums.DateFormat
    name?: StringWithAggregatesFilter<"Batch"> | string
    processing_completed_at?: DateTimeNullableWithAggregatesFilter<"Batch"> | Date | string | null
    created_at?: DateTimeWithAggregatesFilter<"Batch"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Batch"> | Date | string
  }

  export type DocumentWhereInput = {
    AND?: DocumentWhereInput | DocumentWhereInput[]
    OR?: DocumentWhereInput[]
    NOT?: DocumentWhereInput | DocumentWhereInput[]
    id?: StringFilter<"Document"> | string
    batch_id?: StringFilter<"Document"> | string
    user_id?: StringFilter<"Document"> | string
    file_name?: StringFilter<"Document"> | string
    mime_type?: StringFilter<"Document"> | string
    file_type?: StringFilter<"Document"> | string
    size_bytes?: IntFilter<"Document"> | number
    page_count?: IntNullableFilter<"Document"> | number | null
    content_hash?: StringFilter<"Document"> | string
    status?: EnumDocumentStatusFilter<"Document"> | $Enums.DocumentStatus
    attempts?: IntFilter<"Document"> | number
    last_error?: StringNullableFilter<"Document"> | string | null
    needs_file?: BoolFilter<"Document"> | boolean
    next_attempt_at?: DateTimeNullableFilter<"Document"> | Date | string | null
    processing_started_at?: DateTimeNullableFilter<"Document"> | Date | string | null
    text_extracted_at?: DateTimeNullableFilter<"Document"> | Date | string | null
    processed_at?: DateTimeNullableFilter<"Document"> | Date | string | null
    approved_at?: DateTimeNullableFilter<"Document"> | Date | string | null
    issues?: JsonFilter<"Document">
    error_count?: IntFilter<"Document"> | number
    warning_count?: IntFilter<"Document"> | number
    missing_count?: IntFilter<"Document"> | number
    low_confidence_count?: IntFilter<"Document"> | number
    is_duplicate?: BoolFilter<"Document"> | boolean
    created_at?: DateTimeFilter<"Document"> | Date | string
    updated_at?: DateTimeFilter<"Document"> | Date | string
    batch?: XOR<BatchScalarRelationFilter, BatchWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    pages?: DocumentPageListRelationFilter
    fields?: ExtractedFieldListRelationFilter
    extraction_runs?: ExtractionRunListRelationFilter
    changes?: FieldChangeListRelationFilter
  }

  export type DocumentOrderByWithRelationInput = {
    id?: SortOrder
    batch_id?: SortOrder
    user_id?: SortOrder
    file_name?: SortOrder
    mime_type?: SortOrder
    file_type?: SortOrder
    size_bytes?: SortOrder
    page_count?: SortOrderInput | SortOrder
    content_hash?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    last_error?: SortOrderInput | SortOrder
    needs_file?: SortOrder
    next_attempt_at?: SortOrderInput | SortOrder
    processing_started_at?: SortOrderInput | SortOrder
    text_extracted_at?: SortOrderInput | SortOrder
    processed_at?: SortOrderInput | SortOrder
    approved_at?: SortOrderInput | SortOrder
    issues?: SortOrder
    error_count?: SortOrder
    warning_count?: SortOrder
    missing_count?: SortOrder
    low_confidence_count?: SortOrder
    is_duplicate?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    batch?: BatchOrderByWithRelationInput
    user?: UserOrderByWithRelationInput
    pages?: DocumentPageOrderByRelationAggregateInput
    fields?: ExtractedFieldOrderByRelationAggregateInput
    extraction_runs?: ExtractionRunOrderByRelationAggregateInput
    changes?: FieldChangeOrderByRelationAggregateInput
  }

  export type DocumentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DocumentWhereInput | DocumentWhereInput[]
    OR?: DocumentWhereInput[]
    NOT?: DocumentWhereInput | DocumentWhereInput[]
    batch_id?: StringFilter<"Document"> | string
    user_id?: StringFilter<"Document"> | string
    file_name?: StringFilter<"Document"> | string
    mime_type?: StringFilter<"Document"> | string
    file_type?: StringFilter<"Document"> | string
    size_bytes?: IntFilter<"Document"> | number
    page_count?: IntNullableFilter<"Document"> | number | null
    content_hash?: StringFilter<"Document"> | string
    status?: EnumDocumentStatusFilter<"Document"> | $Enums.DocumentStatus
    attempts?: IntFilter<"Document"> | number
    last_error?: StringNullableFilter<"Document"> | string | null
    needs_file?: BoolFilter<"Document"> | boolean
    next_attempt_at?: DateTimeNullableFilter<"Document"> | Date | string | null
    processing_started_at?: DateTimeNullableFilter<"Document"> | Date | string | null
    text_extracted_at?: DateTimeNullableFilter<"Document"> | Date | string | null
    processed_at?: DateTimeNullableFilter<"Document"> | Date | string | null
    approved_at?: DateTimeNullableFilter<"Document"> | Date | string | null
    issues?: JsonFilter<"Document">
    error_count?: IntFilter<"Document"> | number
    warning_count?: IntFilter<"Document"> | number
    missing_count?: IntFilter<"Document"> | number
    low_confidence_count?: IntFilter<"Document"> | number
    is_duplicate?: BoolFilter<"Document"> | boolean
    created_at?: DateTimeFilter<"Document"> | Date | string
    updated_at?: DateTimeFilter<"Document"> | Date | string
    batch?: XOR<BatchScalarRelationFilter, BatchWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    pages?: DocumentPageListRelationFilter
    fields?: ExtractedFieldListRelationFilter
    extraction_runs?: ExtractionRunListRelationFilter
    changes?: FieldChangeListRelationFilter
  }, "id">

  export type DocumentOrderByWithAggregationInput = {
    id?: SortOrder
    batch_id?: SortOrder
    user_id?: SortOrder
    file_name?: SortOrder
    mime_type?: SortOrder
    file_type?: SortOrder
    size_bytes?: SortOrder
    page_count?: SortOrderInput | SortOrder
    content_hash?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    last_error?: SortOrderInput | SortOrder
    needs_file?: SortOrder
    next_attempt_at?: SortOrderInput | SortOrder
    processing_started_at?: SortOrderInput | SortOrder
    text_extracted_at?: SortOrderInput | SortOrder
    processed_at?: SortOrderInput | SortOrder
    approved_at?: SortOrderInput | SortOrder
    issues?: SortOrder
    error_count?: SortOrder
    warning_count?: SortOrder
    missing_count?: SortOrder
    low_confidence_count?: SortOrder
    is_duplicate?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: DocumentCountOrderByAggregateInput
    _avg?: DocumentAvgOrderByAggregateInput
    _max?: DocumentMaxOrderByAggregateInput
    _min?: DocumentMinOrderByAggregateInput
    _sum?: DocumentSumOrderByAggregateInput
  }

  export type DocumentScalarWhereWithAggregatesInput = {
    AND?: DocumentScalarWhereWithAggregatesInput | DocumentScalarWhereWithAggregatesInput[]
    OR?: DocumentScalarWhereWithAggregatesInput[]
    NOT?: DocumentScalarWhereWithAggregatesInput | DocumentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Document"> | string
    batch_id?: StringWithAggregatesFilter<"Document"> | string
    user_id?: StringWithAggregatesFilter<"Document"> | string
    file_name?: StringWithAggregatesFilter<"Document"> | string
    mime_type?: StringWithAggregatesFilter<"Document"> | string
    file_type?: StringWithAggregatesFilter<"Document"> | string
    size_bytes?: IntWithAggregatesFilter<"Document"> | number
    page_count?: IntNullableWithAggregatesFilter<"Document"> | number | null
    content_hash?: StringWithAggregatesFilter<"Document"> | string
    status?: EnumDocumentStatusWithAggregatesFilter<"Document"> | $Enums.DocumentStatus
    attempts?: IntWithAggregatesFilter<"Document"> | number
    last_error?: StringNullableWithAggregatesFilter<"Document"> | string | null
    needs_file?: BoolWithAggregatesFilter<"Document"> | boolean
    next_attempt_at?: DateTimeNullableWithAggregatesFilter<"Document"> | Date | string | null
    processing_started_at?: DateTimeNullableWithAggregatesFilter<"Document"> | Date | string | null
    text_extracted_at?: DateTimeNullableWithAggregatesFilter<"Document"> | Date | string | null
    processed_at?: DateTimeNullableWithAggregatesFilter<"Document"> | Date | string | null
    approved_at?: DateTimeNullableWithAggregatesFilter<"Document"> | Date | string | null
    issues?: JsonWithAggregatesFilter<"Document">
    error_count?: IntWithAggregatesFilter<"Document"> | number
    warning_count?: IntWithAggregatesFilter<"Document"> | number
    missing_count?: IntWithAggregatesFilter<"Document"> | number
    low_confidence_count?: IntWithAggregatesFilter<"Document"> | number
    is_duplicate?: BoolWithAggregatesFilter<"Document"> | boolean
    created_at?: DateTimeWithAggregatesFilter<"Document"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Document"> | Date | string
  }

  export type DocumentPageWhereInput = {
    AND?: DocumentPageWhereInput | DocumentPageWhereInput[]
    OR?: DocumentPageWhereInput[]
    NOT?: DocumentPageWhereInput | DocumentPageWhereInput[]
    id?: StringFilter<"DocumentPage"> | string
    document_id?: StringFilter<"DocumentPage"> | string
    page_number?: IntFilter<"DocumentPage"> | number
    text?: StringFilter<"DocumentPage"> | string
    source?: EnumPageTextSourceFilter<"DocumentPage"> | $Enums.PageTextSource
    document?: XOR<DocumentScalarRelationFilter, DocumentWhereInput>
  }

  export type DocumentPageOrderByWithRelationInput = {
    id?: SortOrder
    document_id?: SortOrder
    page_number?: SortOrder
    text?: SortOrder
    source?: SortOrder
    document?: DocumentOrderByWithRelationInput
  }

  export type DocumentPageWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    document_id_page_number?: DocumentPageDocument_idPage_numberCompoundUniqueInput
    AND?: DocumentPageWhereInput | DocumentPageWhereInput[]
    OR?: DocumentPageWhereInput[]
    NOT?: DocumentPageWhereInput | DocumentPageWhereInput[]
    document_id?: StringFilter<"DocumentPage"> | string
    page_number?: IntFilter<"DocumentPage"> | number
    text?: StringFilter<"DocumentPage"> | string
    source?: EnumPageTextSourceFilter<"DocumentPage"> | $Enums.PageTextSource
    document?: XOR<DocumentScalarRelationFilter, DocumentWhereInput>
  }, "id" | "document_id_page_number">

  export type DocumentPageOrderByWithAggregationInput = {
    id?: SortOrder
    document_id?: SortOrder
    page_number?: SortOrder
    text?: SortOrder
    source?: SortOrder
    _count?: DocumentPageCountOrderByAggregateInput
    _avg?: DocumentPageAvgOrderByAggregateInput
    _max?: DocumentPageMaxOrderByAggregateInput
    _min?: DocumentPageMinOrderByAggregateInput
    _sum?: DocumentPageSumOrderByAggregateInput
  }

  export type DocumentPageScalarWhereWithAggregatesInput = {
    AND?: DocumentPageScalarWhereWithAggregatesInput | DocumentPageScalarWhereWithAggregatesInput[]
    OR?: DocumentPageScalarWhereWithAggregatesInput[]
    NOT?: DocumentPageScalarWhereWithAggregatesInput | DocumentPageScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DocumentPage"> | string
    document_id?: StringWithAggregatesFilter<"DocumentPage"> | string
    page_number?: IntWithAggregatesFilter<"DocumentPage"> | number
    text?: StringWithAggregatesFilter<"DocumentPage"> | string
    source?: EnumPageTextSourceWithAggregatesFilter<"DocumentPage"> | $Enums.PageTextSource
  }

  export type ExtractedFieldWhereInput = {
    AND?: ExtractedFieldWhereInput | ExtractedFieldWhereInput[]
    OR?: ExtractedFieldWhereInput[]
    NOT?: ExtractedFieldWhereInput | ExtractedFieldWhereInput[]
    id?: StringFilter<"ExtractedField"> | string
    document_id?: StringFilter<"ExtractedField"> | string
    column_key?: StringFilter<"ExtractedField"> | string
    ai_value?: StringNullableFilter<"ExtractedField"> | string | null
    value?: StringNullableFilter<"ExtractedField"> | string | null
    confidence?: FloatNullableFilter<"ExtractedField"> | number | null
    page_number?: IntNullableFilter<"ExtractedField"> | number | null
    source_label?: StringNullableFilter<"ExtractedField"> | string | null
    mapping_uncertain?: BoolFilter<"ExtractedField"> | boolean
    is_edited?: BoolFilter<"ExtractedField"> | boolean
    created_at?: DateTimeFilter<"ExtractedField"> | Date | string
    updated_at?: DateTimeFilter<"ExtractedField"> | Date | string
    document?: XOR<DocumentScalarRelationFilter, DocumentWhereInput>
  }

  export type ExtractedFieldOrderByWithRelationInput = {
    id?: SortOrder
    document_id?: SortOrder
    column_key?: SortOrder
    ai_value?: SortOrderInput | SortOrder
    value?: SortOrderInput | SortOrder
    confidence?: SortOrderInput | SortOrder
    page_number?: SortOrderInput | SortOrder
    source_label?: SortOrderInput | SortOrder
    mapping_uncertain?: SortOrder
    is_edited?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    document?: DocumentOrderByWithRelationInput
  }

  export type ExtractedFieldWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    document_id_column_key?: ExtractedFieldDocument_idColumn_keyCompoundUniqueInput
    AND?: ExtractedFieldWhereInput | ExtractedFieldWhereInput[]
    OR?: ExtractedFieldWhereInput[]
    NOT?: ExtractedFieldWhereInput | ExtractedFieldWhereInput[]
    document_id?: StringFilter<"ExtractedField"> | string
    column_key?: StringFilter<"ExtractedField"> | string
    ai_value?: StringNullableFilter<"ExtractedField"> | string | null
    value?: StringNullableFilter<"ExtractedField"> | string | null
    confidence?: FloatNullableFilter<"ExtractedField"> | number | null
    page_number?: IntNullableFilter<"ExtractedField"> | number | null
    source_label?: StringNullableFilter<"ExtractedField"> | string | null
    mapping_uncertain?: BoolFilter<"ExtractedField"> | boolean
    is_edited?: BoolFilter<"ExtractedField"> | boolean
    created_at?: DateTimeFilter<"ExtractedField"> | Date | string
    updated_at?: DateTimeFilter<"ExtractedField"> | Date | string
    document?: XOR<DocumentScalarRelationFilter, DocumentWhereInput>
  }, "id" | "document_id_column_key">

  export type ExtractedFieldOrderByWithAggregationInput = {
    id?: SortOrder
    document_id?: SortOrder
    column_key?: SortOrder
    ai_value?: SortOrderInput | SortOrder
    value?: SortOrderInput | SortOrder
    confidence?: SortOrderInput | SortOrder
    page_number?: SortOrderInput | SortOrder
    source_label?: SortOrderInput | SortOrder
    mapping_uncertain?: SortOrder
    is_edited?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: ExtractedFieldCountOrderByAggregateInput
    _avg?: ExtractedFieldAvgOrderByAggregateInput
    _max?: ExtractedFieldMaxOrderByAggregateInput
    _min?: ExtractedFieldMinOrderByAggregateInput
    _sum?: ExtractedFieldSumOrderByAggregateInput
  }

  export type ExtractedFieldScalarWhereWithAggregatesInput = {
    AND?: ExtractedFieldScalarWhereWithAggregatesInput | ExtractedFieldScalarWhereWithAggregatesInput[]
    OR?: ExtractedFieldScalarWhereWithAggregatesInput[]
    NOT?: ExtractedFieldScalarWhereWithAggregatesInput | ExtractedFieldScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ExtractedField"> | string
    document_id?: StringWithAggregatesFilter<"ExtractedField"> | string
    column_key?: StringWithAggregatesFilter<"ExtractedField"> | string
    ai_value?: StringNullableWithAggregatesFilter<"ExtractedField"> | string | null
    value?: StringNullableWithAggregatesFilter<"ExtractedField"> | string | null
    confidence?: FloatNullableWithAggregatesFilter<"ExtractedField"> | number | null
    page_number?: IntNullableWithAggregatesFilter<"ExtractedField"> | number | null
    source_label?: StringNullableWithAggregatesFilter<"ExtractedField"> | string | null
    mapping_uncertain?: BoolWithAggregatesFilter<"ExtractedField"> | boolean
    is_edited?: BoolWithAggregatesFilter<"ExtractedField"> | boolean
    created_at?: DateTimeWithAggregatesFilter<"ExtractedField"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"ExtractedField"> | Date | string
  }

  export type ExtractionRunWhereInput = {
    AND?: ExtractionRunWhereInput | ExtractionRunWhereInput[]
    OR?: ExtractionRunWhereInput[]
    NOT?: ExtractionRunWhereInput | ExtractionRunWhereInput[]
    id?: StringFilter<"ExtractionRun"> | string
    document_id?: StringFilter<"ExtractionRun"> | string
    model?: StringFilter<"ExtractionRun"> | string
    template_name?: StringFilter<"ExtractionRun"> | string
    columns?: JsonFilter<"ExtractionRun">
    result?: JsonFilter<"ExtractionRun">
    input_tokens?: IntNullableFilter<"ExtractionRun"> | number | null
    output_tokens?: IntNullableFilter<"ExtractionRun"> | number | null
    created_at?: DateTimeFilter<"ExtractionRun"> | Date | string
    document?: XOR<DocumentScalarRelationFilter, DocumentWhereInput>
  }

  export type ExtractionRunOrderByWithRelationInput = {
    id?: SortOrder
    document_id?: SortOrder
    model?: SortOrder
    template_name?: SortOrder
    columns?: SortOrder
    result?: SortOrder
    input_tokens?: SortOrderInput | SortOrder
    output_tokens?: SortOrderInput | SortOrder
    created_at?: SortOrder
    document?: DocumentOrderByWithRelationInput
  }

  export type ExtractionRunWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ExtractionRunWhereInput | ExtractionRunWhereInput[]
    OR?: ExtractionRunWhereInput[]
    NOT?: ExtractionRunWhereInput | ExtractionRunWhereInput[]
    document_id?: StringFilter<"ExtractionRun"> | string
    model?: StringFilter<"ExtractionRun"> | string
    template_name?: StringFilter<"ExtractionRun"> | string
    columns?: JsonFilter<"ExtractionRun">
    result?: JsonFilter<"ExtractionRun">
    input_tokens?: IntNullableFilter<"ExtractionRun"> | number | null
    output_tokens?: IntNullableFilter<"ExtractionRun"> | number | null
    created_at?: DateTimeFilter<"ExtractionRun"> | Date | string
    document?: XOR<DocumentScalarRelationFilter, DocumentWhereInput>
  }, "id">

  export type ExtractionRunOrderByWithAggregationInput = {
    id?: SortOrder
    document_id?: SortOrder
    model?: SortOrder
    template_name?: SortOrder
    columns?: SortOrder
    result?: SortOrder
    input_tokens?: SortOrderInput | SortOrder
    output_tokens?: SortOrderInput | SortOrder
    created_at?: SortOrder
    _count?: ExtractionRunCountOrderByAggregateInput
    _avg?: ExtractionRunAvgOrderByAggregateInput
    _max?: ExtractionRunMaxOrderByAggregateInput
    _min?: ExtractionRunMinOrderByAggregateInput
    _sum?: ExtractionRunSumOrderByAggregateInput
  }

  export type ExtractionRunScalarWhereWithAggregatesInput = {
    AND?: ExtractionRunScalarWhereWithAggregatesInput | ExtractionRunScalarWhereWithAggregatesInput[]
    OR?: ExtractionRunScalarWhereWithAggregatesInput[]
    NOT?: ExtractionRunScalarWhereWithAggregatesInput | ExtractionRunScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ExtractionRun"> | string
    document_id?: StringWithAggregatesFilter<"ExtractionRun"> | string
    model?: StringWithAggregatesFilter<"ExtractionRun"> | string
    template_name?: StringWithAggregatesFilter<"ExtractionRun"> | string
    columns?: JsonWithAggregatesFilter<"ExtractionRun">
    result?: JsonWithAggregatesFilter<"ExtractionRun">
    input_tokens?: IntNullableWithAggregatesFilter<"ExtractionRun"> | number | null
    output_tokens?: IntNullableWithAggregatesFilter<"ExtractionRun"> | number | null
    created_at?: DateTimeWithAggregatesFilter<"ExtractionRun"> | Date | string
  }

  export type FieldChangeWhereInput = {
    AND?: FieldChangeWhereInput | FieldChangeWhereInput[]
    OR?: FieldChangeWhereInput[]
    NOT?: FieldChangeWhereInput | FieldChangeWhereInput[]
    id?: StringFilter<"FieldChange"> | string
    document_id?: StringFilter<"FieldChange"> | string
    batch_id?: StringFilter<"FieldChange"> | string
    user_id?: StringNullableFilter<"FieldChange"> | string | null
    column_key?: StringFilter<"FieldChange"> | string
    column_name?: StringFilter<"FieldChange"> | string
    old_value?: StringNullableFilter<"FieldChange"> | string | null
    new_value?: StringNullableFilter<"FieldChange"> | string | null
    source?: EnumFieldChangeSourceFilter<"FieldChange"> | $Enums.FieldChangeSource
    created_at?: DateTimeFilter<"FieldChange"> | Date | string
    document?: XOR<DocumentScalarRelationFilter, DocumentWhereInput>
  }

  export type FieldChangeOrderByWithRelationInput = {
    id?: SortOrder
    document_id?: SortOrder
    batch_id?: SortOrder
    user_id?: SortOrderInput | SortOrder
    column_key?: SortOrder
    column_name?: SortOrder
    old_value?: SortOrderInput | SortOrder
    new_value?: SortOrderInput | SortOrder
    source?: SortOrder
    created_at?: SortOrder
    document?: DocumentOrderByWithRelationInput
  }

  export type FieldChangeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: FieldChangeWhereInput | FieldChangeWhereInput[]
    OR?: FieldChangeWhereInput[]
    NOT?: FieldChangeWhereInput | FieldChangeWhereInput[]
    document_id?: StringFilter<"FieldChange"> | string
    batch_id?: StringFilter<"FieldChange"> | string
    user_id?: StringNullableFilter<"FieldChange"> | string | null
    column_key?: StringFilter<"FieldChange"> | string
    column_name?: StringFilter<"FieldChange"> | string
    old_value?: StringNullableFilter<"FieldChange"> | string | null
    new_value?: StringNullableFilter<"FieldChange"> | string | null
    source?: EnumFieldChangeSourceFilter<"FieldChange"> | $Enums.FieldChangeSource
    created_at?: DateTimeFilter<"FieldChange"> | Date | string
    document?: XOR<DocumentScalarRelationFilter, DocumentWhereInput>
  }, "id">

  export type FieldChangeOrderByWithAggregationInput = {
    id?: SortOrder
    document_id?: SortOrder
    batch_id?: SortOrder
    user_id?: SortOrderInput | SortOrder
    column_key?: SortOrder
    column_name?: SortOrder
    old_value?: SortOrderInput | SortOrder
    new_value?: SortOrderInput | SortOrder
    source?: SortOrder
    created_at?: SortOrder
    _count?: FieldChangeCountOrderByAggregateInput
    _max?: FieldChangeMaxOrderByAggregateInput
    _min?: FieldChangeMinOrderByAggregateInput
  }

  export type FieldChangeScalarWhereWithAggregatesInput = {
    AND?: FieldChangeScalarWhereWithAggregatesInput | FieldChangeScalarWhereWithAggregatesInput[]
    OR?: FieldChangeScalarWhereWithAggregatesInput[]
    NOT?: FieldChangeScalarWhereWithAggregatesInput | FieldChangeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"FieldChange"> | string
    document_id?: StringWithAggregatesFilter<"FieldChange"> | string
    batch_id?: StringWithAggregatesFilter<"FieldChange"> | string
    user_id?: StringNullableWithAggregatesFilter<"FieldChange"> | string | null
    column_key?: StringWithAggregatesFilter<"FieldChange"> | string
    column_name?: StringWithAggregatesFilter<"FieldChange"> | string
    old_value?: StringNullableWithAggregatesFilter<"FieldChange"> | string | null
    new_value?: StringNullableWithAggregatesFilter<"FieldChange"> | string | null
    source?: EnumFieldChangeSourceWithAggregatesFilter<"FieldChange"> | $Enums.FieldChangeSource
    created_at?: DateTimeWithAggregatesFilter<"FieldChange"> | Date | string
  }

  export type ExportWhereInput = {
    AND?: ExportWhereInput | ExportWhereInput[]
    OR?: ExportWhereInput[]
    NOT?: ExportWhereInput | ExportWhereInput[]
    id?: StringFilter<"Export"> | string
    batch_id?: StringFilter<"Export"> | string
    user_id?: StringFilter<"Export"> | string
    file_name?: StringFilter<"Export"> | string
    record_count?: IntFilter<"Export"> | number
    columns?: JsonFilter<"Export">
    rows?: JsonFilter<"Export">
    date_format?: EnumDateFormatFilter<"Export"> | $Enums.DateFormat
    created_at?: DateTimeFilter<"Export"> | Date | string
    batch?: XOR<BatchScalarRelationFilter, BatchWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type ExportOrderByWithRelationInput = {
    id?: SortOrder
    batch_id?: SortOrder
    user_id?: SortOrder
    file_name?: SortOrder
    record_count?: SortOrder
    columns?: SortOrder
    rows?: SortOrder
    date_format?: SortOrder
    created_at?: SortOrder
    batch?: BatchOrderByWithRelationInput
    user?: UserOrderByWithRelationInput
  }

  export type ExportWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ExportWhereInput | ExportWhereInput[]
    OR?: ExportWhereInput[]
    NOT?: ExportWhereInput | ExportWhereInput[]
    batch_id?: StringFilter<"Export"> | string
    user_id?: StringFilter<"Export"> | string
    file_name?: StringFilter<"Export"> | string
    record_count?: IntFilter<"Export"> | number
    columns?: JsonFilter<"Export">
    rows?: JsonFilter<"Export">
    date_format?: EnumDateFormatFilter<"Export"> | $Enums.DateFormat
    created_at?: DateTimeFilter<"Export"> | Date | string
    batch?: XOR<BatchScalarRelationFilter, BatchWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type ExportOrderByWithAggregationInput = {
    id?: SortOrder
    batch_id?: SortOrder
    user_id?: SortOrder
    file_name?: SortOrder
    record_count?: SortOrder
    columns?: SortOrder
    rows?: SortOrder
    date_format?: SortOrder
    created_at?: SortOrder
    _count?: ExportCountOrderByAggregateInput
    _avg?: ExportAvgOrderByAggregateInput
    _max?: ExportMaxOrderByAggregateInput
    _min?: ExportMinOrderByAggregateInput
    _sum?: ExportSumOrderByAggregateInput
  }

  export type ExportScalarWhereWithAggregatesInput = {
    AND?: ExportScalarWhereWithAggregatesInput | ExportScalarWhereWithAggregatesInput[]
    OR?: ExportScalarWhereWithAggregatesInput[]
    NOT?: ExportScalarWhereWithAggregatesInput | ExportScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Export"> | string
    batch_id?: StringWithAggregatesFilter<"Export"> | string
    user_id?: StringWithAggregatesFilter<"Export"> | string
    file_name?: StringWithAggregatesFilter<"Export"> | string
    record_count?: IntWithAggregatesFilter<"Export"> | number
    columns?: JsonWithAggregatesFilter<"Export">
    rows?: JsonWithAggregatesFilter<"Export">
    date_format?: EnumDateFormatWithAggregatesFilter<"Export"> | $Enums.DateFormat
    created_at?: DateTimeWithAggregatesFilter<"Export"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    email: string
    password: string
    role?: $Enums.AuthRole
    created_at?: Date | string
    updated_at?: Date | string
    sessions?: SessionCreateNestedManyWithoutUserInput
    password_reset_tokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
    templates?: TemplateCreateNestedManyWithoutUserInput
    batches?: BatchCreateNestedManyWithoutUserInput
    documents?: DocumentCreateNestedManyWithoutUserInput
    exports?: ExportCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    password: string
    role?: $Enums.AuthRole
    created_at?: Date | string
    updated_at?: Date | string
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    password_reset_tokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
    templates?: TemplateUncheckedCreateNestedManyWithoutUserInput
    batches?: BatchUncheckedCreateNestedManyWithoutUserInput
    documents?: DocumentUncheckedCreateNestedManyWithoutUserInput
    exports?: ExportUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUpdateManyWithoutUserNestedInput
    password_reset_tokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
    templates?: TemplateUpdateManyWithoutUserNestedInput
    batches?: BatchUpdateManyWithoutUserNestedInput
    documents?: DocumentUpdateManyWithoutUserNestedInput
    exports?: ExportUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    password_reset_tokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
    templates?: TemplateUncheckedUpdateManyWithoutUserNestedInput
    batches?: BatchUncheckedUpdateManyWithoutUserNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutUserNestedInput
    exports?: ExportUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    password: string
    role?: $Enums.AuthRole
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionCreateInput = {
    id?: string
    expires_at: Date | string
    revoked_at?: Date | string | null
    created_at?: Date | string
    user: UserCreateNestedOneWithoutSessionsInput
  }

  export type SessionUncheckedCreateInput = {
    id?: string
    user_id: string
    expires_at: Date | string
    revoked_at?: Date | string | null
    created_at?: Date | string
  }

  export type SessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    revoked_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSessionsNestedInput
  }

  export type SessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    revoked_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionCreateManyInput = {
    id?: string
    user_id: string
    expires_at: Date | string
    revoked_at?: Date | string | null
    created_at?: Date | string
  }

  export type SessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    revoked_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    revoked_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenCreateInput = {
    id?: string
    token_hash: string
    expires_at: Date | string
    used_at?: Date | string | null
    created_at?: Date | string
    user: UserCreateNestedOneWithoutPassword_reset_tokensInput
  }

  export type PasswordResetTokenUncheckedCreateInput = {
    id?: string
    token_hash: string
    user_uuid: string
    expires_at: Date | string
    used_at?: Date | string | null
    created_at?: Date | string
  }

  export type PasswordResetTokenUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    token_hash?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    used_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutPassword_reset_tokensNestedInput
  }

  export type PasswordResetTokenUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    token_hash?: StringFieldUpdateOperationsInput | string
    user_uuid?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    used_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenCreateManyInput = {
    id?: string
    token_hash: string
    user_uuid: string
    expires_at: Date | string
    used_at?: Date | string | null
    created_at?: Date | string
  }

  export type PasswordResetTokenUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    token_hash?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    used_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    token_hash?: StringFieldUpdateOperationsInput | string
    user_uuid?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    used_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TemplateCreateInput = {
    id?: string
    name: string
    description?: string | null
    date_format?: $Enums.DateFormat
    created_at?: Date | string
    updated_at?: Date | string
    user: UserCreateNestedOneWithoutTemplatesInput
    columns?: TemplateColumnCreateNestedManyWithoutTemplateInput
    batches?: BatchCreateNestedManyWithoutTemplateInput
  }

  export type TemplateUncheckedCreateInput = {
    id?: string
    user_id: string
    name: string
    description?: string | null
    date_format?: $Enums.DateFormat
    created_at?: Date | string
    updated_at?: Date | string
    columns?: TemplateColumnUncheckedCreateNestedManyWithoutTemplateInput
    batches?: BatchUncheckedCreateNestedManyWithoutTemplateInput
  }

  export type TemplateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutTemplatesNestedInput
    columns?: TemplateColumnUpdateManyWithoutTemplateNestedInput
    batches?: BatchUpdateManyWithoutTemplateNestedInput
  }

  export type TemplateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    columns?: TemplateColumnUncheckedUpdateManyWithoutTemplateNestedInput
    batches?: BatchUncheckedUpdateManyWithoutTemplateNestedInput
  }

  export type TemplateCreateManyInput = {
    id?: string
    user_id: string
    name: string
    description?: string | null
    date_format?: $Enums.DateFormat
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type TemplateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TemplateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TemplateColumnCreateInput = {
    id?: string
    position: number
    name: string
    type?: $Enums.ColumnType
    semantic?: $Enums.ColumnSemantic
    required?: boolean
    description?: string | null
    template: TemplateCreateNestedOneWithoutColumnsInput
  }

  export type TemplateColumnUncheckedCreateInput = {
    id?: string
    template_id: string
    position: number
    name: string
    type?: $Enums.ColumnType
    semantic?: $Enums.ColumnSemantic
    required?: boolean
    description?: string | null
  }

  export type TemplateColumnUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumColumnTypeFieldUpdateOperationsInput | $Enums.ColumnType
    semantic?: EnumColumnSemanticFieldUpdateOperationsInput | $Enums.ColumnSemantic
    required?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    template?: TemplateUpdateOneRequiredWithoutColumnsNestedInput
  }

  export type TemplateColumnUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    template_id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumColumnTypeFieldUpdateOperationsInput | $Enums.ColumnType
    semantic?: EnumColumnSemanticFieldUpdateOperationsInput | $Enums.ColumnSemantic
    required?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TemplateColumnCreateManyInput = {
    id?: string
    template_id: string
    position: number
    name: string
    type?: $Enums.ColumnType
    semantic?: $Enums.ColumnSemantic
    required?: boolean
    description?: string | null
  }

  export type TemplateColumnUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumColumnTypeFieldUpdateOperationsInput | $Enums.ColumnType
    semantic?: EnumColumnSemanticFieldUpdateOperationsInput | $Enums.ColumnSemantic
    required?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TemplateColumnUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    template_id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumColumnTypeFieldUpdateOperationsInput | $Enums.ColumnType
    semantic?: EnumColumnSemanticFieldUpdateOperationsInput | $Enums.ColumnSemantic
    required?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type BatchCreateInput = {
    id?: string
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    date_format?: $Enums.DateFormat
    name: string
    processing_completed_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    user: UserCreateNestedOneWithoutBatchesInput
    template?: TemplateCreateNestedOneWithoutBatchesInput
    documents?: DocumentCreateNestedManyWithoutBatchInput
    exports?: ExportCreateNestedManyWithoutBatchInput
  }

  export type BatchUncheckedCreateInput = {
    id?: string
    user_id: string
    template_id?: string | null
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    date_format?: $Enums.DateFormat
    name: string
    processing_completed_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    documents?: DocumentUncheckedCreateNestedManyWithoutBatchInput
    exports?: ExportUncheckedCreateNestedManyWithoutBatchInput
  }

  export type BatchUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    name?: StringFieldUpdateOperationsInput | string
    processing_completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutBatchesNestedInput
    template?: TemplateUpdateOneWithoutBatchesNestedInput
    documents?: DocumentUpdateManyWithoutBatchNestedInput
    exports?: ExportUpdateManyWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    template_id?: NullableStringFieldUpdateOperationsInput | string | null
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    name?: StringFieldUpdateOperationsInput | string
    processing_completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    documents?: DocumentUncheckedUpdateManyWithoutBatchNestedInput
    exports?: ExportUncheckedUpdateManyWithoutBatchNestedInput
  }

  export type BatchCreateManyInput = {
    id?: string
    user_id: string
    template_id?: string | null
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    date_format?: $Enums.DateFormat
    name: string
    processing_completed_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type BatchUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    name?: StringFieldUpdateOperationsInput | string
    processing_completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BatchUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    template_id?: NullableStringFieldUpdateOperationsInput | string | null
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    name?: StringFieldUpdateOperationsInput | string
    processing_completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentCreateInput = {
    id?: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    batch: BatchCreateNestedOneWithoutDocumentsInput
    user: UserCreateNestedOneWithoutDocumentsInput
    pages?: DocumentPageCreateNestedManyWithoutDocumentInput
    fields?: ExtractedFieldCreateNestedManyWithoutDocumentInput
    extraction_runs?: ExtractionRunCreateNestedManyWithoutDocumentInput
    changes?: FieldChangeCreateNestedManyWithoutDocumentInput
  }

  export type DocumentUncheckedCreateInput = {
    id?: string
    batch_id: string
    user_id: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    pages?: DocumentPageUncheckedCreateNestedManyWithoutDocumentInput
    fields?: ExtractedFieldUncheckedCreateNestedManyWithoutDocumentInput
    extraction_runs?: ExtractionRunUncheckedCreateNestedManyWithoutDocumentInput
    changes?: FieldChangeUncheckedCreateNestedManyWithoutDocumentInput
  }

  export type DocumentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    batch?: BatchUpdateOneRequiredWithoutDocumentsNestedInput
    user?: UserUpdateOneRequiredWithoutDocumentsNestedInput
    pages?: DocumentPageUpdateManyWithoutDocumentNestedInput
    fields?: ExtractedFieldUpdateManyWithoutDocumentNestedInput
    extraction_runs?: ExtractionRunUpdateManyWithoutDocumentNestedInput
    changes?: FieldChangeUpdateManyWithoutDocumentNestedInput
  }

  export type DocumentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pages?: DocumentPageUncheckedUpdateManyWithoutDocumentNestedInput
    fields?: ExtractedFieldUncheckedUpdateManyWithoutDocumentNestedInput
    extraction_runs?: ExtractionRunUncheckedUpdateManyWithoutDocumentNestedInput
    changes?: FieldChangeUncheckedUpdateManyWithoutDocumentNestedInput
  }

  export type DocumentCreateManyInput = {
    id?: string
    batch_id: string
    user_id: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type DocumentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentPageCreateInput = {
    id?: string
    page_number: number
    text: string
    source: $Enums.PageTextSource
    document: DocumentCreateNestedOneWithoutPagesInput
  }

  export type DocumentPageUncheckedCreateInput = {
    id?: string
    document_id: string
    page_number: number
    text: string
    source: $Enums.PageTextSource
  }

  export type DocumentPageUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    page_number?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
    source?: EnumPageTextSourceFieldUpdateOperationsInput | $Enums.PageTextSource
    document?: DocumentUpdateOneRequiredWithoutPagesNestedInput
  }

  export type DocumentPageUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    document_id?: StringFieldUpdateOperationsInput | string
    page_number?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
    source?: EnumPageTextSourceFieldUpdateOperationsInput | $Enums.PageTextSource
  }

  export type DocumentPageCreateManyInput = {
    id?: string
    document_id: string
    page_number: number
    text: string
    source: $Enums.PageTextSource
  }

  export type DocumentPageUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    page_number?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
    source?: EnumPageTextSourceFieldUpdateOperationsInput | $Enums.PageTextSource
  }

  export type DocumentPageUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    document_id?: StringFieldUpdateOperationsInput | string
    page_number?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
    source?: EnumPageTextSourceFieldUpdateOperationsInput | $Enums.PageTextSource
  }

  export type ExtractedFieldCreateInput = {
    id?: string
    column_key: string
    ai_value?: string | null
    value?: string | null
    confidence?: number | null
    page_number?: number | null
    source_label?: string | null
    mapping_uncertain?: boolean
    is_edited?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    document: DocumentCreateNestedOneWithoutFieldsInput
  }

  export type ExtractedFieldUncheckedCreateInput = {
    id?: string
    document_id: string
    column_key: string
    ai_value?: string | null
    value?: string | null
    confidence?: number | null
    page_number?: number | null
    source_label?: string | null
    mapping_uncertain?: boolean
    is_edited?: boolean
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ExtractedFieldUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    column_key?: StringFieldUpdateOperationsInput | string
    ai_value?: NullableStringFieldUpdateOperationsInput | string | null
    value?: NullableStringFieldUpdateOperationsInput | string | null
    confidence?: NullableFloatFieldUpdateOperationsInput | number | null
    page_number?: NullableIntFieldUpdateOperationsInput | number | null
    source_label?: NullableStringFieldUpdateOperationsInput | string | null
    mapping_uncertain?: BoolFieldUpdateOperationsInput | boolean
    is_edited?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    document?: DocumentUpdateOneRequiredWithoutFieldsNestedInput
  }

  export type ExtractedFieldUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    document_id?: StringFieldUpdateOperationsInput | string
    column_key?: StringFieldUpdateOperationsInput | string
    ai_value?: NullableStringFieldUpdateOperationsInput | string | null
    value?: NullableStringFieldUpdateOperationsInput | string | null
    confidence?: NullableFloatFieldUpdateOperationsInput | number | null
    page_number?: NullableIntFieldUpdateOperationsInput | number | null
    source_label?: NullableStringFieldUpdateOperationsInput | string | null
    mapping_uncertain?: BoolFieldUpdateOperationsInput | boolean
    is_edited?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractedFieldCreateManyInput = {
    id?: string
    document_id: string
    column_key: string
    ai_value?: string | null
    value?: string | null
    confidence?: number | null
    page_number?: number | null
    source_label?: string | null
    mapping_uncertain?: boolean
    is_edited?: boolean
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ExtractedFieldUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    column_key?: StringFieldUpdateOperationsInput | string
    ai_value?: NullableStringFieldUpdateOperationsInput | string | null
    value?: NullableStringFieldUpdateOperationsInput | string | null
    confidence?: NullableFloatFieldUpdateOperationsInput | number | null
    page_number?: NullableIntFieldUpdateOperationsInput | number | null
    source_label?: NullableStringFieldUpdateOperationsInput | string | null
    mapping_uncertain?: BoolFieldUpdateOperationsInput | boolean
    is_edited?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractedFieldUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    document_id?: StringFieldUpdateOperationsInput | string
    column_key?: StringFieldUpdateOperationsInput | string
    ai_value?: NullableStringFieldUpdateOperationsInput | string | null
    value?: NullableStringFieldUpdateOperationsInput | string | null
    confidence?: NullableFloatFieldUpdateOperationsInput | number | null
    page_number?: NullableIntFieldUpdateOperationsInput | number | null
    source_label?: NullableStringFieldUpdateOperationsInput | string | null
    mapping_uncertain?: BoolFieldUpdateOperationsInput | boolean
    is_edited?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractionRunCreateInput = {
    id?: string
    model: string
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    result: JsonNullValueInput | InputJsonValue
    input_tokens?: number | null
    output_tokens?: number | null
    created_at?: Date | string
    document: DocumentCreateNestedOneWithoutExtraction_runsInput
  }

  export type ExtractionRunUncheckedCreateInput = {
    id?: string
    document_id: string
    model: string
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    result: JsonNullValueInput | InputJsonValue
    input_tokens?: number | null
    output_tokens?: number | null
    created_at?: Date | string
  }

  export type ExtractionRunUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    result?: JsonNullValueInput | InputJsonValue
    input_tokens?: NullableIntFieldUpdateOperationsInput | number | null
    output_tokens?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    document?: DocumentUpdateOneRequiredWithoutExtraction_runsNestedInput
  }

  export type ExtractionRunUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    document_id?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    result?: JsonNullValueInput | InputJsonValue
    input_tokens?: NullableIntFieldUpdateOperationsInput | number | null
    output_tokens?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractionRunCreateManyInput = {
    id?: string
    document_id: string
    model: string
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    result: JsonNullValueInput | InputJsonValue
    input_tokens?: number | null
    output_tokens?: number | null
    created_at?: Date | string
  }

  export type ExtractionRunUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    result?: JsonNullValueInput | InputJsonValue
    input_tokens?: NullableIntFieldUpdateOperationsInput | number | null
    output_tokens?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractionRunUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    document_id?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    result?: JsonNullValueInput | InputJsonValue
    input_tokens?: NullableIntFieldUpdateOperationsInput | number | null
    output_tokens?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FieldChangeCreateInput = {
    id?: string
    batch_id: string
    user_id?: string | null
    column_key: string
    column_name: string
    old_value?: string | null
    new_value?: string | null
    source: $Enums.FieldChangeSource
    created_at?: Date | string
    document: DocumentCreateNestedOneWithoutChangesInput
  }

  export type FieldChangeUncheckedCreateInput = {
    id?: string
    document_id: string
    batch_id: string
    user_id?: string | null
    column_key: string
    column_name: string
    old_value?: string | null
    new_value?: string | null
    source: $Enums.FieldChangeSource
    created_at?: Date | string
  }

  export type FieldChangeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    user_id?: NullableStringFieldUpdateOperationsInput | string | null
    column_key?: StringFieldUpdateOperationsInput | string
    column_name?: StringFieldUpdateOperationsInput | string
    old_value?: NullableStringFieldUpdateOperationsInput | string | null
    new_value?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFieldChangeSourceFieldUpdateOperationsInput | $Enums.FieldChangeSource
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    document?: DocumentUpdateOneRequiredWithoutChangesNestedInput
  }

  export type FieldChangeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    document_id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    user_id?: NullableStringFieldUpdateOperationsInput | string | null
    column_key?: StringFieldUpdateOperationsInput | string
    column_name?: StringFieldUpdateOperationsInput | string
    old_value?: NullableStringFieldUpdateOperationsInput | string | null
    new_value?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFieldChangeSourceFieldUpdateOperationsInput | $Enums.FieldChangeSource
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FieldChangeCreateManyInput = {
    id?: string
    document_id: string
    batch_id: string
    user_id?: string | null
    column_key: string
    column_name: string
    old_value?: string | null
    new_value?: string | null
    source: $Enums.FieldChangeSource
    created_at?: Date | string
  }

  export type FieldChangeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    user_id?: NullableStringFieldUpdateOperationsInput | string | null
    column_key?: StringFieldUpdateOperationsInput | string
    column_name?: StringFieldUpdateOperationsInput | string
    old_value?: NullableStringFieldUpdateOperationsInput | string | null
    new_value?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFieldChangeSourceFieldUpdateOperationsInput | $Enums.FieldChangeSource
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FieldChangeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    document_id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    user_id?: NullableStringFieldUpdateOperationsInput | string | null
    column_key?: StringFieldUpdateOperationsInput | string
    column_name?: StringFieldUpdateOperationsInput | string
    old_value?: NullableStringFieldUpdateOperationsInput | string | null
    new_value?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFieldChangeSourceFieldUpdateOperationsInput | $Enums.FieldChangeSource
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExportCreateInput = {
    id?: string
    file_name: string
    record_count: number
    columns: JsonNullValueInput | InputJsonValue
    rows: JsonNullValueInput | InputJsonValue
    date_format: $Enums.DateFormat
    created_at?: Date | string
    batch: BatchCreateNestedOneWithoutExportsInput
    user: UserCreateNestedOneWithoutExportsInput
  }

  export type ExportUncheckedCreateInput = {
    id?: string
    batch_id: string
    user_id: string
    file_name: string
    record_count: number
    columns: JsonNullValueInput | InputJsonValue
    rows: JsonNullValueInput | InputJsonValue
    date_format: $Enums.DateFormat
    created_at?: Date | string
  }

  export type ExportUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    record_count?: IntFieldUpdateOperationsInput | number
    columns?: JsonNullValueInput | InputJsonValue
    rows?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    batch?: BatchUpdateOneRequiredWithoutExportsNestedInput
    user?: UserUpdateOneRequiredWithoutExportsNestedInput
  }

  export type ExportUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    record_count?: IntFieldUpdateOperationsInput | number
    columns?: JsonNullValueInput | InputJsonValue
    rows?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExportCreateManyInput = {
    id?: string
    batch_id: string
    user_id: string
    file_name: string
    record_count: number
    columns: JsonNullValueInput | InputJsonValue
    rows: JsonNullValueInput | InputJsonValue
    date_format: $Enums.DateFormat
    created_at?: Date | string
  }

  export type ExportUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    record_count?: IntFieldUpdateOperationsInput | number
    columns?: JsonNullValueInput | InputJsonValue
    rows?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExportUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    record_count?: IntFieldUpdateOperationsInput | number
    columns?: JsonNullValueInput | InputJsonValue
    rows?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type EnumAuthRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthRole | EnumAuthRoleFieldRefInput<$PrismaModel>
    in?: $Enums.AuthRole[] | ListEnumAuthRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthRole[] | ListEnumAuthRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthRoleFilter<$PrismaModel> | $Enums.AuthRole
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SessionListRelationFilter = {
    every?: SessionWhereInput
    some?: SessionWhereInput
    none?: SessionWhereInput
  }

  export type PasswordResetTokenListRelationFilter = {
    every?: PasswordResetTokenWhereInput
    some?: PasswordResetTokenWhereInput
    none?: PasswordResetTokenWhereInput
  }

  export type TemplateListRelationFilter = {
    every?: TemplateWhereInput
    some?: TemplateWhereInput
    none?: TemplateWhereInput
  }

  export type BatchListRelationFilter = {
    every?: BatchWhereInput
    some?: BatchWhereInput
    none?: BatchWhereInput
  }

  export type DocumentListRelationFilter = {
    every?: DocumentWhereInput
    some?: DocumentWhereInput
    none?: DocumentWhereInput
  }

  export type ExportListRelationFilter = {
    every?: ExportWhereInput
    some?: ExportWhereInput
    none?: ExportWhereInput
  }

  export type SessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PasswordResetTokenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TemplateOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BatchOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DocumentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ExportOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type EnumAuthRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthRole | EnumAuthRoleFieldRefInput<$PrismaModel>
    in?: $Enums.AuthRole[] | ListEnumAuthRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthRole[] | ListEnumAuthRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthRoleWithAggregatesFilter<$PrismaModel> | $Enums.AuthRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAuthRoleFilter<$PrismaModel>
    _max?: NestedEnumAuthRoleFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type SessionCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    expires_at?: SortOrder
    revoked_at?: SortOrder
    created_at?: SortOrder
  }

  export type SessionMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    expires_at?: SortOrder
    revoked_at?: SortOrder
    created_at?: SortOrder
  }

  export type SessionMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    expires_at?: SortOrder
    revoked_at?: SortOrder
    created_at?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type PasswordResetTokenCountOrderByAggregateInput = {
    id?: SortOrder
    token_hash?: SortOrder
    user_uuid?: SortOrder
    expires_at?: SortOrder
    used_at?: SortOrder
    created_at?: SortOrder
  }

  export type PasswordResetTokenMaxOrderByAggregateInput = {
    id?: SortOrder
    token_hash?: SortOrder
    user_uuid?: SortOrder
    expires_at?: SortOrder
    used_at?: SortOrder
    created_at?: SortOrder
  }

  export type PasswordResetTokenMinOrderByAggregateInput = {
    id?: SortOrder
    token_hash?: SortOrder
    user_uuid?: SortOrder
    expires_at?: SortOrder
    used_at?: SortOrder
    created_at?: SortOrder
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumDateFormatFilter<$PrismaModel = never> = {
    equals?: $Enums.DateFormat | EnumDateFormatFieldRefInput<$PrismaModel>
    in?: $Enums.DateFormat[] | ListEnumDateFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.DateFormat[] | ListEnumDateFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumDateFormatFilter<$PrismaModel> | $Enums.DateFormat
  }

  export type TemplateColumnListRelationFilter = {
    every?: TemplateColumnWhereInput
    some?: TemplateColumnWhereInput
    none?: TemplateColumnWhereInput
  }

  export type TemplateColumnOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TemplateCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    date_format?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type TemplateMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    date_format?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type TemplateMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    date_format?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumDateFormatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DateFormat | EnumDateFormatFieldRefInput<$PrismaModel>
    in?: $Enums.DateFormat[] | ListEnumDateFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.DateFormat[] | ListEnumDateFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumDateFormatWithAggregatesFilter<$PrismaModel> | $Enums.DateFormat
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDateFormatFilter<$PrismaModel>
    _max?: NestedEnumDateFormatFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type EnumColumnTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ColumnType | EnumColumnTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ColumnType[] | ListEnumColumnTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ColumnType[] | ListEnumColumnTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumColumnTypeFilter<$PrismaModel> | $Enums.ColumnType
  }

  export type EnumColumnSemanticFilter<$PrismaModel = never> = {
    equals?: $Enums.ColumnSemantic | EnumColumnSemanticFieldRefInput<$PrismaModel>
    in?: $Enums.ColumnSemantic[] | ListEnumColumnSemanticFieldRefInput<$PrismaModel>
    notIn?: $Enums.ColumnSemantic[] | ListEnumColumnSemanticFieldRefInput<$PrismaModel>
    not?: NestedEnumColumnSemanticFilter<$PrismaModel> | $Enums.ColumnSemantic
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type TemplateScalarRelationFilter = {
    is?: TemplateWhereInput
    isNot?: TemplateWhereInput
  }

  export type TemplateColumnCountOrderByAggregateInput = {
    id?: SortOrder
    template_id?: SortOrder
    position?: SortOrder
    name?: SortOrder
    type?: SortOrder
    semantic?: SortOrder
    required?: SortOrder
    description?: SortOrder
  }

  export type TemplateColumnAvgOrderByAggregateInput = {
    position?: SortOrder
  }

  export type TemplateColumnMaxOrderByAggregateInput = {
    id?: SortOrder
    template_id?: SortOrder
    position?: SortOrder
    name?: SortOrder
    type?: SortOrder
    semantic?: SortOrder
    required?: SortOrder
    description?: SortOrder
  }

  export type TemplateColumnMinOrderByAggregateInput = {
    id?: SortOrder
    template_id?: SortOrder
    position?: SortOrder
    name?: SortOrder
    type?: SortOrder
    semantic?: SortOrder
    required?: SortOrder
    description?: SortOrder
  }

  export type TemplateColumnSumOrderByAggregateInput = {
    position?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumColumnTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ColumnType | EnumColumnTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ColumnType[] | ListEnumColumnTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ColumnType[] | ListEnumColumnTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumColumnTypeWithAggregatesFilter<$PrismaModel> | $Enums.ColumnType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumColumnTypeFilter<$PrismaModel>
    _max?: NestedEnumColumnTypeFilter<$PrismaModel>
  }

  export type EnumColumnSemanticWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ColumnSemantic | EnumColumnSemanticFieldRefInput<$PrismaModel>
    in?: $Enums.ColumnSemantic[] | ListEnumColumnSemanticFieldRefInput<$PrismaModel>
    notIn?: $Enums.ColumnSemantic[] | ListEnumColumnSemanticFieldRefInput<$PrismaModel>
    not?: NestedEnumColumnSemanticWithAggregatesFilter<$PrismaModel> | $Enums.ColumnSemantic
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumColumnSemanticFilter<$PrismaModel>
    _max?: NestedEnumColumnSemanticFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type TemplateNullableScalarRelationFilter = {
    is?: TemplateWhereInput | null
    isNot?: TemplateWhereInput | null
  }

  export type BatchCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    template_id?: SortOrder
    template_name?: SortOrder
    columns?: SortOrder
    date_format?: SortOrder
    name?: SortOrder
    processing_completed_at?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type BatchMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    template_id?: SortOrder
    template_name?: SortOrder
    date_format?: SortOrder
    name?: SortOrder
    processing_completed_at?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type BatchMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    template_id?: SortOrder
    template_name?: SortOrder
    date_format?: SortOrder
    name?: SortOrder
    processing_completed_at?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type EnumDocumentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.DocumentStatus | EnumDocumentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DocumentStatus[] | ListEnumDocumentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DocumentStatus[] | ListEnumDocumentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDocumentStatusFilter<$PrismaModel> | $Enums.DocumentStatus
  }

  export type BatchScalarRelationFilter = {
    is?: BatchWhereInput
    isNot?: BatchWhereInput
  }

  export type DocumentPageListRelationFilter = {
    every?: DocumentPageWhereInput
    some?: DocumentPageWhereInput
    none?: DocumentPageWhereInput
  }

  export type ExtractedFieldListRelationFilter = {
    every?: ExtractedFieldWhereInput
    some?: ExtractedFieldWhereInput
    none?: ExtractedFieldWhereInput
  }

  export type ExtractionRunListRelationFilter = {
    every?: ExtractionRunWhereInput
    some?: ExtractionRunWhereInput
    none?: ExtractionRunWhereInput
  }

  export type FieldChangeListRelationFilter = {
    every?: FieldChangeWhereInput
    some?: FieldChangeWhereInput
    none?: FieldChangeWhereInput
  }

  export type DocumentPageOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ExtractedFieldOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ExtractionRunOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FieldChangeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DocumentCountOrderByAggregateInput = {
    id?: SortOrder
    batch_id?: SortOrder
    user_id?: SortOrder
    file_name?: SortOrder
    mime_type?: SortOrder
    file_type?: SortOrder
    size_bytes?: SortOrder
    page_count?: SortOrder
    content_hash?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    last_error?: SortOrder
    needs_file?: SortOrder
    next_attempt_at?: SortOrder
    processing_started_at?: SortOrder
    text_extracted_at?: SortOrder
    processed_at?: SortOrder
    approved_at?: SortOrder
    issues?: SortOrder
    error_count?: SortOrder
    warning_count?: SortOrder
    missing_count?: SortOrder
    low_confidence_count?: SortOrder
    is_duplicate?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type DocumentAvgOrderByAggregateInput = {
    size_bytes?: SortOrder
    page_count?: SortOrder
    attempts?: SortOrder
    error_count?: SortOrder
    warning_count?: SortOrder
    missing_count?: SortOrder
    low_confidence_count?: SortOrder
  }

  export type DocumentMaxOrderByAggregateInput = {
    id?: SortOrder
    batch_id?: SortOrder
    user_id?: SortOrder
    file_name?: SortOrder
    mime_type?: SortOrder
    file_type?: SortOrder
    size_bytes?: SortOrder
    page_count?: SortOrder
    content_hash?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    last_error?: SortOrder
    needs_file?: SortOrder
    next_attempt_at?: SortOrder
    processing_started_at?: SortOrder
    text_extracted_at?: SortOrder
    processed_at?: SortOrder
    approved_at?: SortOrder
    error_count?: SortOrder
    warning_count?: SortOrder
    missing_count?: SortOrder
    low_confidence_count?: SortOrder
    is_duplicate?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type DocumentMinOrderByAggregateInput = {
    id?: SortOrder
    batch_id?: SortOrder
    user_id?: SortOrder
    file_name?: SortOrder
    mime_type?: SortOrder
    file_type?: SortOrder
    size_bytes?: SortOrder
    page_count?: SortOrder
    content_hash?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    last_error?: SortOrder
    needs_file?: SortOrder
    next_attempt_at?: SortOrder
    processing_started_at?: SortOrder
    text_extracted_at?: SortOrder
    processed_at?: SortOrder
    approved_at?: SortOrder
    error_count?: SortOrder
    warning_count?: SortOrder
    missing_count?: SortOrder
    low_confidence_count?: SortOrder
    is_duplicate?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type DocumentSumOrderByAggregateInput = {
    size_bytes?: SortOrder
    page_count?: SortOrder
    attempts?: SortOrder
    error_count?: SortOrder
    warning_count?: SortOrder
    missing_count?: SortOrder
    low_confidence_count?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type EnumDocumentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DocumentStatus | EnumDocumentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DocumentStatus[] | ListEnumDocumentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DocumentStatus[] | ListEnumDocumentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDocumentStatusWithAggregatesFilter<$PrismaModel> | $Enums.DocumentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDocumentStatusFilter<$PrismaModel>
    _max?: NestedEnumDocumentStatusFilter<$PrismaModel>
  }

  export type EnumPageTextSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.PageTextSource | EnumPageTextSourceFieldRefInput<$PrismaModel>
    in?: $Enums.PageTextSource[] | ListEnumPageTextSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.PageTextSource[] | ListEnumPageTextSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumPageTextSourceFilter<$PrismaModel> | $Enums.PageTextSource
  }

  export type DocumentScalarRelationFilter = {
    is?: DocumentWhereInput
    isNot?: DocumentWhereInput
  }

  export type DocumentPageDocument_idPage_numberCompoundUniqueInput = {
    document_id: string
    page_number: number
  }

  export type DocumentPageCountOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    page_number?: SortOrder
    text?: SortOrder
    source?: SortOrder
  }

  export type DocumentPageAvgOrderByAggregateInput = {
    page_number?: SortOrder
  }

  export type DocumentPageMaxOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    page_number?: SortOrder
    text?: SortOrder
    source?: SortOrder
  }

  export type DocumentPageMinOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    page_number?: SortOrder
    text?: SortOrder
    source?: SortOrder
  }

  export type DocumentPageSumOrderByAggregateInput = {
    page_number?: SortOrder
  }

  export type EnumPageTextSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PageTextSource | EnumPageTextSourceFieldRefInput<$PrismaModel>
    in?: $Enums.PageTextSource[] | ListEnumPageTextSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.PageTextSource[] | ListEnumPageTextSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumPageTextSourceWithAggregatesFilter<$PrismaModel> | $Enums.PageTextSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPageTextSourceFilter<$PrismaModel>
    _max?: NestedEnumPageTextSourceFilter<$PrismaModel>
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type ExtractedFieldDocument_idColumn_keyCompoundUniqueInput = {
    document_id: string
    column_key: string
  }

  export type ExtractedFieldCountOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    column_key?: SortOrder
    ai_value?: SortOrder
    value?: SortOrder
    confidence?: SortOrder
    page_number?: SortOrder
    source_label?: SortOrder
    mapping_uncertain?: SortOrder
    is_edited?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type ExtractedFieldAvgOrderByAggregateInput = {
    confidence?: SortOrder
    page_number?: SortOrder
  }

  export type ExtractedFieldMaxOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    column_key?: SortOrder
    ai_value?: SortOrder
    value?: SortOrder
    confidence?: SortOrder
    page_number?: SortOrder
    source_label?: SortOrder
    mapping_uncertain?: SortOrder
    is_edited?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type ExtractedFieldMinOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    column_key?: SortOrder
    ai_value?: SortOrder
    value?: SortOrder
    confidence?: SortOrder
    page_number?: SortOrder
    source_label?: SortOrder
    mapping_uncertain?: SortOrder
    is_edited?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type ExtractedFieldSumOrderByAggregateInput = {
    confidence?: SortOrder
    page_number?: SortOrder
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type ExtractionRunCountOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    model?: SortOrder
    template_name?: SortOrder
    columns?: SortOrder
    result?: SortOrder
    input_tokens?: SortOrder
    output_tokens?: SortOrder
    created_at?: SortOrder
  }

  export type ExtractionRunAvgOrderByAggregateInput = {
    input_tokens?: SortOrder
    output_tokens?: SortOrder
  }

  export type ExtractionRunMaxOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    model?: SortOrder
    template_name?: SortOrder
    input_tokens?: SortOrder
    output_tokens?: SortOrder
    created_at?: SortOrder
  }

  export type ExtractionRunMinOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    model?: SortOrder
    template_name?: SortOrder
    input_tokens?: SortOrder
    output_tokens?: SortOrder
    created_at?: SortOrder
  }

  export type ExtractionRunSumOrderByAggregateInput = {
    input_tokens?: SortOrder
    output_tokens?: SortOrder
  }

  export type EnumFieldChangeSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.FieldChangeSource | EnumFieldChangeSourceFieldRefInput<$PrismaModel>
    in?: $Enums.FieldChangeSource[] | ListEnumFieldChangeSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.FieldChangeSource[] | ListEnumFieldChangeSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumFieldChangeSourceFilter<$PrismaModel> | $Enums.FieldChangeSource
  }

  export type FieldChangeCountOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    batch_id?: SortOrder
    user_id?: SortOrder
    column_key?: SortOrder
    column_name?: SortOrder
    old_value?: SortOrder
    new_value?: SortOrder
    source?: SortOrder
    created_at?: SortOrder
  }

  export type FieldChangeMaxOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    batch_id?: SortOrder
    user_id?: SortOrder
    column_key?: SortOrder
    column_name?: SortOrder
    old_value?: SortOrder
    new_value?: SortOrder
    source?: SortOrder
    created_at?: SortOrder
  }

  export type FieldChangeMinOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    batch_id?: SortOrder
    user_id?: SortOrder
    column_key?: SortOrder
    column_name?: SortOrder
    old_value?: SortOrder
    new_value?: SortOrder
    source?: SortOrder
    created_at?: SortOrder
  }

  export type EnumFieldChangeSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FieldChangeSource | EnumFieldChangeSourceFieldRefInput<$PrismaModel>
    in?: $Enums.FieldChangeSource[] | ListEnumFieldChangeSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.FieldChangeSource[] | ListEnumFieldChangeSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumFieldChangeSourceWithAggregatesFilter<$PrismaModel> | $Enums.FieldChangeSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumFieldChangeSourceFilter<$PrismaModel>
    _max?: NestedEnumFieldChangeSourceFilter<$PrismaModel>
  }

  export type ExportCountOrderByAggregateInput = {
    id?: SortOrder
    batch_id?: SortOrder
    user_id?: SortOrder
    file_name?: SortOrder
    record_count?: SortOrder
    columns?: SortOrder
    rows?: SortOrder
    date_format?: SortOrder
    created_at?: SortOrder
  }

  export type ExportAvgOrderByAggregateInput = {
    record_count?: SortOrder
  }

  export type ExportMaxOrderByAggregateInput = {
    id?: SortOrder
    batch_id?: SortOrder
    user_id?: SortOrder
    file_name?: SortOrder
    record_count?: SortOrder
    date_format?: SortOrder
    created_at?: SortOrder
  }

  export type ExportMinOrderByAggregateInput = {
    id?: SortOrder
    batch_id?: SortOrder
    user_id?: SortOrder
    file_name?: SortOrder
    record_count?: SortOrder
    date_format?: SortOrder
    created_at?: SortOrder
  }

  export type ExportSumOrderByAggregateInput = {
    record_count?: SortOrder
  }

  export type SessionCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type PasswordResetTokenCreateNestedManyWithoutUserInput = {
    create?: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput> | PasswordResetTokenCreateWithoutUserInput[] | PasswordResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutUserInput | PasswordResetTokenCreateOrConnectWithoutUserInput[]
    createMany?: PasswordResetTokenCreateManyUserInputEnvelope
    connect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
  }

  export type TemplateCreateNestedManyWithoutUserInput = {
    create?: XOR<TemplateCreateWithoutUserInput, TemplateUncheckedCreateWithoutUserInput> | TemplateCreateWithoutUserInput[] | TemplateUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TemplateCreateOrConnectWithoutUserInput | TemplateCreateOrConnectWithoutUserInput[]
    createMany?: TemplateCreateManyUserInputEnvelope
    connect?: TemplateWhereUniqueInput | TemplateWhereUniqueInput[]
  }

  export type BatchCreateNestedManyWithoutUserInput = {
    create?: XOR<BatchCreateWithoutUserInput, BatchUncheckedCreateWithoutUserInput> | BatchCreateWithoutUserInput[] | BatchUncheckedCreateWithoutUserInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutUserInput | BatchCreateOrConnectWithoutUserInput[]
    createMany?: BatchCreateManyUserInputEnvelope
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
  }

  export type DocumentCreateNestedManyWithoutUserInput = {
    create?: XOR<DocumentCreateWithoutUserInput, DocumentUncheckedCreateWithoutUserInput> | DocumentCreateWithoutUserInput[] | DocumentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutUserInput | DocumentCreateOrConnectWithoutUserInput[]
    createMany?: DocumentCreateManyUserInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type ExportCreateNestedManyWithoutUserInput = {
    create?: XOR<ExportCreateWithoutUserInput, ExportUncheckedCreateWithoutUserInput> | ExportCreateWithoutUserInput[] | ExportUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ExportCreateOrConnectWithoutUserInput | ExportCreateOrConnectWithoutUserInput[]
    createMany?: ExportCreateManyUserInputEnvelope
    connect?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
  }

  export type SessionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput> | PasswordResetTokenCreateWithoutUserInput[] | PasswordResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutUserInput | PasswordResetTokenCreateOrConnectWithoutUserInput[]
    createMany?: PasswordResetTokenCreateManyUserInputEnvelope
    connect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
  }

  export type TemplateUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<TemplateCreateWithoutUserInput, TemplateUncheckedCreateWithoutUserInput> | TemplateCreateWithoutUserInput[] | TemplateUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TemplateCreateOrConnectWithoutUserInput | TemplateCreateOrConnectWithoutUserInput[]
    createMany?: TemplateCreateManyUserInputEnvelope
    connect?: TemplateWhereUniqueInput | TemplateWhereUniqueInput[]
  }

  export type BatchUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<BatchCreateWithoutUserInput, BatchUncheckedCreateWithoutUserInput> | BatchCreateWithoutUserInput[] | BatchUncheckedCreateWithoutUserInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutUserInput | BatchCreateOrConnectWithoutUserInput[]
    createMany?: BatchCreateManyUserInputEnvelope
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
  }

  export type DocumentUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<DocumentCreateWithoutUserInput, DocumentUncheckedCreateWithoutUserInput> | DocumentCreateWithoutUserInput[] | DocumentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutUserInput | DocumentCreateOrConnectWithoutUserInput[]
    createMany?: DocumentCreateManyUserInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type ExportUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ExportCreateWithoutUserInput, ExportUncheckedCreateWithoutUserInput> | ExportCreateWithoutUserInput[] | ExportUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ExportCreateOrConnectWithoutUserInput | ExportCreateOrConnectWithoutUserInput[]
    createMany?: ExportCreateManyUserInputEnvelope
    connect?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumAuthRoleFieldUpdateOperationsInput = {
    set?: $Enums.AuthRole
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type SessionUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type PasswordResetTokenUpdateManyWithoutUserNestedInput = {
    create?: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput> | PasswordResetTokenCreateWithoutUserInput[] | PasswordResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutUserInput | PasswordResetTokenCreateOrConnectWithoutUserInput[]
    upsert?: PasswordResetTokenUpsertWithWhereUniqueWithoutUserInput | PasswordResetTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: PasswordResetTokenCreateManyUserInputEnvelope
    set?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    disconnect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    delete?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    connect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    update?: PasswordResetTokenUpdateWithWhereUniqueWithoutUserInput | PasswordResetTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: PasswordResetTokenUpdateManyWithWhereWithoutUserInput | PasswordResetTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: PasswordResetTokenScalarWhereInput | PasswordResetTokenScalarWhereInput[]
  }

  export type TemplateUpdateManyWithoutUserNestedInput = {
    create?: XOR<TemplateCreateWithoutUserInput, TemplateUncheckedCreateWithoutUserInput> | TemplateCreateWithoutUserInput[] | TemplateUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TemplateCreateOrConnectWithoutUserInput | TemplateCreateOrConnectWithoutUserInput[]
    upsert?: TemplateUpsertWithWhereUniqueWithoutUserInput | TemplateUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TemplateCreateManyUserInputEnvelope
    set?: TemplateWhereUniqueInput | TemplateWhereUniqueInput[]
    disconnect?: TemplateWhereUniqueInput | TemplateWhereUniqueInput[]
    delete?: TemplateWhereUniqueInput | TemplateWhereUniqueInput[]
    connect?: TemplateWhereUniqueInput | TemplateWhereUniqueInput[]
    update?: TemplateUpdateWithWhereUniqueWithoutUserInput | TemplateUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TemplateUpdateManyWithWhereWithoutUserInput | TemplateUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TemplateScalarWhereInput | TemplateScalarWhereInput[]
  }

  export type BatchUpdateManyWithoutUserNestedInput = {
    create?: XOR<BatchCreateWithoutUserInput, BatchUncheckedCreateWithoutUserInput> | BatchCreateWithoutUserInput[] | BatchUncheckedCreateWithoutUserInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutUserInput | BatchCreateOrConnectWithoutUserInput[]
    upsert?: BatchUpsertWithWhereUniqueWithoutUserInput | BatchUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: BatchCreateManyUserInputEnvelope
    set?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    disconnect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    delete?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    update?: BatchUpdateWithWhereUniqueWithoutUserInput | BatchUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: BatchUpdateManyWithWhereWithoutUserInput | BatchUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: BatchScalarWhereInput | BatchScalarWhereInput[]
  }

  export type DocumentUpdateManyWithoutUserNestedInput = {
    create?: XOR<DocumentCreateWithoutUserInput, DocumentUncheckedCreateWithoutUserInput> | DocumentCreateWithoutUserInput[] | DocumentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutUserInput | DocumentCreateOrConnectWithoutUserInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutUserInput | DocumentUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: DocumentCreateManyUserInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutUserInput | DocumentUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutUserInput | DocumentUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type ExportUpdateManyWithoutUserNestedInput = {
    create?: XOR<ExportCreateWithoutUserInput, ExportUncheckedCreateWithoutUserInput> | ExportCreateWithoutUserInput[] | ExportUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ExportCreateOrConnectWithoutUserInput | ExportCreateOrConnectWithoutUserInput[]
    upsert?: ExportUpsertWithWhereUniqueWithoutUserInput | ExportUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ExportCreateManyUserInputEnvelope
    set?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    disconnect?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    delete?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    connect?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    update?: ExportUpdateWithWhereUniqueWithoutUserInput | ExportUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ExportUpdateManyWithWhereWithoutUserInput | ExportUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ExportScalarWhereInput | ExportScalarWhereInput[]
  }

  export type SessionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput> | PasswordResetTokenCreateWithoutUserInput[] | PasswordResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutUserInput | PasswordResetTokenCreateOrConnectWithoutUserInput[]
    upsert?: PasswordResetTokenUpsertWithWhereUniqueWithoutUserInput | PasswordResetTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: PasswordResetTokenCreateManyUserInputEnvelope
    set?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    disconnect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    delete?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    connect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    update?: PasswordResetTokenUpdateWithWhereUniqueWithoutUserInput | PasswordResetTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: PasswordResetTokenUpdateManyWithWhereWithoutUserInput | PasswordResetTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: PasswordResetTokenScalarWhereInput | PasswordResetTokenScalarWhereInput[]
  }

  export type TemplateUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<TemplateCreateWithoutUserInput, TemplateUncheckedCreateWithoutUserInput> | TemplateCreateWithoutUserInput[] | TemplateUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TemplateCreateOrConnectWithoutUserInput | TemplateCreateOrConnectWithoutUserInput[]
    upsert?: TemplateUpsertWithWhereUniqueWithoutUserInput | TemplateUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TemplateCreateManyUserInputEnvelope
    set?: TemplateWhereUniqueInput | TemplateWhereUniqueInput[]
    disconnect?: TemplateWhereUniqueInput | TemplateWhereUniqueInput[]
    delete?: TemplateWhereUniqueInput | TemplateWhereUniqueInput[]
    connect?: TemplateWhereUniqueInput | TemplateWhereUniqueInput[]
    update?: TemplateUpdateWithWhereUniqueWithoutUserInput | TemplateUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TemplateUpdateManyWithWhereWithoutUserInput | TemplateUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TemplateScalarWhereInput | TemplateScalarWhereInput[]
  }

  export type BatchUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<BatchCreateWithoutUserInput, BatchUncheckedCreateWithoutUserInput> | BatchCreateWithoutUserInput[] | BatchUncheckedCreateWithoutUserInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutUserInput | BatchCreateOrConnectWithoutUserInput[]
    upsert?: BatchUpsertWithWhereUniqueWithoutUserInput | BatchUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: BatchCreateManyUserInputEnvelope
    set?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    disconnect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    delete?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    update?: BatchUpdateWithWhereUniqueWithoutUserInput | BatchUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: BatchUpdateManyWithWhereWithoutUserInput | BatchUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: BatchScalarWhereInput | BatchScalarWhereInput[]
  }

  export type DocumentUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<DocumentCreateWithoutUserInput, DocumentUncheckedCreateWithoutUserInput> | DocumentCreateWithoutUserInput[] | DocumentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutUserInput | DocumentCreateOrConnectWithoutUserInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutUserInput | DocumentUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: DocumentCreateManyUserInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutUserInput | DocumentUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutUserInput | DocumentUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type ExportUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ExportCreateWithoutUserInput, ExportUncheckedCreateWithoutUserInput> | ExportCreateWithoutUserInput[] | ExportUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ExportCreateOrConnectWithoutUserInput | ExportCreateOrConnectWithoutUserInput[]
    upsert?: ExportUpsertWithWhereUniqueWithoutUserInput | ExportUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ExportCreateManyUserInputEnvelope
    set?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    disconnect?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    delete?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    connect?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    update?: ExportUpdateWithWhereUniqueWithoutUserInput | ExportUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ExportUpdateManyWithWhereWithoutUserInput | ExportUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ExportScalarWhereInput | ExportScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutSessionsInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    connect?: UserWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UserUpdateOneRequiredWithoutSessionsNestedInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    upsert?: UserUpsertWithoutSessionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSessionsInput, UserUpdateWithoutSessionsInput>, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type UserCreateNestedOneWithoutPassword_reset_tokensInput = {
    create?: XOR<UserCreateWithoutPassword_reset_tokensInput, UserUncheckedCreateWithoutPassword_reset_tokensInput>
    connectOrCreate?: UserCreateOrConnectWithoutPassword_reset_tokensInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutPassword_reset_tokensNestedInput = {
    create?: XOR<UserCreateWithoutPassword_reset_tokensInput, UserUncheckedCreateWithoutPassword_reset_tokensInput>
    connectOrCreate?: UserCreateOrConnectWithoutPassword_reset_tokensInput
    upsert?: UserUpsertWithoutPassword_reset_tokensInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutPassword_reset_tokensInput, UserUpdateWithoutPassword_reset_tokensInput>, UserUncheckedUpdateWithoutPassword_reset_tokensInput>
  }

  export type UserCreateNestedOneWithoutTemplatesInput = {
    create?: XOR<UserCreateWithoutTemplatesInput, UserUncheckedCreateWithoutTemplatesInput>
    connectOrCreate?: UserCreateOrConnectWithoutTemplatesInput
    connect?: UserWhereUniqueInput
  }

  export type TemplateColumnCreateNestedManyWithoutTemplateInput = {
    create?: XOR<TemplateColumnCreateWithoutTemplateInput, TemplateColumnUncheckedCreateWithoutTemplateInput> | TemplateColumnCreateWithoutTemplateInput[] | TemplateColumnUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: TemplateColumnCreateOrConnectWithoutTemplateInput | TemplateColumnCreateOrConnectWithoutTemplateInput[]
    createMany?: TemplateColumnCreateManyTemplateInputEnvelope
    connect?: TemplateColumnWhereUniqueInput | TemplateColumnWhereUniqueInput[]
  }

  export type BatchCreateNestedManyWithoutTemplateInput = {
    create?: XOR<BatchCreateWithoutTemplateInput, BatchUncheckedCreateWithoutTemplateInput> | BatchCreateWithoutTemplateInput[] | BatchUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutTemplateInput | BatchCreateOrConnectWithoutTemplateInput[]
    createMany?: BatchCreateManyTemplateInputEnvelope
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
  }

  export type TemplateColumnUncheckedCreateNestedManyWithoutTemplateInput = {
    create?: XOR<TemplateColumnCreateWithoutTemplateInput, TemplateColumnUncheckedCreateWithoutTemplateInput> | TemplateColumnCreateWithoutTemplateInput[] | TemplateColumnUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: TemplateColumnCreateOrConnectWithoutTemplateInput | TemplateColumnCreateOrConnectWithoutTemplateInput[]
    createMany?: TemplateColumnCreateManyTemplateInputEnvelope
    connect?: TemplateColumnWhereUniqueInput | TemplateColumnWhereUniqueInput[]
  }

  export type BatchUncheckedCreateNestedManyWithoutTemplateInput = {
    create?: XOR<BatchCreateWithoutTemplateInput, BatchUncheckedCreateWithoutTemplateInput> | BatchCreateWithoutTemplateInput[] | BatchUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutTemplateInput | BatchCreateOrConnectWithoutTemplateInput[]
    createMany?: BatchCreateManyTemplateInputEnvelope
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumDateFormatFieldUpdateOperationsInput = {
    set?: $Enums.DateFormat
  }

  export type UserUpdateOneRequiredWithoutTemplatesNestedInput = {
    create?: XOR<UserCreateWithoutTemplatesInput, UserUncheckedCreateWithoutTemplatesInput>
    connectOrCreate?: UserCreateOrConnectWithoutTemplatesInput
    upsert?: UserUpsertWithoutTemplatesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutTemplatesInput, UserUpdateWithoutTemplatesInput>, UserUncheckedUpdateWithoutTemplatesInput>
  }

  export type TemplateColumnUpdateManyWithoutTemplateNestedInput = {
    create?: XOR<TemplateColumnCreateWithoutTemplateInput, TemplateColumnUncheckedCreateWithoutTemplateInput> | TemplateColumnCreateWithoutTemplateInput[] | TemplateColumnUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: TemplateColumnCreateOrConnectWithoutTemplateInput | TemplateColumnCreateOrConnectWithoutTemplateInput[]
    upsert?: TemplateColumnUpsertWithWhereUniqueWithoutTemplateInput | TemplateColumnUpsertWithWhereUniqueWithoutTemplateInput[]
    createMany?: TemplateColumnCreateManyTemplateInputEnvelope
    set?: TemplateColumnWhereUniqueInput | TemplateColumnWhereUniqueInput[]
    disconnect?: TemplateColumnWhereUniqueInput | TemplateColumnWhereUniqueInput[]
    delete?: TemplateColumnWhereUniqueInput | TemplateColumnWhereUniqueInput[]
    connect?: TemplateColumnWhereUniqueInput | TemplateColumnWhereUniqueInput[]
    update?: TemplateColumnUpdateWithWhereUniqueWithoutTemplateInput | TemplateColumnUpdateWithWhereUniqueWithoutTemplateInput[]
    updateMany?: TemplateColumnUpdateManyWithWhereWithoutTemplateInput | TemplateColumnUpdateManyWithWhereWithoutTemplateInput[]
    deleteMany?: TemplateColumnScalarWhereInput | TemplateColumnScalarWhereInput[]
  }

  export type BatchUpdateManyWithoutTemplateNestedInput = {
    create?: XOR<BatchCreateWithoutTemplateInput, BatchUncheckedCreateWithoutTemplateInput> | BatchCreateWithoutTemplateInput[] | BatchUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutTemplateInput | BatchCreateOrConnectWithoutTemplateInput[]
    upsert?: BatchUpsertWithWhereUniqueWithoutTemplateInput | BatchUpsertWithWhereUniqueWithoutTemplateInput[]
    createMany?: BatchCreateManyTemplateInputEnvelope
    set?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    disconnect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    delete?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    update?: BatchUpdateWithWhereUniqueWithoutTemplateInput | BatchUpdateWithWhereUniqueWithoutTemplateInput[]
    updateMany?: BatchUpdateManyWithWhereWithoutTemplateInput | BatchUpdateManyWithWhereWithoutTemplateInput[]
    deleteMany?: BatchScalarWhereInput | BatchScalarWhereInput[]
  }

  export type TemplateColumnUncheckedUpdateManyWithoutTemplateNestedInput = {
    create?: XOR<TemplateColumnCreateWithoutTemplateInput, TemplateColumnUncheckedCreateWithoutTemplateInput> | TemplateColumnCreateWithoutTemplateInput[] | TemplateColumnUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: TemplateColumnCreateOrConnectWithoutTemplateInput | TemplateColumnCreateOrConnectWithoutTemplateInput[]
    upsert?: TemplateColumnUpsertWithWhereUniqueWithoutTemplateInput | TemplateColumnUpsertWithWhereUniqueWithoutTemplateInput[]
    createMany?: TemplateColumnCreateManyTemplateInputEnvelope
    set?: TemplateColumnWhereUniqueInput | TemplateColumnWhereUniqueInput[]
    disconnect?: TemplateColumnWhereUniqueInput | TemplateColumnWhereUniqueInput[]
    delete?: TemplateColumnWhereUniqueInput | TemplateColumnWhereUniqueInput[]
    connect?: TemplateColumnWhereUniqueInput | TemplateColumnWhereUniqueInput[]
    update?: TemplateColumnUpdateWithWhereUniqueWithoutTemplateInput | TemplateColumnUpdateWithWhereUniqueWithoutTemplateInput[]
    updateMany?: TemplateColumnUpdateManyWithWhereWithoutTemplateInput | TemplateColumnUpdateManyWithWhereWithoutTemplateInput[]
    deleteMany?: TemplateColumnScalarWhereInput | TemplateColumnScalarWhereInput[]
  }

  export type BatchUncheckedUpdateManyWithoutTemplateNestedInput = {
    create?: XOR<BatchCreateWithoutTemplateInput, BatchUncheckedCreateWithoutTemplateInput> | BatchCreateWithoutTemplateInput[] | BatchUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutTemplateInput | BatchCreateOrConnectWithoutTemplateInput[]
    upsert?: BatchUpsertWithWhereUniqueWithoutTemplateInput | BatchUpsertWithWhereUniqueWithoutTemplateInput[]
    createMany?: BatchCreateManyTemplateInputEnvelope
    set?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    disconnect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    delete?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    update?: BatchUpdateWithWhereUniqueWithoutTemplateInput | BatchUpdateWithWhereUniqueWithoutTemplateInput[]
    updateMany?: BatchUpdateManyWithWhereWithoutTemplateInput | BatchUpdateManyWithWhereWithoutTemplateInput[]
    deleteMany?: BatchScalarWhereInput | BatchScalarWhereInput[]
  }

  export type TemplateCreateNestedOneWithoutColumnsInput = {
    create?: XOR<TemplateCreateWithoutColumnsInput, TemplateUncheckedCreateWithoutColumnsInput>
    connectOrCreate?: TemplateCreateOrConnectWithoutColumnsInput
    connect?: TemplateWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumColumnTypeFieldUpdateOperationsInput = {
    set?: $Enums.ColumnType
  }

  export type EnumColumnSemanticFieldUpdateOperationsInput = {
    set?: $Enums.ColumnSemantic
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type TemplateUpdateOneRequiredWithoutColumnsNestedInput = {
    create?: XOR<TemplateCreateWithoutColumnsInput, TemplateUncheckedCreateWithoutColumnsInput>
    connectOrCreate?: TemplateCreateOrConnectWithoutColumnsInput
    upsert?: TemplateUpsertWithoutColumnsInput
    connect?: TemplateWhereUniqueInput
    update?: XOR<XOR<TemplateUpdateToOneWithWhereWithoutColumnsInput, TemplateUpdateWithoutColumnsInput>, TemplateUncheckedUpdateWithoutColumnsInput>
  }

  export type UserCreateNestedOneWithoutBatchesInput = {
    create?: XOR<UserCreateWithoutBatchesInput, UserUncheckedCreateWithoutBatchesInput>
    connectOrCreate?: UserCreateOrConnectWithoutBatchesInput
    connect?: UserWhereUniqueInput
  }

  export type TemplateCreateNestedOneWithoutBatchesInput = {
    create?: XOR<TemplateCreateWithoutBatchesInput, TemplateUncheckedCreateWithoutBatchesInput>
    connectOrCreate?: TemplateCreateOrConnectWithoutBatchesInput
    connect?: TemplateWhereUniqueInput
  }

  export type DocumentCreateNestedManyWithoutBatchInput = {
    create?: XOR<DocumentCreateWithoutBatchInput, DocumentUncheckedCreateWithoutBatchInput> | DocumentCreateWithoutBatchInput[] | DocumentUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutBatchInput | DocumentCreateOrConnectWithoutBatchInput[]
    createMany?: DocumentCreateManyBatchInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type ExportCreateNestedManyWithoutBatchInput = {
    create?: XOR<ExportCreateWithoutBatchInput, ExportUncheckedCreateWithoutBatchInput> | ExportCreateWithoutBatchInput[] | ExportUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: ExportCreateOrConnectWithoutBatchInput | ExportCreateOrConnectWithoutBatchInput[]
    createMany?: ExportCreateManyBatchInputEnvelope
    connect?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
  }

  export type DocumentUncheckedCreateNestedManyWithoutBatchInput = {
    create?: XOR<DocumentCreateWithoutBatchInput, DocumentUncheckedCreateWithoutBatchInput> | DocumentCreateWithoutBatchInput[] | DocumentUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutBatchInput | DocumentCreateOrConnectWithoutBatchInput[]
    createMany?: DocumentCreateManyBatchInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type ExportUncheckedCreateNestedManyWithoutBatchInput = {
    create?: XOR<ExportCreateWithoutBatchInput, ExportUncheckedCreateWithoutBatchInput> | ExportCreateWithoutBatchInput[] | ExportUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: ExportCreateOrConnectWithoutBatchInput | ExportCreateOrConnectWithoutBatchInput[]
    createMany?: ExportCreateManyBatchInputEnvelope
    connect?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
  }

  export type UserUpdateOneRequiredWithoutBatchesNestedInput = {
    create?: XOR<UserCreateWithoutBatchesInput, UserUncheckedCreateWithoutBatchesInput>
    connectOrCreate?: UserCreateOrConnectWithoutBatchesInput
    upsert?: UserUpsertWithoutBatchesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutBatchesInput, UserUpdateWithoutBatchesInput>, UserUncheckedUpdateWithoutBatchesInput>
  }

  export type TemplateUpdateOneWithoutBatchesNestedInput = {
    create?: XOR<TemplateCreateWithoutBatchesInput, TemplateUncheckedCreateWithoutBatchesInput>
    connectOrCreate?: TemplateCreateOrConnectWithoutBatchesInput
    upsert?: TemplateUpsertWithoutBatchesInput
    disconnect?: TemplateWhereInput | boolean
    delete?: TemplateWhereInput | boolean
    connect?: TemplateWhereUniqueInput
    update?: XOR<XOR<TemplateUpdateToOneWithWhereWithoutBatchesInput, TemplateUpdateWithoutBatchesInput>, TemplateUncheckedUpdateWithoutBatchesInput>
  }

  export type DocumentUpdateManyWithoutBatchNestedInput = {
    create?: XOR<DocumentCreateWithoutBatchInput, DocumentUncheckedCreateWithoutBatchInput> | DocumentCreateWithoutBatchInput[] | DocumentUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutBatchInput | DocumentCreateOrConnectWithoutBatchInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutBatchInput | DocumentUpsertWithWhereUniqueWithoutBatchInput[]
    createMany?: DocumentCreateManyBatchInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutBatchInput | DocumentUpdateWithWhereUniqueWithoutBatchInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutBatchInput | DocumentUpdateManyWithWhereWithoutBatchInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type ExportUpdateManyWithoutBatchNestedInput = {
    create?: XOR<ExportCreateWithoutBatchInput, ExportUncheckedCreateWithoutBatchInput> | ExportCreateWithoutBatchInput[] | ExportUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: ExportCreateOrConnectWithoutBatchInput | ExportCreateOrConnectWithoutBatchInput[]
    upsert?: ExportUpsertWithWhereUniqueWithoutBatchInput | ExportUpsertWithWhereUniqueWithoutBatchInput[]
    createMany?: ExportCreateManyBatchInputEnvelope
    set?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    disconnect?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    delete?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    connect?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    update?: ExportUpdateWithWhereUniqueWithoutBatchInput | ExportUpdateWithWhereUniqueWithoutBatchInput[]
    updateMany?: ExportUpdateManyWithWhereWithoutBatchInput | ExportUpdateManyWithWhereWithoutBatchInput[]
    deleteMany?: ExportScalarWhereInput | ExportScalarWhereInput[]
  }

  export type DocumentUncheckedUpdateManyWithoutBatchNestedInput = {
    create?: XOR<DocumentCreateWithoutBatchInput, DocumentUncheckedCreateWithoutBatchInput> | DocumentCreateWithoutBatchInput[] | DocumentUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutBatchInput | DocumentCreateOrConnectWithoutBatchInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutBatchInput | DocumentUpsertWithWhereUniqueWithoutBatchInput[]
    createMany?: DocumentCreateManyBatchInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutBatchInput | DocumentUpdateWithWhereUniqueWithoutBatchInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutBatchInput | DocumentUpdateManyWithWhereWithoutBatchInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type ExportUncheckedUpdateManyWithoutBatchNestedInput = {
    create?: XOR<ExportCreateWithoutBatchInput, ExportUncheckedCreateWithoutBatchInput> | ExportCreateWithoutBatchInput[] | ExportUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: ExportCreateOrConnectWithoutBatchInput | ExportCreateOrConnectWithoutBatchInput[]
    upsert?: ExportUpsertWithWhereUniqueWithoutBatchInput | ExportUpsertWithWhereUniqueWithoutBatchInput[]
    createMany?: ExportCreateManyBatchInputEnvelope
    set?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    disconnect?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    delete?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    connect?: ExportWhereUniqueInput | ExportWhereUniqueInput[]
    update?: ExportUpdateWithWhereUniqueWithoutBatchInput | ExportUpdateWithWhereUniqueWithoutBatchInput[]
    updateMany?: ExportUpdateManyWithWhereWithoutBatchInput | ExportUpdateManyWithWhereWithoutBatchInput[]
    deleteMany?: ExportScalarWhereInput | ExportScalarWhereInput[]
  }

  export type BatchCreateNestedOneWithoutDocumentsInput = {
    create?: XOR<BatchCreateWithoutDocumentsInput, BatchUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: BatchCreateOrConnectWithoutDocumentsInput
    connect?: BatchWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutDocumentsInput = {
    create?: XOR<UserCreateWithoutDocumentsInput, UserUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutDocumentsInput
    connect?: UserWhereUniqueInput
  }

  export type DocumentPageCreateNestedManyWithoutDocumentInput = {
    create?: XOR<DocumentPageCreateWithoutDocumentInput, DocumentPageUncheckedCreateWithoutDocumentInput> | DocumentPageCreateWithoutDocumentInput[] | DocumentPageUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: DocumentPageCreateOrConnectWithoutDocumentInput | DocumentPageCreateOrConnectWithoutDocumentInput[]
    createMany?: DocumentPageCreateManyDocumentInputEnvelope
    connect?: DocumentPageWhereUniqueInput | DocumentPageWhereUniqueInput[]
  }

  export type ExtractedFieldCreateNestedManyWithoutDocumentInput = {
    create?: XOR<ExtractedFieldCreateWithoutDocumentInput, ExtractedFieldUncheckedCreateWithoutDocumentInput> | ExtractedFieldCreateWithoutDocumentInput[] | ExtractedFieldUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: ExtractedFieldCreateOrConnectWithoutDocumentInput | ExtractedFieldCreateOrConnectWithoutDocumentInput[]
    createMany?: ExtractedFieldCreateManyDocumentInputEnvelope
    connect?: ExtractedFieldWhereUniqueInput | ExtractedFieldWhereUniqueInput[]
  }

  export type ExtractionRunCreateNestedManyWithoutDocumentInput = {
    create?: XOR<ExtractionRunCreateWithoutDocumentInput, ExtractionRunUncheckedCreateWithoutDocumentInput> | ExtractionRunCreateWithoutDocumentInput[] | ExtractionRunUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: ExtractionRunCreateOrConnectWithoutDocumentInput | ExtractionRunCreateOrConnectWithoutDocumentInput[]
    createMany?: ExtractionRunCreateManyDocumentInputEnvelope
    connect?: ExtractionRunWhereUniqueInput | ExtractionRunWhereUniqueInput[]
  }

  export type FieldChangeCreateNestedManyWithoutDocumentInput = {
    create?: XOR<FieldChangeCreateWithoutDocumentInput, FieldChangeUncheckedCreateWithoutDocumentInput> | FieldChangeCreateWithoutDocumentInput[] | FieldChangeUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: FieldChangeCreateOrConnectWithoutDocumentInput | FieldChangeCreateOrConnectWithoutDocumentInput[]
    createMany?: FieldChangeCreateManyDocumentInputEnvelope
    connect?: FieldChangeWhereUniqueInput | FieldChangeWhereUniqueInput[]
  }

  export type DocumentPageUncheckedCreateNestedManyWithoutDocumentInput = {
    create?: XOR<DocumentPageCreateWithoutDocumentInput, DocumentPageUncheckedCreateWithoutDocumentInput> | DocumentPageCreateWithoutDocumentInput[] | DocumentPageUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: DocumentPageCreateOrConnectWithoutDocumentInput | DocumentPageCreateOrConnectWithoutDocumentInput[]
    createMany?: DocumentPageCreateManyDocumentInputEnvelope
    connect?: DocumentPageWhereUniqueInput | DocumentPageWhereUniqueInput[]
  }

  export type ExtractedFieldUncheckedCreateNestedManyWithoutDocumentInput = {
    create?: XOR<ExtractedFieldCreateWithoutDocumentInput, ExtractedFieldUncheckedCreateWithoutDocumentInput> | ExtractedFieldCreateWithoutDocumentInput[] | ExtractedFieldUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: ExtractedFieldCreateOrConnectWithoutDocumentInput | ExtractedFieldCreateOrConnectWithoutDocumentInput[]
    createMany?: ExtractedFieldCreateManyDocumentInputEnvelope
    connect?: ExtractedFieldWhereUniqueInput | ExtractedFieldWhereUniqueInput[]
  }

  export type ExtractionRunUncheckedCreateNestedManyWithoutDocumentInput = {
    create?: XOR<ExtractionRunCreateWithoutDocumentInput, ExtractionRunUncheckedCreateWithoutDocumentInput> | ExtractionRunCreateWithoutDocumentInput[] | ExtractionRunUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: ExtractionRunCreateOrConnectWithoutDocumentInput | ExtractionRunCreateOrConnectWithoutDocumentInput[]
    createMany?: ExtractionRunCreateManyDocumentInputEnvelope
    connect?: ExtractionRunWhereUniqueInput | ExtractionRunWhereUniqueInput[]
  }

  export type FieldChangeUncheckedCreateNestedManyWithoutDocumentInput = {
    create?: XOR<FieldChangeCreateWithoutDocumentInput, FieldChangeUncheckedCreateWithoutDocumentInput> | FieldChangeCreateWithoutDocumentInput[] | FieldChangeUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: FieldChangeCreateOrConnectWithoutDocumentInput | FieldChangeCreateOrConnectWithoutDocumentInput[]
    createMany?: FieldChangeCreateManyDocumentInputEnvelope
    connect?: FieldChangeWhereUniqueInput | FieldChangeWhereUniqueInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumDocumentStatusFieldUpdateOperationsInput = {
    set?: $Enums.DocumentStatus
  }

  export type BatchUpdateOneRequiredWithoutDocumentsNestedInput = {
    create?: XOR<BatchCreateWithoutDocumentsInput, BatchUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: BatchCreateOrConnectWithoutDocumentsInput
    upsert?: BatchUpsertWithoutDocumentsInput
    connect?: BatchWhereUniqueInput
    update?: XOR<XOR<BatchUpdateToOneWithWhereWithoutDocumentsInput, BatchUpdateWithoutDocumentsInput>, BatchUncheckedUpdateWithoutDocumentsInput>
  }

  export type UserUpdateOneRequiredWithoutDocumentsNestedInput = {
    create?: XOR<UserCreateWithoutDocumentsInput, UserUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutDocumentsInput
    upsert?: UserUpsertWithoutDocumentsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutDocumentsInput, UserUpdateWithoutDocumentsInput>, UserUncheckedUpdateWithoutDocumentsInput>
  }

  export type DocumentPageUpdateManyWithoutDocumentNestedInput = {
    create?: XOR<DocumentPageCreateWithoutDocumentInput, DocumentPageUncheckedCreateWithoutDocumentInput> | DocumentPageCreateWithoutDocumentInput[] | DocumentPageUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: DocumentPageCreateOrConnectWithoutDocumentInput | DocumentPageCreateOrConnectWithoutDocumentInput[]
    upsert?: DocumentPageUpsertWithWhereUniqueWithoutDocumentInput | DocumentPageUpsertWithWhereUniqueWithoutDocumentInput[]
    createMany?: DocumentPageCreateManyDocumentInputEnvelope
    set?: DocumentPageWhereUniqueInput | DocumentPageWhereUniqueInput[]
    disconnect?: DocumentPageWhereUniqueInput | DocumentPageWhereUniqueInput[]
    delete?: DocumentPageWhereUniqueInput | DocumentPageWhereUniqueInput[]
    connect?: DocumentPageWhereUniqueInput | DocumentPageWhereUniqueInput[]
    update?: DocumentPageUpdateWithWhereUniqueWithoutDocumentInput | DocumentPageUpdateWithWhereUniqueWithoutDocumentInput[]
    updateMany?: DocumentPageUpdateManyWithWhereWithoutDocumentInput | DocumentPageUpdateManyWithWhereWithoutDocumentInput[]
    deleteMany?: DocumentPageScalarWhereInput | DocumentPageScalarWhereInput[]
  }

  export type ExtractedFieldUpdateManyWithoutDocumentNestedInput = {
    create?: XOR<ExtractedFieldCreateWithoutDocumentInput, ExtractedFieldUncheckedCreateWithoutDocumentInput> | ExtractedFieldCreateWithoutDocumentInput[] | ExtractedFieldUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: ExtractedFieldCreateOrConnectWithoutDocumentInput | ExtractedFieldCreateOrConnectWithoutDocumentInput[]
    upsert?: ExtractedFieldUpsertWithWhereUniqueWithoutDocumentInput | ExtractedFieldUpsertWithWhereUniqueWithoutDocumentInput[]
    createMany?: ExtractedFieldCreateManyDocumentInputEnvelope
    set?: ExtractedFieldWhereUniqueInput | ExtractedFieldWhereUniqueInput[]
    disconnect?: ExtractedFieldWhereUniqueInput | ExtractedFieldWhereUniqueInput[]
    delete?: ExtractedFieldWhereUniqueInput | ExtractedFieldWhereUniqueInput[]
    connect?: ExtractedFieldWhereUniqueInput | ExtractedFieldWhereUniqueInput[]
    update?: ExtractedFieldUpdateWithWhereUniqueWithoutDocumentInput | ExtractedFieldUpdateWithWhereUniqueWithoutDocumentInput[]
    updateMany?: ExtractedFieldUpdateManyWithWhereWithoutDocumentInput | ExtractedFieldUpdateManyWithWhereWithoutDocumentInput[]
    deleteMany?: ExtractedFieldScalarWhereInput | ExtractedFieldScalarWhereInput[]
  }

  export type ExtractionRunUpdateManyWithoutDocumentNestedInput = {
    create?: XOR<ExtractionRunCreateWithoutDocumentInput, ExtractionRunUncheckedCreateWithoutDocumentInput> | ExtractionRunCreateWithoutDocumentInput[] | ExtractionRunUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: ExtractionRunCreateOrConnectWithoutDocumentInput | ExtractionRunCreateOrConnectWithoutDocumentInput[]
    upsert?: ExtractionRunUpsertWithWhereUniqueWithoutDocumentInput | ExtractionRunUpsertWithWhereUniqueWithoutDocumentInput[]
    createMany?: ExtractionRunCreateManyDocumentInputEnvelope
    set?: ExtractionRunWhereUniqueInput | ExtractionRunWhereUniqueInput[]
    disconnect?: ExtractionRunWhereUniqueInput | ExtractionRunWhereUniqueInput[]
    delete?: ExtractionRunWhereUniqueInput | ExtractionRunWhereUniqueInput[]
    connect?: ExtractionRunWhereUniqueInput | ExtractionRunWhereUniqueInput[]
    update?: ExtractionRunUpdateWithWhereUniqueWithoutDocumentInput | ExtractionRunUpdateWithWhereUniqueWithoutDocumentInput[]
    updateMany?: ExtractionRunUpdateManyWithWhereWithoutDocumentInput | ExtractionRunUpdateManyWithWhereWithoutDocumentInput[]
    deleteMany?: ExtractionRunScalarWhereInput | ExtractionRunScalarWhereInput[]
  }

  export type FieldChangeUpdateManyWithoutDocumentNestedInput = {
    create?: XOR<FieldChangeCreateWithoutDocumentInput, FieldChangeUncheckedCreateWithoutDocumentInput> | FieldChangeCreateWithoutDocumentInput[] | FieldChangeUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: FieldChangeCreateOrConnectWithoutDocumentInput | FieldChangeCreateOrConnectWithoutDocumentInput[]
    upsert?: FieldChangeUpsertWithWhereUniqueWithoutDocumentInput | FieldChangeUpsertWithWhereUniqueWithoutDocumentInput[]
    createMany?: FieldChangeCreateManyDocumentInputEnvelope
    set?: FieldChangeWhereUniqueInput | FieldChangeWhereUniqueInput[]
    disconnect?: FieldChangeWhereUniqueInput | FieldChangeWhereUniqueInput[]
    delete?: FieldChangeWhereUniqueInput | FieldChangeWhereUniqueInput[]
    connect?: FieldChangeWhereUniqueInput | FieldChangeWhereUniqueInput[]
    update?: FieldChangeUpdateWithWhereUniqueWithoutDocumentInput | FieldChangeUpdateWithWhereUniqueWithoutDocumentInput[]
    updateMany?: FieldChangeUpdateManyWithWhereWithoutDocumentInput | FieldChangeUpdateManyWithWhereWithoutDocumentInput[]
    deleteMany?: FieldChangeScalarWhereInput | FieldChangeScalarWhereInput[]
  }

  export type DocumentPageUncheckedUpdateManyWithoutDocumentNestedInput = {
    create?: XOR<DocumentPageCreateWithoutDocumentInput, DocumentPageUncheckedCreateWithoutDocumentInput> | DocumentPageCreateWithoutDocumentInput[] | DocumentPageUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: DocumentPageCreateOrConnectWithoutDocumentInput | DocumentPageCreateOrConnectWithoutDocumentInput[]
    upsert?: DocumentPageUpsertWithWhereUniqueWithoutDocumentInput | DocumentPageUpsertWithWhereUniqueWithoutDocumentInput[]
    createMany?: DocumentPageCreateManyDocumentInputEnvelope
    set?: DocumentPageWhereUniqueInput | DocumentPageWhereUniqueInput[]
    disconnect?: DocumentPageWhereUniqueInput | DocumentPageWhereUniqueInput[]
    delete?: DocumentPageWhereUniqueInput | DocumentPageWhereUniqueInput[]
    connect?: DocumentPageWhereUniqueInput | DocumentPageWhereUniqueInput[]
    update?: DocumentPageUpdateWithWhereUniqueWithoutDocumentInput | DocumentPageUpdateWithWhereUniqueWithoutDocumentInput[]
    updateMany?: DocumentPageUpdateManyWithWhereWithoutDocumentInput | DocumentPageUpdateManyWithWhereWithoutDocumentInput[]
    deleteMany?: DocumentPageScalarWhereInput | DocumentPageScalarWhereInput[]
  }

  export type ExtractedFieldUncheckedUpdateManyWithoutDocumentNestedInput = {
    create?: XOR<ExtractedFieldCreateWithoutDocumentInput, ExtractedFieldUncheckedCreateWithoutDocumentInput> | ExtractedFieldCreateWithoutDocumentInput[] | ExtractedFieldUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: ExtractedFieldCreateOrConnectWithoutDocumentInput | ExtractedFieldCreateOrConnectWithoutDocumentInput[]
    upsert?: ExtractedFieldUpsertWithWhereUniqueWithoutDocumentInput | ExtractedFieldUpsertWithWhereUniqueWithoutDocumentInput[]
    createMany?: ExtractedFieldCreateManyDocumentInputEnvelope
    set?: ExtractedFieldWhereUniqueInput | ExtractedFieldWhereUniqueInput[]
    disconnect?: ExtractedFieldWhereUniqueInput | ExtractedFieldWhereUniqueInput[]
    delete?: ExtractedFieldWhereUniqueInput | ExtractedFieldWhereUniqueInput[]
    connect?: ExtractedFieldWhereUniqueInput | ExtractedFieldWhereUniqueInput[]
    update?: ExtractedFieldUpdateWithWhereUniqueWithoutDocumentInput | ExtractedFieldUpdateWithWhereUniqueWithoutDocumentInput[]
    updateMany?: ExtractedFieldUpdateManyWithWhereWithoutDocumentInput | ExtractedFieldUpdateManyWithWhereWithoutDocumentInput[]
    deleteMany?: ExtractedFieldScalarWhereInput | ExtractedFieldScalarWhereInput[]
  }

  export type ExtractionRunUncheckedUpdateManyWithoutDocumentNestedInput = {
    create?: XOR<ExtractionRunCreateWithoutDocumentInput, ExtractionRunUncheckedCreateWithoutDocumentInput> | ExtractionRunCreateWithoutDocumentInput[] | ExtractionRunUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: ExtractionRunCreateOrConnectWithoutDocumentInput | ExtractionRunCreateOrConnectWithoutDocumentInput[]
    upsert?: ExtractionRunUpsertWithWhereUniqueWithoutDocumentInput | ExtractionRunUpsertWithWhereUniqueWithoutDocumentInput[]
    createMany?: ExtractionRunCreateManyDocumentInputEnvelope
    set?: ExtractionRunWhereUniqueInput | ExtractionRunWhereUniqueInput[]
    disconnect?: ExtractionRunWhereUniqueInput | ExtractionRunWhereUniqueInput[]
    delete?: ExtractionRunWhereUniqueInput | ExtractionRunWhereUniqueInput[]
    connect?: ExtractionRunWhereUniqueInput | ExtractionRunWhereUniqueInput[]
    update?: ExtractionRunUpdateWithWhereUniqueWithoutDocumentInput | ExtractionRunUpdateWithWhereUniqueWithoutDocumentInput[]
    updateMany?: ExtractionRunUpdateManyWithWhereWithoutDocumentInput | ExtractionRunUpdateManyWithWhereWithoutDocumentInput[]
    deleteMany?: ExtractionRunScalarWhereInput | ExtractionRunScalarWhereInput[]
  }

  export type FieldChangeUncheckedUpdateManyWithoutDocumentNestedInput = {
    create?: XOR<FieldChangeCreateWithoutDocumentInput, FieldChangeUncheckedCreateWithoutDocumentInput> | FieldChangeCreateWithoutDocumentInput[] | FieldChangeUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: FieldChangeCreateOrConnectWithoutDocumentInput | FieldChangeCreateOrConnectWithoutDocumentInput[]
    upsert?: FieldChangeUpsertWithWhereUniqueWithoutDocumentInput | FieldChangeUpsertWithWhereUniqueWithoutDocumentInput[]
    createMany?: FieldChangeCreateManyDocumentInputEnvelope
    set?: FieldChangeWhereUniqueInput | FieldChangeWhereUniqueInput[]
    disconnect?: FieldChangeWhereUniqueInput | FieldChangeWhereUniqueInput[]
    delete?: FieldChangeWhereUniqueInput | FieldChangeWhereUniqueInput[]
    connect?: FieldChangeWhereUniqueInput | FieldChangeWhereUniqueInput[]
    update?: FieldChangeUpdateWithWhereUniqueWithoutDocumentInput | FieldChangeUpdateWithWhereUniqueWithoutDocumentInput[]
    updateMany?: FieldChangeUpdateManyWithWhereWithoutDocumentInput | FieldChangeUpdateManyWithWhereWithoutDocumentInput[]
    deleteMany?: FieldChangeScalarWhereInput | FieldChangeScalarWhereInput[]
  }

  export type DocumentCreateNestedOneWithoutPagesInput = {
    create?: XOR<DocumentCreateWithoutPagesInput, DocumentUncheckedCreateWithoutPagesInput>
    connectOrCreate?: DocumentCreateOrConnectWithoutPagesInput
    connect?: DocumentWhereUniqueInput
  }

  export type EnumPageTextSourceFieldUpdateOperationsInput = {
    set?: $Enums.PageTextSource
  }

  export type DocumentUpdateOneRequiredWithoutPagesNestedInput = {
    create?: XOR<DocumentCreateWithoutPagesInput, DocumentUncheckedCreateWithoutPagesInput>
    connectOrCreate?: DocumentCreateOrConnectWithoutPagesInput
    upsert?: DocumentUpsertWithoutPagesInput
    connect?: DocumentWhereUniqueInput
    update?: XOR<XOR<DocumentUpdateToOneWithWhereWithoutPagesInput, DocumentUpdateWithoutPagesInput>, DocumentUncheckedUpdateWithoutPagesInput>
  }

  export type DocumentCreateNestedOneWithoutFieldsInput = {
    create?: XOR<DocumentCreateWithoutFieldsInput, DocumentUncheckedCreateWithoutFieldsInput>
    connectOrCreate?: DocumentCreateOrConnectWithoutFieldsInput
    connect?: DocumentWhereUniqueInput
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DocumentUpdateOneRequiredWithoutFieldsNestedInput = {
    create?: XOR<DocumentCreateWithoutFieldsInput, DocumentUncheckedCreateWithoutFieldsInput>
    connectOrCreate?: DocumentCreateOrConnectWithoutFieldsInput
    upsert?: DocumentUpsertWithoutFieldsInput
    connect?: DocumentWhereUniqueInput
    update?: XOR<XOR<DocumentUpdateToOneWithWhereWithoutFieldsInput, DocumentUpdateWithoutFieldsInput>, DocumentUncheckedUpdateWithoutFieldsInput>
  }

  export type DocumentCreateNestedOneWithoutExtraction_runsInput = {
    create?: XOR<DocumentCreateWithoutExtraction_runsInput, DocumentUncheckedCreateWithoutExtraction_runsInput>
    connectOrCreate?: DocumentCreateOrConnectWithoutExtraction_runsInput
    connect?: DocumentWhereUniqueInput
  }

  export type DocumentUpdateOneRequiredWithoutExtraction_runsNestedInput = {
    create?: XOR<DocumentCreateWithoutExtraction_runsInput, DocumentUncheckedCreateWithoutExtraction_runsInput>
    connectOrCreate?: DocumentCreateOrConnectWithoutExtraction_runsInput
    upsert?: DocumentUpsertWithoutExtraction_runsInput
    connect?: DocumentWhereUniqueInput
    update?: XOR<XOR<DocumentUpdateToOneWithWhereWithoutExtraction_runsInput, DocumentUpdateWithoutExtraction_runsInput>, DocumentUncheckedUpdateWithoutExtraction_runsInput>
  }

  export type DocumentCreateNestedOneWithoutChangesInput = {
    create?: XOR<DocumentCreateWithoutChangesInput, DocumentUncheckedCreateWithoutChangesInput>
    connectOrCreate?: DocumentCreateOrConnectWithoutChangesInput
    connect?: DocumentWhereUniqueInput
  }

  export type EnumFieldChangeSourceFieldUpdateOperationsInput = {
    set?: $Enums.FieldChangeSource
  }

  export type DocumentUpdateOneRequiredWithoutChangesNestedInput = {
    create?: XOR<DocumentCreateWithoutChangesInput, DocumentUncheckedCreateWithoutChangesInput>
    connectOrCreate?: DocumentCreateOrConnectWithoutChangesInput
    upsert?: DocumentUpsertWithoutChangesInput
    connect?: DocumentWhereUniqueInput
    update?: XOR<XOR<DocumentUpdateToOneWithWhereWithoutChangesInput, DocumentUpdateWithoutChangesInput>, DocumentUncheckedUpdateWithoutChangesInput>
  }

  export type BatchCreateNestedOneWithoutExportsInput = {
    create?: XOR<BatchCreateWithoutExportsInput, BatchUncheckedCreateWithoutExportsInput>
    connectOrCreate?: BatchCreateOrConnectWithoutExportsInput
    connect?: BatchWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutExportsInput = {
    create?: XOR<UserCreateWithoutExportsInput, UserUncheckedCreateWithoutExportsInput>
    connectOrCreate?: UserCreateOrConnectWithoutExportsInput
    connect?: UserWhereUniqueInput
  }

  export type BatchUpdateOneRequiredWithoutExportsNestedInput = {
    create?: XOR<BatchCreateWithoutExportsInput, BatchUncheckedCreateWithoutExportsInput>
    connectOrCreate?: BatchCreateOrConnectWithoutExportsInput
    upsert?: BatchUpsertWithoutExportsInput
    connect?: BatchWhereUniqueInput
    update?: XOR<XOR<BatchUpdateToOneWithWhereWithoutExportsInput, BatchUpdateWithoutExportsInput>, BatchUncheckedUpdateWithoutExportsInput>
  }

  export type UserUpdateOneRequiredWithoutExportsNestedInput = {
    create?: XOR<UserCreateWithoutExportsInput, UserUncheckedCreateWithoutExportsInput>
    connectOrCreate?: UserCreateOrConnectWithoutExportsInput
    upsert?: UserUpsertWithoutExportsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutExportsInput, UserUpdateWithoutExportsInput>, UserUncheckedUpdateWithoutExportsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumAuthRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthRole | EnumAuthRoleFieldRefInput<$PrismaModel>
    in?: $Enums.AuthRole[] | ListEnumAuthRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthRole[] | ListEnumAuthRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthRoleFilter<$PrismaModel> | $Enums.AuthRole
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedEnumAuthRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthRole | EnumAuthRoleFieldRefInput<$PrismaModel>
    in?: $Enums.AuthRole[] | ListEnumAuthRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthRole[] | ListEnumAuthRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthRoleWithAggregatesFilter<$PrismaModel> | $Enums.AuthRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAuthRoleFilter<$PrismaModel>
    _max?: NestedEnumAuthRoleFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumDateFormatFilter<$PrismaModel = never> = {
    equals?: $Enums.DateFormat | EnumDateFormatFieldRefInput<$PrismaModel>
    in?: $Enums.DateFormat[] | ListEnumDateFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.DateFormat[] | ListEnumDateFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumDateFormatFilter<$PrismaModel> | $Enums.DateFormat
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedEnumDateFormatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DateFormat | EnumDateFormatFieldRefInput<$PrismaModel>
    in?: $Enums.DateFormat[] | ListEnumDateFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.DateFormat[] | ListEnumDateFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumDateFormatWithAggregatesFilter<$PrismaModel> | $Enums.DateFormat
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDateFormatFilter<$PrismaModel>
    _max?: NestedEnumDateFormatFilter<$PrismaModel>
  }

  export type NestedEnumColumnTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ColumnType | EnumColumnTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ColumnType[] | ListEnumColumnTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ColumnType[] | ListEnumColumnTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumColumnTypeFilter<$PrismaModel> | $Enums.ColumnType
  }

  export type NestedEnumColumnSemanticFilter<$PrismaModel = never> = {
    equals?: $Enums.ColumnSemantic | EnumColumnSemanticFieldRefInput<$PrismaModel>
    in?: $Enums.ColumnSemantic[] | ListEnumColumnSemanticFieldRefInput<$PrismaModel>
    notIn?: $Enums.ColumnSemantic[] | ListEnumColumnSemanticFieldRefInput<$PrismaModel>
    not?: NestedEnumColumnSemanticFilter<$PrismaModel> | $Enums.ColumnSemantic
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumColumnTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ColumnType | EnumColumnTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ColumnType[] | ListEnumColumnTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ColumnType[] | ListEnumColumnTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumColumnTypeWithAggregatesFilter<$PrismaModel> | $Enums.ColumnType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumColumnTypeFilter<$PrismaModel>
    _max?: NestedEnumColumnTypeFilter<$PrismaModel>
  }

  export type NestedEnumColumnSemanticWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ColumnSemantic | EnumColumnSemanticFieldRefInput<$PrismaModel>
    in?: $Enums.ColumnSemantic[] | ListEnumColumnSemanticFieldRefInput<$PrismaModel>
    notIn?: $Enums.ColumnSemantic[] | ListEnumColumnSemanticFieldRefInput<$PrismaModel>
    not?: NestedEnumColumnSemanticWithAggregatesFilter<$PrismaModel> | $Enums.ColumnSemantic
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumColumnSemanticFilter<$PrismaModel>
    _max?: NestedEnumColumnSemanticFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedEnumDocumentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.DocumentStatus | EnumDocumentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DocumentStatus[] | ListEnumDocumentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DocumentStatus[] | ListEnumDocumentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDocumentStatusFilter<$PrismaModel> | $Enums.DocumentStatus
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumDocumentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DocumentStatus | EnumDocumentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.DocumentStatus[] | ListEnumDocumentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.DocumentStatus[] | ListEnumDocumentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumDocumentStatusWithAggregatesFilter<$PrismaModel> | $Enums.DocumentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDocumentStatusFilter<$PrismaModel>
    _max?: NestedEnumDocumentStatusFilter<$PrismaModel>
  }

  export type NestedEnumPageTextSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.PageTextSource | EnumPageTextSourceFieldRefInput<$PrismaModel>
    in?: $Enums.PageTextSource[] | ListEnumPageTextSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.PageTextSource[] | ListEnumPageTextSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumPageTextSourceFilter<$PrismaModel> | $Enums.PageTextSource
  }

  export type NestedEnumPageTextSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PageTextSource | EnumPageTextSourceFieldRefInput<$PrismaModel>
    in?: $Enums.PageTextSource[] | ListEnumPageTextSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.PageTextSource[] | ListEnumPageTextSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumPageTextSourceWithAggregatesFilter<$PrismaModel> | $Enums.PageTextSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPageTextSourceFilter<$PrismaModel>
    _max?: NestedEnumPageTextSourceFilter<$PrismaModel>
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedEnumFieldChangeSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.FieldChangeSource | EnumFieldChangeSourceFieldRefInput<$PrismaModel>
    in?: $Enums.FieldChangeSource[] | ListEnumFieldChangeSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.FieldChangeSource[] | ListEnumFieldChangeSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumFieldChangeSourceFilter<$PrismaModel> | $Enums.FieldChangeSource
  }

  export type NestedEnumFieldChangeSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FieldChangeSource | EnumFieldChangeSourceFieldRefInput<$PrismaModel>
    in?: $Enums.FieldChangeSource[] | ListEnumFieldChangeSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.FieldChangeSource[] | ListEnumFieldChangeSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumFieldChangeSourceWithAggregatesFilter<$PrismaModel> | $Enums.FieldChangeSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumFieldChangeSourceFilter<$PrismaModel>
    _max?: NestedEnumFieldChangeSourceFilter<$PrismaModel>
  }

  export type SessionCreateWithoutUserInput = {
    id?: string
    expires_at: Date | string
    revoked_at?: Date | string | null
    created_at?: Date | string
  }

  export type SessionUncheckedCreateWithoutUserInput = {
    id?: string
    expires_at: Date | string
    revoked_at?: Date | string | null
    created_at?: Date | string
  }

  export type SessionCreateOrConnectWithoutUserInput = {
    where: SessionWhereUniqueInput
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionCreateManyUserInputEnvelope = {
    data: SessionCreateManyUserInput | SessionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type PasswordResetTokenCreateWithoutUserInput = {
    id?: string
    token_hash: string
    expires_at: Date | string
    used_at?: Date | string | null
    created_at?: Date | string
  }

  export type PasswordResetTokenUncheckedCreateWithoutUserInput = {
    id?: string
    token_hash: string
    expires_at: Date | string
    used_at?: Date | string | null
    created_at?: Date | string
  }

  export type PasswordResetTokenCreateOrConnectWithoutUserInput = {
    where: PasswordResetTokenWhereUniqueInput
    create: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput>
  }

  export type PasswordResetTokenCreateManyUserInputEnvelope = {
    data: PasswordResetTokenCreateManyUserInput | PasswordResetTokenCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type TemplateCreateWithoutUserInput = {
    id?: string
    name: string
    description?: string | null
    date_format?: $Enums.DateFormat
    created_at?: Date | string
    updated_at?: Date | string
    columns?: TemplateColumnCreateNestedManyWithoutTemplateInput
    batches?: BatchCreateNestedManyWithoutTemplateInput
  }

  export type TemplateUncheckedCreateWithoutUserInput = {
    id?: string
    name: string
    description?: string | null
    date_format?: $Enums.DateFormat
    created_at?: Date | string
    updated_at?: Date | string
    columns?: TemplateColumnUncheckedCreateNestedManyWithoutTemplateInput
    batches?: BatchUncheckedCreateNestedManyWithoutTemplateInput
  }

  export type TemplateCreateOrConnectWithoutUserInput = {
    where: TemplateWhereUniqueInput
    create: XOR<TemplateCreateWithoutUserInput, TemplateUncheckedCreateWithoutUserInput>
  }

  export type TemplateCreateManyUserInputEnvelope = {
    data: TemplateCreateManyUserInput | TemplateCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type BatchCreateWithoutUserInput = {
    id?: string
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    date_format?: $Enums.DateFormat
    name: string
    processing_completed_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    template?: TemplateCreateNestedOneWithoutBatchesInput
    documents?: DocumentCreateNestedManyWithoutBatchInput
    exports?: ExportCreateNestedManyWithoutBatchInput
  }

  export type BatchUncheckedCreateWithoutUserInput = {
    id?: string
    template_id?: string | null
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    date_format?: $Enums.DateFormat
    name: string
    processing_completed_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    documents?: DocumentUncheckedCreateNestedManyWithoutBatchInput
    exports?: ExportUncheckedCreateNestedManyWithoutBatchInput
  }

  export type BatchCreateOrConnectWithoutUserInput = {
    where: BatchWhereUniqueInput
    create: XOR<BatchCreateWithoutUserInput, BatchUncheckedCreateWithoutUserInput>
  }

  export type BatchCreateManyUserInputEnvelope = {
    data: BatchCreateManyUserInput | BatchCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type DocumentCreateWithoutUserInput = {
    id?: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    batch: BatchCreateNestedOneWithoutDocumentsInput
    pages?: DocumentPageCreateNestedManyWithoutDocumentInput
    fields?: ExtractedFieldCreateNestedManyWithoutDocumentInput
    extraction_runs?: ExtractionRunCreateNestedManyWithoutDocumentInput
    changes?: FieldChangeCreateNestedManyWithoutDocumentInput
  }

  export type DocumentUncheckedCreateWithoutUserInput = {
    id?: string
    batch_id: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    pages?: DocumentPageUncheckedCreateNestedManyWithoutDocumentInput
    fields?: ExtractedFieldUncheckedCreateNestedManyWithoutDocumentInput
    extraction_runs?: ExtractionRunUncheckedCreateNestedManyWithoutDocumentInput
    changes?: FieldChangeUncheckedCreateNestedManyWithoutDocumentInput
  }

  export type DocumentCreateOrConnectWithoutUserInput = {
    where: DocumentWhereUniqueInput
    create: XOR<DocumentCreateWithoutUserInput, DocumentUncheckedCreateWithoutUserInput>
  }

  export type DocumentCreateManyUserInputEnvelope = {
    data: DocumentCreateManyUserInput | DocumentCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ExportCreateWithoutUserInput = {
    id?: string
    file_name: string
    record_count: number
    columns: JsonNullValueInput | InputJsonValue
    rows: JsonNullValueInput | InputJsonValue
    date_format: $Enums.DateFormat
    created_at?: Date | string
    batch: BatchCreateNestedOneWithoutExportsInput
  }

  export type ExportUncheckedCreateWithoutUserInput = {
    id?: string
    batch_id: string
    file_name: string
    record_count: number
    columns: JsonNullValueInput | InputJsonValue
    rows: JsonNullValueInput | InputJsonValue
    date_format: $Enums.DateFormat
    created_at?: Date | string
  }

  export type ExportCreateOrConnectWithoutUserInput = {
    where: ExportWhereUniqueInput
    create: XOR<ExportCreateWithoutUserInput, ExportUncheckedCreateWithoutUserInput>
  }

  export type ExportCreateManyUserInputEnvelope = {
    data: ExportCreateManyUserInput | ExportCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type SessionUpsertWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    update: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionUpdateWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    data: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
  }

  export type SessionUpdateManyWithWhereWithoutUserInput = {
    where: SessionScalarWhereInput
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyWithoutUserInput>
  }

  export type SessionScalarWhereInput = {
    AND?: SessionScalarWhereInput | SessionScalarWhereInput[]
    OR?: SessionScalarWhereInput[]
    NOT?: SessionScalarWhereInput | SessionScalarWhereInput[]
    id?: StringFilter<"Session"> | string
    user_id?: StringFilter<"Session"> | string
    expires_at?: DateTimeFilter<"Session"> | Date | string
    revoked_at?: DateTimeNullableFilter<"Session"> | Date | string | null
    created_at?: DateTimeFilter<"Session"> | Date | string
  }

  export type PasswordResetTokenUpsertWithWhereUniqueWithoutUserInput = {
    where: PasswordResetTokenWhereUniqueInput
    update: XOR<PasswordResetTokenUpdateWithoutUserInput, PasswordResetTokenUncheckedUpdateWithoutUserInput>
    create: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput>
  }

  export type PasswordResetTokenUpdateWithWhereUniqueWithoutUserInput = {
    where: PasswordResetTokenWhereUniqueInput
    data: XOR<PasswordResetTokenUpdateWithoutUserInput, PasswordResetTokenUncheckedUpdateWithoutUserInput>
  }

  export type PasswordResetTokenUpdateManyWithWhereWithoutUserInput = {
    where: PasswordResetTokenScalarWhereInput
    data: XOR<PasswordResetTokenUpdateManyMutationInput, PasswordResetTokenUncheckedUpdateManyWithoutUserInput>
  }

  export type PasswordResetTokenScalarWhereInput = {
    AND?: PasswordResetTokenScalarWhereInput | PasswordResetTokenScalarWhereInput[]
    OR?: PasswordResetTokenScalarWhereInput[]
    NOT?: PasswordResetTokenScalarWhereInput | PasswordResetTokenScalarWhereInput[]
    id?: StringFilter<"PasswordResetToken"> | string
    token_hash?: StringFilter<"PasswordResetToken"> | string
    user_uuid?: StringFilter<"PasswordResetToken"> | string
    expires_at?: DateTimeFilter<"PasswordResetToken"> | Date | string
    used_at?: DateTimeNullableFilter<"PasswordResetToken"> | Date | string | null
    created_at?: DateTimeFilter<"PasswordResetToken"> | Date | string
  }

  export type TemplateUpsertWithWhereUniqueWithoutUserInput = {
    where: TemplateWhereUniqueInput
    update: XOR<TemplateUpdateWithoutUserInput, TemplateUncheckedUpdateWithoutUserInput>
    create: XOR<TemplateCreateWithoutUserInput, TemplateUncheckedCreateWithoutUserInput>
  }

  export type TemplateUpdateWithWhereUniqueWithoutUserInput = {
    where: TemplateWhereUniqueInput
    data: XOR<TemplateUpdateWithoutUserInput, TemplateUncheckedUpdateWithoutUserInput>
  }

  export type TemplateUpdateManyWithWhereWithoutUserInput = {
    where: TemplateScalarWhereInput
    data: XOR<TemplateUpdateManyMutationInput, TemplateUncheckedUpdateManyWithoutUserInput>
  }

  export type TemplateScalarWhereInput = {
    AND?: TemplateScalarWhereInput | TemplateScalarWhereInput[]
    OR?: TemplateScalarWhereInput[]
    NOT?: TemplateScalarWhereInput | TemplateScalarWhereInput[]
    id?: StringFilter<"Template"> | string
    user_id?: StringFilter<"Template"> | string
    name?: StringFilter<"Template"> | string
    description?: StringNullableFilter<"Template"> | string | null
    date_format?: EnumDateFormatFilter<"Template"> | $Enums.DateFormat
    created_at?: DateTimeFilter<"Template"> | Date | string
    updated_at?: DateTimeFilter<"Template"> | Date | string
  }

  export type BatchUpsertWithWhereUniqueWithoutUserInput = {
    where: BatchWhereUniqueInput
    update: XOR<BatchUpdateWithoutUserInput, BatchUncheckedUpdateWithoutUserInput>
    create: XOR<BatchCreateWithoutUserInput, BatchUncheckedCreateWithoutUserInput>
  }

  export type BatchUpdateWithWhereUniqueWithoutUserInput = {
    where: BatchWhereUniqueInput
    data: XOR<BatchUpdateWithoutUserInput, BatchUncheckedUpdateWithoutUserInput>
  }

  export type BatchUpdateManyWithWhereWithoutUserInput = {
    where: BatchScalarWhereInput
    data: XOR<BatchUpdateManyMutationInput, BatchUncheckedUpdateManyWithoutUserInput>
  }

  export type BatchScalarWhereInput = {
    AND?: BatchScalarWhereInput | BatchScalarWhereInput[]
    OR?: BatchScalarWhereInput[]
    NOT?: BatchScalarWhereInput | BatchScalarWhereInput[]
    id?: StringFilter<"Batch"> | string
    user_id?: StringFilter<"Batch"> | string
    template_id?: StringNullableFilter<"Batch"> | string | null
    template_name?: StringFilter<"Batch"> | string
    columns?: JsonFilter<"Batch">
    date_format?: EnumDateFormatFilter<"Batch"> | $Enums.DateFormat
    name?: StringFilter<"Batch"> | string
    processing_completed_at?: DateTimeNullableFilter<"Batch"> | Date | string | null
    created_at?: DateTimeFilter<"Batch"> | Date | string
    updated_at?: DateTimeFilter<"Batch"> | Date | string
  }

  export type DocumentUpsertWithWhereUniqueWithoutUserInput = {
    where: DocumentWhereUniqueInput
    update: XOR<DocumentUpdateWithoutUserInput, DocumentUncheckedUpdateWithoutUserInput>
    create: XOR<DocumentCreateWithoutUserInput, DocumentUncheckedCreateWithoutUserInput>
  }

  export type DocumentUpdateWithWhereUniqueWithoutUserInput = {
    where: DocumentWhereUniqueInput
    data: XOR<DocumentUpdateWithoutUserInput, DocumentUncheckedUpdateWithoutUserInput>
  }

  export type DocumentUpdateManyWithWhereWithoutUserInput = {
    where: DocumentScalarWhereInput
    data: XOR<DocumentUpdateManyMutationInput, DocumentUncheckedUpdateManyWithoutUserInput>
  }

  export type DocumentScalarWhereInput = {
    AND?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
    OR?: DocumentScalarWhereInput[]
    NOT?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
    id?: StringFilter<"Document"> | string
    batch_id?: StringFilter<"Document"> | string
    user_id?: StringFilter<"Document"> | string
    file_name?: StringFilter<"Document"> | string
    mime_type?: StringFilter<"Document"> | string
    file_type?: StringFilter<"Document"> | string
    size_bytes?: IntFilter<"Document"> | number
    page_count?: IntNullableFilter<"Document"> | number | null
    content_hash?: StringFilter<"Document"> | string
    status?: EnumDocumentStatusFilter<"Document"> | $Enums.DocumentStatus
    attempts?: IntFilter<"Document"> | number
    last_error?: StringNullableFilter<"Document"> | string | null
    needs_file?: BoolFilter<"Document"> | boolean
    next_attempt_at?: DateTimeNullableFilter<"Document"> | Date | string | null
    processing_started_at?: DateTimeNullableFilter<"Document"> | Date | string | null
    text_extracted_at?: DateTimeNullableFilter<"Document"> | Date | string | null
    processed_at?: DateTimeNullableFilter<"Document"> | Date | string | null
    approved_at?: DateTimeNullableFilter<"Document"> | Date | string | null
    issues?: JsonFilter<"Document">
    error_count?: IntFilter<"Document"> | number
    warning_count?: IntFilter<"Document"> | number
    missing_count?: IntFilter<"Document"> | number
    low_confidence_count?: IntFilter<"Document"> | number
    is_duplicate?: BoolFilter<"Document"> | boolean
    created_at?: DateTimeFilter<"Document"> | Date | string
    updated_at?: DateTimeFilter<"Document"> | Date | string
  }

  export type ExportUpsertWithWhereUniqueWithoutUserInput = {
    where: ExportWhereUniqueInput
    update: XOR<ExportUpdateWithoutUserInput, ExportUncheckedUpdateWithoutUserInput>
    create: XOR<ExportCreateWithoutUserInput, ExportUncheckedCreateWithoutUserInput>
  }

  export type ExportUpdateWithWhereUniqueWithoutUserInput = {
    where: ExportWhereUniqueInput
    data: XOR<ExportUpdateWithoutUserInput, ExportUncheckedUpdateWithoutUserInput>
  }

  export type ExportUpdateManyWithWhereWithoutUserInput = {
    where: ExportScalarWhereInput
    data: XOR<ExportUpdateManyMutationInput, ExportUncheckedUpdateManyWithoutUserInput>
  }

  export type ExportScalarWhereInput = {
    AND?: ExportScalarWhereInput | ExportScalarWhereInput[]
    OR?: ExportScalarWhereInput[]
    NOT?: ExportScalarWhereInput | ExportScalarWhereInput[]
    id?: StringFilter<"Export"> | string
    batch_id?: StringFilter<"Export"> | string
    user_id?: StringFilter<"Export"> | string
    file_name?: StringFilter<"Export"> | string
    record_count?: IntFilter<"Export"> | number
    columns?: JsonFilter<"Export">
    rows?: JsonFilter<"Export">
    date_format?: EnumDateFormatFilter<"Export"> | $Enums.DateFormat
    created_at?: DateTimeFilter<"Export"> | Date | string
  }

  export type UserCreateWithoutSessionsInput = {
    id?: string
    email: string
    password: string
    role?: $Enums.AuthRole
    created_at?: Date | string
    updated_at?: Date | string
    password_reset_tokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
    templates?: TemplateCreateNestedManyWithoutUserInput
    batches?: BatchCreateNestedManyWithoutUserInput
    documents?: DocumentCreateNestedManyWithoutUserInput
    exports?: ExportCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutSessionsInput = {
    id?: string
    email: string
    password: string
    role?: $Enums.AuthRole
    created_at?: Date | string
    updated_at?: Date | string
    password_reset_tokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
    templates?: TemplateUncheckedCreateNestedManyWithoutUserInput
    batches?: BatchUncheckedCreateNestedManyWithoutUserInput
    documents?: DocumentUncheckedCreateNestedManyWithoutUserInput
    exports?: ExportUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutSessionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
  }

  export type UserUpsertWithoutSessionsInput = {
    update: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSessionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type UserUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    password_reset_tokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
    templates?: TemplateUpdateManyWithoutUserNestedInput
    batches?: BatchUpdateManyWithoutUserNestedInput
    documents?: DocumentUpdateManyWithoutUserNestedInput
    exports?: ExportUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    password_reset_tokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
    templates?: TemplateUncheckedUpdateManyWithoutUserNestedInput
    batches?: BatchUncheckedUpdateManyWithoutUserNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutUserNestedInput
    exports?: ExportUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutPassword_reset_tokensInput = {
    id?: string
    email: string
    password: string
    role?: $Enums.AuthRole
    created_at?: Date | string
    updated_at?: Date | string
    sessions?: SessionCreateNestedManyWithoutUserInput
    templates?: TemplateCreateNestedManyWithoutUserInput
    batches?: BatchCreateNestedManyWithoutUserInput
    documents?: DocumentCreateNestedManyWithoutUserInput
    exports?: ExportCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutPassword_reset_tokensInput = {
    id?: string
    email: string
    password: string
    role?: $Enums.AuthRole
    created_at?: Date | string
    updated_at?: Date | string
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    templates?: TemplateUncheckedCreateNestedManyWithoutUserInput
    batches?: BatchUncheckedCreateNestedManyWithoutUserInput
    documents?: DocumentUncheckedCreateNestedManyWithoutUserInput
    exports?: ExportUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutPassword_reset_tokensInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutPassword_reset_tokensInput, UserUncheckedCreateWithoutPassword_reset_tokensInput>
  }

  export type UserUpsertWithoutPassword_reset_tokensInput = {
    update: XOR<UserUpdateWithoutPassword_reset_tokensInput, UserUncheckedUpdateWithoutPassword_reset_tokensInput>
    create: XOR<UserCreateWithoutPassword_reset_tokensInput, UserUncheckedCreateWithoutPassword_reset_tokensInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutPassword_reset_tokensInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutPassword_reset_tokensInput, UserUncheckedUpdateWithoutPassword_reset_tokensInput>
  }

  export type UserUpdateWithoutPassword_reset_tokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUpdateManyWithoutUserNestedInput
    templates?: TemplateUpdateManyWithoutUserNestedInput
    batches?: BatchUpdateManyWithoutUserNestedInput
    documents?: DocumentUpdateManyWithoutUserNestedInput
    exports?: ExportUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutPassword_reset_tokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    templates?: TemplateUncheckedUpdateManyWithoutUserNestedInput
    batches?: BatchUncheckedUpdateManyWithoutUserNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutUserNestedInput
    exports?: ExportUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutTemplatesInput = {
    id?: string
    email: string
    password: string
    role?: $Enums.AuthRole
    created_at?: Date | string
    updated_at?: Date | string
    sessions?: SessionCreateNestedManyWithoutUserInput
    password_reset_tokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
    batches?: BatchCreateNestedManyWithoutUserInput
    documents?: DocumentCreateNestedManyWithoutUserInput
    exports?: ExportCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutTemplatesInput = {
    id?: string
    email: string
    password: string
    role?: $Enums.AuthRole
    created_at?: Date | string
    updated_at?: Date | string
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    password_reset_tokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
    batches?: BatchUncheckedCreateNestedManyWithoutUserInput
    documents?: DocumentUncheckedCreateNestedManyWithoutUserInput
    exports?: ExportUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutTemplatesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutTemplatesInput, UserUncheckedCreateWithoutTemplatesInput>
  }

  export type TemplateColumnCreateWithoutTemplateInput = {
    id?: string
    position: number
    name: string
    type?: $Enums.ColumnType
    semantic?: $Enums.ColumnSemantic
    required?: boolean
    description?: string | null
  }

  export type TemplateColumnUncheckedCreateWithoutTemplateInput = {
    id?: string
    position: number
    name: string
    type?: $Enums.ColumnType
    semantic?: $Enums.ColumnSemantic
    required?: boolean
    description?: string | null
  }

  export type TemplateColumnCreateOrConnectWithoutTemplateInput = {
    where: TemplateColumnWhereUniqueInput
    create: XOR<TemplateColumnCreateWithoutTemplateInput, TemplateColumnUncheckedCreateWithoutTemplateInput>
  }

  export type TemplateColumnCreateManyTemplateInputEnvelope = {
    data: TemplateColumnCreateManyTemplateInput | TemplateColumnCreateManyTemplateInput[]
    skipDuplicates?: boolean
  }

  export type BatchCreateWithoutTemplateInput = {
    id?: string
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    date_format?: $Enums.DateFormat
    name: string
    processing_completed_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    user: UserCreateNestedOneWithoutBatchesInput
    documents?: DocumentCreateNestedManyWithoutBatchInput
    exports?: ExportCreateNestedManyWithoutBatchInput
  }

  export type BatchUncheckedCreateWithoutTemplateInput = {
    id?: string
    user_id: string
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    date_format?: $Enums.DateFormat
    name: string
    processing_completed_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    documents?: DocumentUncheckedCreateNestedManyWithoutBatchInput
    exports?: ExportUncheckedCreateNestedManyWithoutBatchInput
  }

  export type BatchCreateOrConnectWithoutTemplateInput = {
    where: BatchWhereUniqueInput
    create: XOR<BatchCreateWithoutTemplateInput, BatchUncheckedCreateWithoutTemplateInput>
  }

  export type BatchCreateManyTemplateInputEnvelope = {
    data: BatchCreateManyTemplateInput | BatchCreateManyTemplateInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutTemplatesInput = {
    update: XOR<UserUpdateWithoutTemplatesInput, UserUncheckedUpdateWithoutTemplatesInput>
    create: XOR<UserCreateWithoutTemplatesInput, UserUncheckedCreateWithoutTemplatesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutTemplatesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutTemplatesInput, UserUncheckedUpdateWithoutTemplatesInput>
  }

  export type UserUpdateWithoutTemplatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUpdateManyWithoutUserNestedInput
    password_reset_tokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
    batches?: BatchUpdateManyWithoutUserNestedInput
    documents?: DocumentUpdateManyWithoutUserNestedInput
    exports?: ExportUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutTemplatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    password_reset_tokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
    batches?: BatchUncheckedUpdateManyWithoutUserNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutUserNestedInput
    exports?: ExportUncheckedUpdateManyWithoutUserNestedInput
  }

  export type TemplateColumnUpsertWithWhereUniqueWithoutTemplateInput = {
    where: TemplateColumnWhereUniqueInput
    update: XOR<TemplateColumnUpdateWithoutTemplateInput, TemplateColumnUncheckedUpdateWithoutTemplateInput>
    create: XOR<TemplateColumnCreateWithoutTemplateInput, TemplateColumnUncheckedCreateWithoutTemplateInput>
  }

  export type TemplateColumnUpdateWithWhereUniqueWithoutTemplateInput = {
    where: TemplateColumnWhereUniqueInput
    data: XOR<TemplateColumnUpdateWithoutTemplateInput, TemplateColumnUncheckedUpdateWithoutTemplateInput>
  }

  export type TemplateColumnUpdateManyWithWhereWithoutTemplateInput = {
    where: TemplateColumnScalarWhereInput
    data: XOR<TemplateColumnUpdateManyMutationInput, TemplateColumnUncheckedUpdateManyWithoutTemplateInput>
  }

  export type TemplateColumnScalarWhereInput = {
    AND?: TemplateColumnScalarWhereInput | TemplateColumnScalarWhereInput[]
    OR?: TemplateColumnScalarWhereInput[]
    NOT?: TemplateColumnScalarWhereInput | TemplateColumnScalarWhereInput[]
    id?: StringFilter<"TemplateColumn"> | string
    template_id?: StringFilter<"TemplateColumn"> | string
    position?: IntFilter<"TemplateColumn"> | number
    name?: StringFilter<"TemplateColumn"> | string
    type?: EnumColumnTypeFilter<"TemplateColumn"> | $Enums.ColumnType
    semantic?: EnumColumnSemanticFilter<"TemplateColumn"> | $Enums.ColumnSemantic
    required?: BoolFilter<"TemplateColumn"> | boolean
    description?: StringNullableFilter<"TemplateColumn"> | string | null
  }

  export type BatchUpsertWithWhereUniqueWithoutTemplateInput = {
    where: BatchWhereUniqueInput
    update: XOR<BatchUpdateWithoutTemplateInput, BatchUncheckedUpdateWithoutTemplateInput>
    create: XOR<BatchCreateWithoutTemplateInput, BatchUncheckedCreateWithoutTemplateInput>
  }

  export type BatchUpdateWithWhereUniqueWithoutTemplateInput = {
    where: BatchWhereUniqueInput
    data: XOR<BatchUpdateWithoutTemplateInput, BatchUncheckedUpdateWithoutTemplateInput>
  }

  export type BatchUpdateManyWithWhereWithoutTemplateInput = {
    where: BatchScalarWhereInput
    data: XOR<BatchUpdateManyMutationInput, BatchUncheckedUpdateManyWithoutTemplateInput>
  }

  export type TemplateCreateWithoutColumnsInput = {
    id?: string
    name: string
    description?: string | null
    date_format?: $Enums.DateFormat
    created_at?: Date | string
    updated_at?: Date | string
    user: UserCreateNestedOneWithoutTemplatesInput
    batches?: BatchCreateNestedManyWithoutTemplateInput
  }

  export type TemplateUncheckedCreateWithoutColumnsInput = {
    id?: string
    user_id: string
    name: string
    description?: string | null
    date_format?: $Enums.DateFormat
    created_at?: Date | string
    updated_at?: Date | string
    batches?: BatchUncheckedCreateNestedManyWithoutTemplateInput
  }

  export type TemplateCreateOrConnectWithoutColumnsInput = {
    where: TemplateWhereUniqueInput
    create: XOR<TemplateCreateWithoutColumnsInput, TemplateUncheckedCreateWithoutColumnsInput>
  }

  export type TemplateUpsertWithoutColumnsInput = {
    update: XOR<TemplateUpdateWithoutColumnsInput, TemplateUncheckedUpdateWithoutColumnsInput>
    create: XOR<TemplateCreateWithoutColumnsInput, TemplateUncheckedCreateWithoutColumnsInput>
    where?: TemplateWhereInput
  }

  export type TemplateUpdateToOneWithWhereWithoutColumnsInput = {
    where?: TemplateWhereInput
    data: XOR<TemplateUpdateWithoutColumnsInput, TemplateUncheckedUpdateWithoutColumnsInput>
  }

  export type TemplateUpdateWithoutColumnsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutTemplatesNestedInput
    batches?: BatchUpdateManyWithoutTemplateNestedInput
  }

  export type TemplateUncheckedUpdateWithoutColumnsInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    batches?: BatchUncheckedUpdateManyWithoutTemplateNestedInput
  }

  export type UserCreateWithoutBatchesInput = {
    id?: string
    email: string
    password: string
    role?: $Enums.AuthRole
    created_at?: Date | string
    updated_at?: Date | string
    sessions?: SessionCreateNestedManyWithoutUserInput
    password_reset_tokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
    templates?: TemplateCreateNestedManyWithoutUserInput
    documents?: DocumentCreateNestedManyWithoutUserInput
    exports?: ExportCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutBatchesInput = {
    id?: string
    email: string
    password: string
    role?: $Enums.AuthRole
    created_at?: Date | string
    updated_at?: Date | string
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    password_reset_tokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
    templates?: TemplateUncheckedCreateNestedManyWithoutUserInput
    documents?: DocumentUncheckedCreateNestedManyWithoutUserInput
    exports?: ExportUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutBatchesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutBatchesInput, UserUncheckedCreateWithoutBatchesInput>
  }

  export type TemplateCreateWithoutBatchesInput = {
    id?: string
    name: string
    description?: string | null
    date_format?: $Enums.DateFormat
    created_at?: Date | string
    updated_at?: Date | string
    user: UserCreateNestedOneWithoutTemplatesInput
    columns?: TemplateColumnCreateNestedManyWithoutTemplateInput
  }

  export type TemplateUncheckedCreateWithoutBatchesInput = {
    id?: string
    user_id: string
    name: string
    description?: string | null
    date_format?: $Enums.DateFormat
    created_at?: Date | string
    updated_at?: Date | string
    columns?: TemplateColumnUncheckedCreateNestedManyWithoutTemplateInput
  }

  export type TemplateCreateOrConnectWithoutBatchesInput = {
    where: TemplateWhereUniqueInput
    create: XOR<TemplateCreateWithoutBatchesInput, TemplateUncheckedCreateWithoutBatchesInput>
  }

  export type DocumentCreateWithoutBatchInput = {
    id?: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    user: UserCreateNestedOneWithoutDocumentsInput
    pages?: DocumentPageCreateNestedManyWithoutDocumentInput
    fields?: ExtractedFieldCreateNestedManyWithoutDocumentInput
    extraction_runs?: ExtractionRunCreateNestedManyWithoutDocumentInput
    changes?: FieldChangeCreateNestedManyWithoutDocumentInput
  }

  export type DocumentUncheckedCreateWithoutBatchInput = {
    id?: string
    user_id: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    pages?: DocumentPageUncheckedCreateNestedManyWithoutDocumentInput
    fields?: ExtractedFieldUncheckedCreateNestedManyWithoutDocumentInput
    extraction_runs?: ExtractionRunUncheckedCreateNestedManyWithoutDocumentInput
    changes?: FieldChangeUncheckedCreateNestedManyWithoutDocumentInput
  }

  export type DocumentCreateOrConnectWithoutBatchInput = {
    where: DocumentWhereUniqueInput
    create: XOR<DocumentCreateWithoutBatchInput, DocumentUncheckedCreateWithoutBatchInput>
  }

  export type DocumentCreateManyBatchInputEnvelope = {
    data: DocumentCreateManyBatchInput | DocumentCreateManyBatchInput[]
    skipDuplicates?: boolean
  }

  export type ExportCreateWithoutBatchInput = {
    id?: string
    file_name: string
    record_count: number
    columns: JsonNullValueInput | InputJsonValue
    rows: JsonNullValueInput | InputJsonValue
    date_format: $Enums.DateFormat
    created_at?: Date | string
    user: UserCreateNestedOneWithoutExportsInput
  }

  export type ExportUncheckedCreateWithoutBatchInput = {
    id?: string
    user_id: string
    file_name: string
    record_count: number
    columns: JsonNullValueInput | InputJsonValue
    rows: JsonNullValueInput | InputJsonValue
    date_format: $Enums.DateFormat
    created_at?: Date | string
  }

  export type ExportCreateOrConnectWithoutBatchInput = {
    where: ExportWhereUniqueInput
    create: XOR<ExportCreateWithoutBatchInput, ExportUncheckedCreateWithoutBatchInput>
  }

  export type ExportCreateManyBatchInputEnvelope = {
    data: ExportCreateManyBatchInput | ExportCreateManyBatchInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutBatchesInput = {
    update: XOR<UserUpdateWithoutBatchesInput, UserUncheckedUpdateWithoutBatchesInput>
    create: XOR<UserCreateWithoutBatchesInput, UserUncheckedCreateWithoutBatchesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutBatchesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutBatchesInput, UserUncheckedUpdateWithoutBatchesInput>
  }

  export type UserUpdateWithoutBatchesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUpdateManyWithoutUserNestedInput
    password_reset_tokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
    templates?: TemplateUpdateManyWithoutUserNestedInput
    documents?: DocumentUpdateManyWithoutUserNestedInput
    exports?: ExportUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutBatchesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    password_reset_tokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
    templates?: TemplateUncheckedUpdateManyWithoutUserNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutUserNestedInput
    exports?: ExportUncheckedUpdateManyWithoutUserNestedInput
  }

  export type TemplateUpsertWithoutBatchesInput = {
    update: XOR<TemplateUpdateWithoutBatchesInput, TemplateUncheckedUpdateWithoutBatchesInput>
    create: XOR<TemplateCreateWithoutBatchesInput, TemplateUncheckedCreateWithoutBatchesInput>
    where?: TemplateWhereInput
  }

  export type TemplateUpdateToOneWithWhereWithoutBatchesInput = {
    where?: TemplateWhereInput
    data: XOR<TemplateUpdateWithoutBatchesInput, TemplateUncheckedUpdateWithoutBatchesInput>
  }

  export type TemplateUpdateWithoutBatchesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutTemplatesNestedInput
    columns?: TemplateColumnUpdateManyWithoutTemplateNestedInput
  }

  export type TemplateUncheckedUpdateWithoutBatchesInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    columns?: TemplateColumnUncheckedUpdateManyWithoutTemplateNestedInput
  }

  export type DocumentUpsertWithWhereUniqueWithoutBatchInput = {
    where: DocumentWhereUniqueInput
    update: XOR<DocumentUpdateWithoutBatchInput, DocumentUncheckedUpdateWithoutBatchInput>
    create: XOR<DocumentCreateWithoutBatchInput, DocumentUncheckedCreateWithoutBatchInput>
  }

  export type DocumentUpdateWithWhereUniqueWithoutBatchInput = {
    where: DocumentWhereUniqueInput
    data: XOR<DocumentUpdateWithoutBatchInput, DocumentUncheckedUpdateWithoutBatchInput>
  }

  export type DocumentUpdateManyWithWhereWithoutBatchInput = {
    where: DocumentScalarWhereInput
    data: XOR<DocumentUpdateManyMutationInput, DocumentUncheckedUpdateManyWithoutBatchInput>
  }

  export type ExportUpsertWithWhereUniqueWithoutBatchInput = {
    where: ExportWhereUniqueInput
    update: XOR<ExportUpdateWithoutBatchInput, ExportUncheckedUpdateWithoutBatchInput>
    create: XOR<ExportCreateWithoutBatchInput, ExportUncheckedCreateWithoutBatchInput>
  }

  export type ExportUpdateWithWhereUniqueWithoutBatchInput = {
    where: ExportWhereUniqueInput
    data: XOR<ExportUpdateWithoutBatchInput, ExportUncheckedUpdateWithoutBatchInput>
  }

  export type ExportUpdateManyWithWhereWithoutBatchInput = {
    where: ExportScalarWhereInput
    data: XOR<ExportUpdateManyMutationInput, ExportUncheckedUpdateManyWithoutBatchInput>
  }

  export type BatchCreateWithoutDocumentsInput = {
    id?: string
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    date_format?: $Enums.DateFormat
    name: string
    processing_completed_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    user: UserCreateNestedOneWithoutBatchesInput
    template?: TemplateCreateNestedOneWithoutBatchesInput
    exports?: ExportCreateNestedManyWithoutBatchInput
  }

  export type BatchUncheckedCreateWithoutDocumentsInput = {
    id?: string
    user_id: string
    template_id?: string | null
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    date_format?: $Enums.DateFormat
    name: string
    processing_completed_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    exports?: ExportUncheckedCreateNestedManyWithoutBatchInput
  }

  export type BatchCreateOrConnectWithoutDocumentsInput = {
    where: BatchWhereUniqueInput
    create: XOR<BatchCreateWithoutDocumentsInput, BatchUncheckedCreateWithoutDocumentsInput>
  }

  export type UserCreateWithoutDocumentsInput = {
    id?: string
    email: string
    password: string
    role?: $Enums.AuthRole
    created_at?: Date | string
    updated_at?: Date | string
    sessions?: SessionCreateNestedManyWithoutUserInput
    password_reset_tokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
    templates?: TemplateCreateNestedManyWithoutUserInput
    batches?: BatchCreateNestedManyWithoutUserInput
    exports?: ExportCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutDocumentsInput = {
    id?: string
    email: string
    password: string
    role?: $Enums.AuthRole
    created_at?: Date | string
    updated_at?: Date | string
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    password_reset_tokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
    templates?: TemplateUncheckedCreateNestedManyWithoutUserInput
    batches?: BatchUncheckedCreateNestedManyWithoutUserInput
    exports?: ExportUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutDocumentsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutDocumentsInput, UserUncheckedCreateWithoutDocumentsInput>
  }

  export type DocumentPageCreateWithoutDocumentInput = {
    id?: string
    page_number: number
    text: string
    source: $Enums.PageTextSource
  }

  export type DocumentPageUncheckedCreateWithoutDocumentInput = {
    id?: string
    page_number: number
    text: string
    source: $Enums.PageTextSource
  }

  export type DocumentPageCreateOrConnectWithoutDocumentInput = {
    where: DocumentPageWhereUniqueInput
    create: XOR<DocumentPageCreateWithoutDocumentInput, DocumentPageUncheckedCreateWithoutDocumentInput>
  }

  export type DocumentPageCreateManyDocumentInputEnvelope = {
    data: DocumentPageCreateManyDocumentInput | DocumentPageCreateManyDocumentInput[]
    skipDuplicates?: boolean
  }

  export type ExtractedFieldCreateWithoutDocumentInput = {
    id?: string
    column_key: string
    ai_value?: string | null
    value?: string | null
    confidence?: number | null
    page_number?: number | null
    source_label?: string | null
    mapping_uncertain?: boolean
    is_edited?: boolean
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ExtractedFieldUncheckedCreateWithoutDocumentInput = {
    id?: string
    column_key: string
    ai_value?: string | null
    value?: string | null
    confidence?: number | null
    page_number?: number | null
    source_label?: string | null
    mapping_uncertain?: boolean
    is_edited?: boolean
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ExtractedFieldCreateOrConnectWithoutDocumentInput = {
    where: ExtractedFieldWhereUniqueInput
    create: XOR<ExtractedFieldCreateWithoutDocumentInput, ExtractedFieldUncheckedCreateWithoutDocumentInput>
  }

  export type ExtractedFieldCreateManyDocumentInputEnvelope = {
    data: ExtractedFieldCreateManyDocumentInput | ExtractedFieldCreateManyDocumentInput[]
    skipDuplicates?: boolean
  }

  export type ExtractionRunCreateWithoutDocumentInput = {
    id?: string
    model: string
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    result: JsonNullValueInput | InputJsonValue
    input_tokens?: number | null
    output_tokens?: number | null
    created_at?: Date | string
  }

  export type ExtractionRunUncheckedCreateWithoutDocumentInput = {
    id?: string
    model: string
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    result: JsonNullValueInput | InputJsonValue
    input_tokens?: number | null
    output_tokens?: number | null
    created_at?: Date | string
  }

  export type ExtractionRunCreateOrConnectWithoutDocumentInput = {
    where: ExtractionRunWhereUniqueInput
    create: XOR<ExtractionRunCreateWithoutDocumentInput, ExtractionRunUncheckedCreateWithoutDocumentInput>
  }

  export type ExtractionRunCreateManyDocumentInputEnvelope = {
    data: ExtractionRunCreateManyDocumentInput | ExtractionRunCreateManyDocumentInput[]
    skipDuplicates?: boolean
  }

  export type FieldChangeCreateWithoutDocumentInput = {
    id?: string
    batch_id: string
    user_id?: string | null
    column_key: string
    column_name: string
    old_value?: string | null
    new_value?: string | null
    source: $Enums.FieldChangeSource
    created_at?: Date | string
  }

  export type FieldChangeUncheckedCreateWithoutDocumentInput = {
    id?: string
    batch_id: string
    user_id?: string | null
    column_key: string
    column_name: string
    old_value?: string | null
    new_value?: string | null
    source: $Enums.FieldChangeSource
    created_at?: Date | string
  }

  export type FieldChangeCreateOrConnectWithoutDocumentInput = {
    where: FieldChangeWhereUniqueInput
    create: XOR<FieldChangeCreateWithoutDocumentInput, FieldChangeUncheckedCreateWithoutDocumentInput>
  }

  export type FieldChangeCreateManyDocumentInputEnvelope = {
    data: FieldChangeCreateManyDocumentInput | FieldChangeCreateManyDocumentInput[]
    skipDuplicates?: boolean
  }

  export type BatchUpsertWithoutDocumentsInput = {
    update: XOR<BatchUpdateWithoutDocumentsInput, BatchUncheckedUpdateWithoutDocumentsInput>
    create: XOR<BatchCreateWithoutDocumentsInput, BatchUncheckedCreateWithoutDocumentsInput>
    where?: BatchWhereInput
  }

  export type BatchUpdateToOneWithWhereWithoutDocumentsInput = {
    where?: BatchWhereInput
    data: XOR<BatchUpdateWithoutDocumentsInput, BatchUncheckedUpdateWithoutDocumentsInput>
  }

  export type BatchUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    name?: StringFieldUpdateOperationsInput | string
    processing_completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutBatchesNestedInput
    template?: TemplateUpdateOneWithoutBatchesNestedInput
    exports?: ExportUpdateManyWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    template_id?: NullableStringFieldUpdateOperationsInput | string | null
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    name?: StringFieldUpdateOperationsInput | string
    processing_completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    exports?: ExportUncheckedUpdateManyWithoutBatchNestedInput
  }

  export type UserUpsertWithoutDocumentsInput = {
    update: XOR<UserUpdateWithoutDocumentsInput, UserUncheckedUpdateWithoutDocumentsInput>
    create: XOR<UserCreateWithoutDocumentsInput, UserUncheckedCreateWithoutDocumentsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutDocumentsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutDocumentsInput, UserUncheckedUpdateWithoutDocumentsInput>
  }

  export type UserUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUpdateManyWithoutUserNestedInput
    password_reset_tokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
    templates?: TemplateUpdateManyWithoutUserNestedInput
    batches?: BatchUpdateManyWithoutUserNestedInput
    exports?: ExportUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    password_reset_tokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
    templates?: TemplateUncheckedUpdateManyWithoutUserNestedInput
    batches?: BatchUncheckedUpdateManyWithoutUserNestedInput
    exports?: ExportUncheckedUpdateManyWithoutUserNestedInput
  }

  export type DocumentPageUpsertWithWhereUniqueWithoutDocumentInput = {
    where: DocumentPageWhereUniqueInput
    update: XOR<DocumentPageUpdateWithoutDocumentInput, DocumentPageUncheckedUpdateWithoutDocumentInput>
    create: XOR<DocumentPageCreateWithoutDocumentInput, DocumentPageUncheckedCreateWithoutDocumentInput>
  }

  export type DocumentPageUpdateWithWhereUniqueWithoutDocumentInput = {
    where: DocumentPageWhereUniqueInput
    data: XOR<DocumentPageUpdateWithoutDocumentInput, DocumentPageUncheckedUpdateWithoutDocumentInput>
  }

  export type DocumentPageUpdateManyWithWhereWithoutDocumentInput = {
    where: DocumentPageScalarWhereInput
    data: XOR<DocumentPageUpdateManyMutationInput, DocumentPageUncheckedUpdateManyWithoutDocumentInput>
  }

  export type DocumentPageScalarWhereInput = {
    AND?: DocumentPageScalarWhereInput | DocumentPageScalarWhereInput[]
    OR?: DocumentPageScalarWhereInput[]
    NOT?: DocumentPageScalarWhereInput | DocumentPageScalarWhereInput[]
    id?: StringFilter<"DocumentPage"> | string
    document_id?: StringFilter<"DocumentPage"> | string
    page_number?: IntFilter<"DocumentPage"> | number
    text?: StringFilter<"DocumentPage"> | string
    source?: EnumPageTextSourceFilter<"DocumentPage"> | $Enums.PageTextSource
  }

  export type ExtractedFieldUpsertWithWhereUniqueWithoutDocumentInput = {
    where: ExtractedFieldWhereUniqueInput
    update: XOR<ExtractedFieldUpdateWithoutDocumentInput, ExtractedFieldUncheckedUpdateWithoutDocumentInput>
    create: XOR<ExtractedFieldCreateWithoutDocumentInput, ExtractedFieldUncheckedCreateWithoutDocumentInput>
  }

  export type ExtractedFieldUpdateWithWhereUniqueWithoutDocumentInput = {
    where: ExtractedFieldWhereUniqueInput
    data: XOR<ExtractedFieldUpdateWithoutDocumentInput, ExtractedFieldUncheckedUpdateWithoutDocumentInput>
  }

  export type ExtractedFieldUpdateManyWithWhereWithoutDocumentInput = {
    where: ExtractedFieldScalarWhereInput
    data: XOR<ExtractedFieldUpdateManyMutationInput, ExtractedFieldUncheckedUpdateManyWithoutDocumentInput>
  }

  export type ExtractedFieldScalarWhereInput = {
    AND?: ExtractedFieldScalarWhereInput | ExtractedFieldScalarWhereInput[]
    OR?: ExtractedFieldScalarWhereInput[]
    NOT?: ExtractedFieldScalarWhereInput | ExtractedFieldScalarWhereInput[]
    id?: StringFilter<"ExtractedField"> | string
    document_id?: StringFilter<"ExtractedField"> | string
    column_key?: StringFilter<"ExtractedField"> | string
    ai_value?: StringNullableFilter<"ExtractedField"> | string | null
    value?: StringNullableFilter<"ExtractedField"> | string | null
    confidence?: FloatNullableFilter<"ExtractedField"> | number | null
    page_number?: IntNullableFilter<"ExtractedField"> | number | null
    source_label?: StringNullableFilter<"ExtractedField"> | string | null
    mapping_uncertain?: BoolFilter<"ExtractedField"> | boolean
    is_edited?: BoolFilter<"ExtractedField"> | boolean
    created_at?: DateTimeFilter<"ExtractedField"> | Date | string
    updated_at?: DateTimeFilter<"ExtractedField"> | Date | string
  }

  export type ExtractionRunUpsertWithWhereUniqueWithoutDocumentInput = {
    where: ExtractionRunWhereUniqueInput
    update: XOR<ExtractionRunUpdateWithoutDocumentInput, ExtractionRunUncheckedUpdateWithoutDocumentInput>
    create: XOR<ExtractionRunCreateWithoutDocumentInput, ExtractionRunUncheckedCreateWithoutDocumentInput>
  }

  export type ExtractionRunUpdateWithWhereUniqueWithoutDocumentInput = {
    where: ExtractionRunWhereUniqueInput
    data: XOR<ExtractionRunUpdateWithoutDocumentInput, ExtractionRunUncheckedUpdateWithoutDocumentInput>
  }

  export type ExtractionRunUpdateManyWithWhereWithoutDocumentInput = {
    where: ExtractionRunScalarWhereInput
    data: XOR<ExtractionRunUpdateManyMutationInput, ExtractionRunUncheckedUpdateManyWithoutDocumentInput>
  }

  export type ExtractionRunScalarWhereInput = {
    AND?: ExtractionRunScalarWhereInput | ExtractionRunScalarWhereInput[]
    OR?: ExtractionRunScalarWhereInput[]
    NOT?: ExtractionRunScalarWhereInput | ExtractionRunScalarWhereInput[]
    id?: StringFilter<"ExtractionRun"> | string
    document_id?: StringFilter<"ExtractionRun"> | string
    model?: StringFilter<"ExtractionRun"> | string
    template_name?: StringFilter<"ExtractionRun"> | string
    columns?: JsonFilter<"ExtractionRun">
    result?: JsonFilter<"ExtractionRun">
    input_tokens?: IntNullableFilter<"ExtractionRun"> | number | null
    output_tokens?: IntNullableFilter<"ExtractionRun"> | number | null
    created_at?: DateTimeFilter<"ExtractionRun"> | Date | string
  }

  export type FieldChangeUpsertWithWhereUniqueWithoutDocumentInput = {
    where: FieldChangeWhereUniqueInput
    update: XOR<FieldChangeUpdateWithoutDocumentInput, FieldChangeUncheckedUpdateWithoutDocumentInput>
    create: XOR<FieldChangeCreateWithoutDocumentInput, FieldChangeUncheckedCreateWithoutDocumentInput>
  }

  export type FieldChangeUpdateWithWhereUniqueWithoutDocumentInput = {
    where: FieldChangeWhereUniqueInput
    data: XOR<FieldChangeUpdateWithoutDocumentInput, FieldChangeUncheckedUpdateWithoutDocumentInput>
  }

  export type FieldChangeUpdateManyWithWhereWithoutDocumentInput = {
    where: FieldChangeScalarWhereInput
    data: XOR<FieldChangeUpdateManyMutationInput, FieldChangeUncheckedUpdateManyWithoutDocumentInput>
  }

  export type FieldChangeScalarWhereInput = {
    AND?: FieldChangeScalarWhereInput | FieldChangeScalarWhereInput[]
    OR?: FieldChangeScalarWhereInput[]
    NOT?: FieldChangeScalarWhereInput | FieldChangeScalarWhereInput[]
    id?: StringFilter<"FieldChange"> | string
    document_id?: StringFilter<"FieldChange"> | string
    batch_id?: StringFilter<"FieldChange"> | string
    user_id?: StringNullableFilter<"FieldChange"> | string | null
    column_key?: StringFilter<"FieldChange"> | string
    column_name?: StringFilter<"FieldChange"> | string
    old_value?: StringNullableFilter<"FieldChange"> | string | null
    new_value?: StringNullableFilter<"FieldChange"> | string | null
    source?: EnumFieldChangeSourceFilter<"FieldChange"> | $Enums.FieldChangeSource
    created_at?: DateTimeFilter<"FieldChange"> | Date | string
  }

  export type DocumentCreateWithoutPagesInput = {
    id?: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    batch: BatchCreateNestedOneWithoutDocumentsInput
    user: UserCreateNestedOneWithoutDocumentsInput
    fields?: ExtractedFieldCreateNestedManyWithoutDocumentInput
    extraction_runs?: ExtractionRunCreateNestedManyWithoutDocumentInput
    changes?: FieldChangeCreateNestedManyWithoutDocumentInput
  }

  export type DocumentUncheckedCreateWithoutPagesInput = {
    id?: string
    batch_id: string
    user_id: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    fields?: ExtractedFieldUncheckedCreateNestedManyWithoutDocumentInput
    extraction_runs?: ExtractionRunUncheckedCreateNestedManyWithoutDocumentInput
    changes?: FieldChangeUncheckedCreateNestedManyWithoutDocumentInput
  }

  export type DocumentCreateOrConnectWithoutPagesInput = {
    where: DocumentWhereUniqueInput
    create: XOR<DocumentCreateWithoutPagesInput, DocumentUncheckedCreateWithoutPagesInput>
  }

  export type DocumentUpsertWithoutPagesInput = {
    update: XOR<DocumentUpdateWithoutPagesInput, DocumentUncheckedUpdateWithoutPagesInput>
    create: XOR<DocumentCreateWithoutPagesInput, DocumentUncheckedCreateWithoutPagesInput>
    where?: DocumentWhereInput
  }

  export type DocumentUpdateToOneWithWhereWithoutPagesInput = {
    where?: DocumentWhereInput
    data: XOR<DocumentUpdateWithoutPagesInput, DocumentUncheckedUpdateWithoutPagesInput>
  }

  export type DocumentUpdateWithoutPagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    batch?: BatchUpdateOneRequiredWithoutDocumentsNestedInput
    user?: UserUpdateOneRequiredWithoutDocumentsNestedInput
    fields?: ExtractedFieldUpdateManyWithoutDocumentNestedInput
    extraction_runs?: ExtractionRunUpdateManyWithoutDocumentNestedInput
    changes?: FieldChangeUpdateManyWithoutDocumentNestedInput
  }

  export type DocumentUncheckedUpdateWithoutPagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    fields?: ExtractedFieldUncheckedUpdateManyWithoutDocumentNestedInput
    extraction_runs?: ExtractionRunUncheckedUpdateManyWithoutDocumentNestedInput
    changes?: FieldChangeUncheckedUpdateManyWithoutDocumentNestedInput
  }

  export type DocumentCreateWithoutFieldsInput = {
    id?: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    batch: BatchCreateNestedOneWithoutDocumentsInput
    user: UserCreateNestedOneWithoutDocumentsInput
    pages?: DocumentPageCreateNestedManyWithoutDocumentInput
    extraction_runs?: ExtractionRunCreateNestedManyWithoutDocumentInput
    changes?: FieldChangeCreateNestedManyWithoutDocumentInput
  }

  export type DocumentUncheckedCreateWithoutFieldsInput = {
    id?: string
    batch_id: string
    user_id: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    pages?: DocumentPageUncheckedCreateNestedManyWithoutDocumentInput
    extraction_runs?: ExtractionRunUncheckedCreateNestedManyWithoutDocumentInput
    changes?: FieldChangeUncheckedCreateNestedManyWithoutDocumentInput
  }

  export type DocumentCreateOrConnectWithoutFieldsInput = {
    where: DocumentWhereUniqueInput
    create: XOR<DocumentCreateWithoutFieldsInput, DocumentUncheckedCreateWithoutFieldsInput>
  }

  export type DocumentUpsertWithoutFieldsInput = {
    update: XOR<DocumentUpdateWithoutFieldsInput, DocumentUncheckedUpdateWithoutFieldsInput>
    create: XOR<DocumentCreateWithoutFieldsInput, DocumentUncheckedCreateWithoutFieldsInput>
    where?: DocumentWhereInput
  }

  export type DocumentUpdateToOneWithWhereWithoutFieldsInput = {
    where?: DocumentWhereInput
    data: XOR<DocumentUpdateWithoutFieldsInput, DocumentUncheckedUpdateWithoutFieldsInput>
  }

  export type DocumentUpdateWithoutFieldsInput = {
    id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    batch?: BatchUpdateOneRequiredWithoutDocumentsNestedInput
    user?: UserUpdateOneRequiredWithoutDocumentsNestedInput
    pages?: DocumentPageUpdateManyWithoutDocumentNestedInput
    extraction_runs?: ExtractionRunUpdateManyWithoutDocumentNestedInput
    changes?: FieldChangeUpdateManyWithoutDocumentNestedInput
  }

  export type DocumentUncheckedUpdateWithoutFieldsInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pages?: DocumentPageUncheckedUpdateManyWithoutDocumentNestedInput
    extraction_runs?: ExtractionRunUncheckedUpdateManyWithoutDocumentNestedInput
    changes?: FieldChangeUncheckedUpdateManyWithoutDocumentNestedInput
  }

  export type DocumentCreateWithoutExtraction_runsInput = {
    id?: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    batch: BatchCreateNestedOneWithoutDocumentsInput
    user: UserCreateNestedOneWithoutDocumentsInput
    pages?: DocumentPageCreateNestedManyWithoutDocumentInput
    fields?: ExtractedFieldCreateNestedManyWithoutDocumentInput
    changes?: FieldChangeCreateNestedManyWithoutDocumentInput
  }

  export type DocumentUncheckedCreateWithoutExtraction_runsInput = {
    id?: string
    batch_id: string
    user_id: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    pages?: DocumentPageUncheckedCreateNestedManyWithoutDocumentInput
    fields?: ExtractedFieldUncheckedCreateNestedManyWithoutDocumentInput
    changes?: FieldChangeUncheckedCreateNestedManyWithoutDocumentInput
  }

  export type DocumentCreateOrConnectWithoutExtraction_runsInput = {
    where: DocumentWhereUniqueInput
    create: XOR<DocumentCreateWithoutExtraction_runsInput, DocumentUncheckedCreateWithoutExtraction_runsInput>
  }

  export type DocumentUpsertWithoutExtraction_runsInput = {
    update: XOR<DocumentUpdateWithoutExtraction_runsInput, DocumentUncheckedUpdateWithoutExtraction_runsInput>
    create: XOR<DocumentCreateWithoutExtraction_runsInput, DocumentUncheckedCreateWithoutExtraction_runsInput>
    where?: DocumentWhereInput
  }

  export type DocumentUpdateToOneWithWhereWithoutExtraction_runsInput = {
    where?: DocumentWhereInput
    data: XOR<DocumentUpdateWithoutExtraction_runsInput, DocumentUncheckedUpdateWithoutExtraction_runsInput>
  }

  export type DocumentUpdateWithoutExtraction_runsInput = {
    id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    batch?: BatchUpdateOneRequiredWithoutDocumentsNestedInput
    user?: UserUpdateOneRequiredWithoutDocumentsNestedInput
    pages?: DocumentPageUpdateManyWithoutDocumentNestedInput
    fields?: ExtractedFieldUpdateManyWithoutDocumentNestedInput
    changes?: FieldChangeUpdateManyWithoutDocumentNestedInput
  }

  export type DocumentUncheckedUpdateWithoutExtraction_runsInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pages?: DocumentPageUncheckedUpdateManyWithoutDocumentNestedInput
    fields?: ExtractedFieldUncheckedUpdateManyWithoutDocumentNestedInput
    changes?: FieldChangeUncheckedUpdateManyWithoutDocumentNestedInput
  }

  export type DocumentCreateWithoutChangesInput = {
    id?: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    batch: BatchCreateNestedOneWithoutDocumentsInput
    user: UserCreateNestedOneWithoutDocumentsInput
    pages?: DocumentPageCreateNestedManyWithoutDocumentInput
    fields?: ExtractedFieldCreateNestedManyWithoutDocumentInput
    extraction_runs?: ExtractionRunCreateNestedManyWithoutDocumentInput
  }

  export type DocumentUncheckedCreateWithoutChangesInput = {
    id?: string
    batch_id: string
    user_id: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    pages?: DocumentPageUncheckedCreateNestedManyWithoutDocumentInput
    fields?: ExtractedFieldUncheckedCreateNestedManyWithoutDocumentInput
    extraction_runs?: ExtractionRunUncheckedCreateNestedManyWithoutDocumentInput
  }

  export type DocumentCreateOrConnectWithoutChangesInput = {
    where: DocumentWhereUniqueInput
    create: XOR<DocumentCreateWithoutChangesInput, DocumentUncheckedCreateWithoutChangesInput>
  }

  export type DocumentUpsertWithoutChangesInput = {
    update: XOR<DocumentUpdateWithoutChangesInput, DocumentUncheckedUpdateWithoutChangesInput>
    create: XOR<DocumentCreateWithoutChangesInput, DocumentUncheckedCreateWithoutChangesInput>
    where?: DocumentWhereInput
  }

  export type DocumentUpdateToOneWithWhereWithoutChangesInput = {
    where?: DocumentWhereInput
    data: XOR<DocumentUpdateWithoutChangesInput, DocumentUncheckedUpdateWithoutChangesInput>
  }

  export type DocumentUpdateWithoutChangesInput = {
    id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    batch?: BatchUpdateOneRequiredWithoutDocumentsNestedInput
    user?: UserUpdateOneRequiredWithoutDocumentsNestedInput
    pages?: DocumentPageUpdateManyWithoutDocumentNestedInput
    fields?: ExtractedFieldUpdateManyWithoutDocumentNestedInput
    extraction_runs?: ExtractionRunUpdateManyWithoutDocumentNestedInput
  }

  export type DocumentUncheckedUpdateWithoutChangesInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pages?: DocumentPageUncheckedUpdateManyWithoutDocumentNestedInput
    fields?: ExtractedFieldUncheckedUpdateManyWithoutDocumentNestedInput
    extraction_runs?: ExtractionRunUncheckedUpdateManyWithoutDocumentNestedInput
  }

  export type BatchCreateWithoutExportsInput = {
    id?: string
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    date_format?: $Enums.DateFormat
    name: string
    processing_completed_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    user: UserCreateNestedOneWithoutBatchesInput
    template?: TemplateCreateNestedOneWithoutBatchesInput
    documents?: DocumentCreateNestedManyWithoutBatchInput
  }

  export type BatchUncheckedCreateWithoutExportsInput = {
    id?: string
    user_id: string
    template_id?: string | null
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    date_format?: $Enums.DateFormat
    name: string
    processing_completed_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
    documents?: DocumentUncheckedCreateNestedManyWithoutBatchInput
  }

  export type BatchCreateOrConnectWithoutExportsInput = {
    where: BatchWhereUniqueInput
    create: XOR<BatchCreateWithoutExportsInput, BatchUncheckedCreateWithoutExportsInput>
  }

  export type UserCreateWithoutExportsInput = {
    id?: string
    email: string
    password: string
    role?: $Enums.AuthRole
    created_at?: Date | string
    updated_at?: Date | string
    sessions?: SessionCreateNestedManyWithoutUserInput
    password_reset_tokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
    templates?: TemplateCreateNestedManyWithoutUserInput
    batches?: BatchCreateNestedManyWithoutUserInput
    documents?: DocumentCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutExportsInput = {
    id?: string
    email: string
    password: string
    role?: $Enums.AuthRole
    created_at?: Date | string
    updated_at?: Date | string
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    password_reset_tokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
    templates?: TemplateUncheckedCreateNestedManyWithoutUserInput
    batches?: BatchUncheckedCreateNestedManyWithoutUserInput
    documents?: DocumentUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutExportsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutExportsInput, UserUncheckedCreateWithoutExportsInput>
  }

  export type BatchUpsertWithoutExportsInput = {
    update: XOR<BatchUpdateWithoutExportsInput, BatchUncheckedUpdateWithoutExportsInput>
    create: XOR<BatchCreateWithoutExportsInput, BatchUncheckedCreateWithoutExportsInput>
    where?: BatchWhereInput
  }

  export type BatchUpdateToOneWithWhereWithoutExportsInput = {
    where?: BatchWhereInput
    data: XOR<BatchUpdateWithoutExportsInput, BatchUncheckedUpdateWithoutExportsInput>
  }

  export type BatchUpdateWithoutExportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    name?: StringFieldUpdateOperationsInput | string
    processing_completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutBatchesNestedInput
    template?: TemplateUpdateOneWithoutBatchesNestedInput
    documents?: DocumentUpdateManyWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateWithoutExportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    template_id?: NullableStringFieldUpdateOperationsInput | string | null
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    name?: StringFieldUpdateOperationsInput | string
    processing_completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    documents?: DocumentUncheckedUpdateManyWithoutBatchNestedInput
  }

  export type UserUpsertWithoutExportsInput = {
    update: XOR<UserUpdateWithoutExportsInput, UserUncheckedUpdateWithoutExportsInput>
    create: XOR<UserCreateWithoutExportsInput, UserUncheckedCreateWithoutExportsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutExportsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutExportsInput, UserUncheckedUpdateWithoutExportsInput>
  }

  export type UserUpdateWithoutExportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUpdateManyWithoutUserNestedInput
    password_reset_tokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
    templates?: TemplateUpdateManyWithoutUserNestedInput
    batches?: BatchUpdateManyWithoutUserNestedInput
    documents?: DocumentUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutExportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumAuthRoleFieldUpdateOperationsInput | $Enums.AuthRole
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    password_reset_tokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
    templates?: TemplateUncheckedUpdateManyWithoutUserNestedInput
    batches?: BatchUncheckedUpdateManyWithoutUserNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutUserNestedInput
  }

  export type SessionCreateManyUserInput = {
    id?: string
    expires_at: Date | string
    revoked_at?: Date | string | null
    created_at?: Date | string
  }

  export type PasswordResetTokenCreateManyUserInput = {
    id?: string
    token_hash: string
    expires_at: Date | string
    used_at?: Date | string | null
    created_at?: Date | string
  }

  export type TemplateCreateManyUserInput = {
    id?: string
    name: string
    description?: string | null
    date_format?: $Enums.DateFormat
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type BatchCreateManyUserInput = {
    id?: string
    template_id?: string | null
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    date_format?: $Enums.DateFormat
    name: string
    processing_completed_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type DocumentCreateManyUserInput = {
    id?: string
    batch_id: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ExportCreateManyUserInput = {
    id?: string
    batch_id: string
    file_name: string
    record_count: number
    columns: JsonNullValueInput | InputJsonValue
    rows: JsonNullValueInput | InputJsonValue
    date_format: $Enums.DateFormat
    created_at?: Date | string
  }

  export type SessionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    revoked_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    revoked_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    revoked_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token_hash?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    used_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token_hash?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    used_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token_hash?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    used_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TemplateUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    columns?: TemplateColumnUpdateManyWithoutTemplateNestedInput
    batches?: BatchUpdateManyWithoutTemplateNestedInput
  }

  export type TemplateUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    columns?: TemplateColumnUncheckedUpdateManyWithoutTemplateNestedInput
    batches?: BatchUncheckedUpdateManyWithoutTemplateNestedInput
  }

  export type TemplateUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BatchUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    name?: StringFieldUpdateOperationsInput | string
    processing_completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    template?: TemplateUpdateOneWithoutBatchesNestedInput
    documents?: DocumentUpdateManyWithoutBatchNestedInput
    exports?: ExportUpdateManyWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    template_id?: NullableStringFieldUpdateOperationsInput | string | null
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    name?: StringFieldUpdateOperationsInput | string
    processing_completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    documents?: DocumentUncheckedUpdateManyWithoutBatchNestedInput
    exports?: ExportUncheckedUpdateManyWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    template_id?: NullableStringFieldUpdateOperationsInput | string | null
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    name?: StringFieldUpdateOperationsInput | string
    processing_completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    batch?: BatchUpdateOneRequiredWithoutDocumentsNestedInput
    pages?: DocumentPageUpdateManyWithoutDocumentNestedInput
    fields?: ExtractedFieldUpdateManyWithoutDocumentNestedInput
    extraction_runs?: ExtractionRunUpdateManyWithoutDocumentNestedInput
    changes?: FieldChangeUpdateManyWithoutDocumentNestedInput
  }

  export type DocumentUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pages?: DocumentPageUncheckedUpdateManyWithoutDocumentNestedInput
    fields?: ExtractedFieldUncheckedUpdateManyWithoutDocumentNestedInput
    extraction_runs?: ExtractionRunUncheckedUpdateManyWithoutDocumentNestedInput
    changes?: FieldChangeUncheckedUpdateManyWithoutDocumentNestedInput
  }

  export type DocumentUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExportUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    record_count?: IntFieldUpdateOperationsInput | number
    columns?: JsonNullValueInput | InputJsonValue
    rows?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    batch?: BatchUpdateOneRequiredWithoutExportsNestedInput
  }

  export type ExportUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    record_count?: IntFieldUpdateOperationsInput | number
    columns?: JsonNullValueInput | InputJsonValue
    rows?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExportUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    record_count?: IntFieldUpdateOperationsInput | number
    columns?: JsonNullValueInput | InputJsonValue
    rows?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TemplateColumnCreateManyTemplateInput = {
    id?: string
    position: number
    name: string
    type?: $Enums.ColumnType
    semantic?: $Enums.ColumnSemantic
    required?: boolean
    description?: string | null
  }

  export type BatchCreateManyTemplateInput = {
    id?: string
    user_id: string
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    date_format?: $Enums.DateFormat
    name: string
    processing_completed_at?: Date | string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type TemplateColumnUpdateWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumColumnTypeFieldUpdateOperationsInput | $Enums.ColumnType
    semantic?: EnumColumnSemanticFieldUpdateOperationsInput | $Enums.ColumnSemantic
    required?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TemplateColumnUncheckedUpdateWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumColumnTypeFieldUpdateOperationsInput | $Enums.ColumnType
    semantic?: EnumColumnSemanticFieldUpdateOperationsInput | $Enums.ColumnSemantic
    required?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TemplateColumnUncheckedUpdateManyWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumColumnTypeFieldUpdateOperationsInput | $Enums.ColumnType
    semantic?: EnumColumnSemanticFieldUpdateOperationsInput | $Enums.ColumnSemantic
    required?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type BatchUpdateWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    name?: StringFieldUpdateOperationsInput | string
    processing_completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutBatchesNestedInput
    documents?: DocumentUpdateManyWithoutBatchNestedInput
    exports?: ExportUpdateManyWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    name?: StringFieldUpdateOperationsInput | string
    processing_completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    documents?: DocumentUncheckedUpdateManyWithoutBatchNestedInput
    exports?: ExportUncheckedUpdateManyWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateManyWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    name?: StringFieldUpdateOperationsInput | string
    processing_completed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentCreateManyBatchInput = {
    id?: string
    user_id: string
    file_name: string
    mime_type: string
    file_type: string
    size_bytes: number
    page_count?: number | null
    content_hash: string
    status?: $Enums.DocumentStatus
    attempts?: number
    last_error?: string | null
    needs_file?: boolean
    next_attempt_at?: Date | string | null
    processing_started_at?: Date | string | null
    text_extracted_at?: Date | string | null
    processed_at?: Date | string | null
    approved_at?: Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: number
    warning_count?: number
    missing_count?: number
    low_confidence_count?: number
    is_duplicate?: boolean
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ExportCreateManyBatchInput = {
    id?: string
    user_id: string
    file_name: string
    record_count: number
    columns: JsonNullValueInput | InputJsonValue
    rows: JsonNullValueInput | InputJsonValue
    date_format: $Enums.DateFormat
    created_at?: Date | string
  }

  export type DocumentUpdateWithoutBatchInput = {
    id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutDocumentsNestedInput
    pages?: DocumentPageUpdateManyWithoutDocumentNestedInput
    fields?: ExtractedFieldUpdateManyWithoutDocumentNestedInput
    extraction_runs?: ExtractionRunUpdateManyWithoutDocumentNestedInput
    changes?: FieldChangeUpdateManyWithoutDocumentNestedInput
  }

  export type DocumentUncheckedUpdateWithoutBatchInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pages?: DocumentPageUncheckedUpdateManyWithoutDocumentNestedInput
    fields?: ExtractedFieldUncheckedUpdateManyWithoutDocumentNestedInput
    extraction_runs?: ExtractionRunUncheckedUpdateManyWithoutDocumentNestedInput
    changes?: FieldChangeUncheckedUpdateManyWithoutDocumentNestedInput
  }

  export type DocumentUncheckedUpdateManyWithoutBatchInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    mime_type?: StringFieldUpdateOperationsInput | string
    file_type?: StringFieldUpdateOperationsInput | string
    size_bytes?: IntFieldUpdateOperationsInput | number
    page_count?: NullableIntFieldUpdateOperationsInput | number | null
    content_hash?: StringFieldUpdateOperationsInput | string
    status?: EnumDocumentStatusFieldUpdateOperationsInput | $Enums.DocumentStatus
    attempts?: IntFieldUpdateOperationsInput | number
    last_error?: NullableStringFieldUpdateOperationsInput | string | null
    needs_file?: BoolFieldUpdateOperationsInput | boolean
    next_attempt_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processing_started_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    text_extracted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    issues?: JsonNullValueInput | InputJsonValue
    error_count?: IntFieldUpdateOperationsInput | number
    warning_count?: IntFieldUpdateOperationsInput | number
    missing_count?: IntFieldUpdateOperationsInput | number
    low_confidence_count?: IntFieldUpdateOperationsInput | number
    is_duplicate?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExportUpdateWithoutBatchInput = {
    id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    record_count?: IntFieldUpdateOperationsInput | number
    columns?: JsonNullValueInput | InputJsonValue
    rows?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutExportsNestedInput
  }

  export type ExportUncheckedUpdateWithoutBatchInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    record_count?: IntFieldUpdateOperationsInput | number
    columns?: JsonNullValueInput | InputJsonValue
    rows?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExportUncheckedUpdateManyWithoutBatchInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    file_name?: StringFieldUpdateOperationsInput | string
    record_count?: IntFieldUpdateOperationsInput | number
    columns?: JsonNullValueInput | InputJsonValue
    rows?: JsonNullValueInput | InputJsonValue
    date_format?: EnumDateFormatFieldUpdateOperationsInput | $Enums.DateFormat
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentPageCreateManyDocumentInput = {
    id?: string
    page_number: number
    text: string
    source: $Enums.PageTextSource
  }

  export type ExtractedFieldCreateManyDocumentInput = {
    id?: string
    column_key: string
    ai_value?: string | null
    value?: string | null
    confidence?: number | null
    page_number?: number | null
    source_label?: string | null
    mapping_uncertain?: boolean
    is_edited?: boolean
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ExtractionRunCreateManyDocumentInput = {
    id?: string
    model: string
    template_name: string
    columns: JsonNullValueInput | InputJsonValue
    result: JsonNullValueInput | InputJsonValue
    input_tokens?: number | null
    output_tokens?: number | null
    created_at?: Date | string
  }

  export type FieldChangeCreateManyDocumentInput = {
    id?: string
    batch_id: string
    user_id?: string | null
    column_key: string
    column_name: string
    old_value?: string | null
    new_value?: string | null
    source: $Enums.FieldChangeSource
    created_at?: Date | string
  }

  export type DocumentPageUpdateWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    page_number?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
    source?: EnumPageTextSourceFieldUpdateOperationsInput | $Enums.PageTextSource
  }

  export type DocumentPageUncheckedUpdateWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    page_number?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
    source?: EnumPageTextSourceFieldUpdateOperationsInput | $Enums.PageTextSource
  }

  export type DocumentPageUncheckedUpdateManyWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    page_number?: IntFieldUpdateOperationsInput | number
    text?: StringFieldUpdateOperationsInput | string
    source?: EnumPageTextSourceFieldUpdateOperationsInput | $Enums.PageTextSource
  }

  export type ExtractedFieldUpdateWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    column_key?: StringFieldUpdateOperationsInput | string
    ai_value?: NullableStringFieldUpdateOperationsInput | string | null
    value?: NullableStringFieldUpdateOperationsInput | string | null
    confidence?: NullableFloatFieldUpdateOperationsInput | number | null
    page_number?: NullableIntFieldUpdateOperationsInput | number | null
    source_label?: NullableStringFieldUpdateOperationsInput | string | null
    mapping_uncertain?: BoolFieldUpdateOperationsInput | boolean
    is_edited?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractedFieldUncheckedUpdateWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    column_key?: StringFieldUpdateOperationsInput | string
    ai_value?: NullableStringFieldUpdateOperationsInput | string | null
    value?: NullableStringFieldUpdateOperationsInput | string | null
    confidence?: NullableFloatFieldUpdateOperationsInput | number | null
    page_number?: NullableIntFieldUpdateOperationsInput | number | null
    source_label?: NullableStringFieldUpdateOperationsInput | string | null
    mapping_uncertain?: BoolFieldUpdateOperationsInput | boolean
    is_edited?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractedFieldUncheckedUpdateManyWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    column_key?: StringFieldUpdateOperationsInput | string
    ai_value?: NullableStringFieldUpdateOperationsInput | string | null
    value?: NullableStringFieldUpdateOperationsInput | string | null
    confidence?: NullableFloatFieldUpdateOperationsInput | number | null
    page_number?: NullableIntFieldUpdateOperationsInput | number | null
    source_label?: NullableStringFieldUpdateOperationsInput | string | null
    mapping_uncertain?: BoolFieldUpdateOperationsInput | boolean
    is_edited?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractionRunUpdateWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    result?: JsonNullValueInput | InputJsonValue
    input_tokens?: NullableIntFieldUpdateOperationsInput | number | null
    output_tokens?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractionRunUncheckedUpdateWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    result?: JsonNullValueInput | InputJsonValue
    input_tokens?: NullableIntFieldUpdateOperationsInput | number | null
    output_tokens?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractionRunUncheckedUpdateManyWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    template_name?: StringFieldUpdateOperationsInput | string
    columns?: JsonNullValueInput | InputJsonValue
    result?: JsonNullValueInput | InputJsonValue
    input_tokens?: NullableIntFieldUpdateOperationsInput | number | null
    output_tokens?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FieldChangeUpdateWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    user_id?: NullableStringFieldUpdateOperationsInput | string | null
    column_key?: StringFieldUpdateOperationsInput | string
    column_name?: StringFieldUpdateOperationsInput | string
    old_value?: NullableStringFieldUpdateOperationsInput | string | null
    new_value?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFieldChangeSourceFieldUpdateOperationsInput | $Enums.FieldChangeSource
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FieldChangeUncheckedUpdateWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    user_id?: NullableStringFieldUpdateOperationsInput | string | null
    column_key?: StringFieldUpdateOperationsInput | string
    column_name?: StringFieldUpdateOperationsInput | string
    old_value?: NullableStringFieldUpdateOperationsInput | string | null
    new_value?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFieldChangeSourceFieldUpdateOperationsInput | $Enums.FieldChangeSource
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FieldChangeUncheckedUpdateManyWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    batch_id?: StringFieldUpdateOperationsInput | string
    user_id?: NullableStringFieldUpdateOperationsInput | string | null
    column_key?: StringFieldUpdateOperationsInput | string
    column_name?: StringFieldUpdateOperationsInput | string
    old_value?: NullableStringFieldUpdateOperationsInput | string | null
    new_value?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFieldChangeSourceFieldUpdateOperationsInput | $Enums.FieldChangeSource
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}