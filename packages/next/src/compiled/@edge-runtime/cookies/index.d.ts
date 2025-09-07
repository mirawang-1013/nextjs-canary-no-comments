


interface CookieSerializeOptions {
    
    domain?: string | undefined;

    
    encode?(value: string): string;

    
    expires?: Date | undefined;
    
    httpOnly?: boolean | undefined;
    
    maxAge?: number | undefined;
    
    partitioned?: boolean | undefined;
    
    path?: string | undefined;
    
    priority?: "low" | "medium" | "high" | undefined;
    
    sameSite?: true | false | "lax" | "strict" | "none" | undefined;
    
    secure?: boolean | undefined;
}


interface CookieListItem extends Pick<CookieSerializeOptions, 'domain' | 'path' | 'secure' | 'sameSite' | 'partitioned'> {
    
    name: string;
    
    value: string;
    
    expires?: number | CookieSerializeOptions['expires'];
}

type ResponseCookie = CookieListItem & Pick<CookieSerializeOptions, 'httpOnly' | 'maxAge' | 'priority'>;

type RequestCookie = Pick<CookieListItem, 'name' | 'value'>;


declare class RequestCookies {
    constructor(requestHeaders: Headers);
    [Symbol.iterator](): MapIterator<[string, RequestCookie]>;
    
    get size(): number;
    get(...args: [name: string] | [RequestCookie]): RequestCookie | undefined;
    getAll(...args: [name: string] | [RequestCookie] | []): RequestCookie[];
    has(name: string): boolean;
    set(...args: [key: string, value: string] | [options: RequestCookie]): this;
    
    delete(
    
    names: string | string[]): boolean | boolean[];
    
    clear(): this;
    toString(): string;
}


declare class ResponseCookies {
    constructor(responseHeaders: Headers);
    
    get(...args: [key: string] | [options: ResponseCookie]): ResponseCookie | undefined;
    
    getAll(...args: [key: string] | [options: ResponseCookie] | []): ResponseCookie[];
    has(name: string): boolean;
    
    set(...args: [key: string, value: string, cookie?: Partial<ResponseCookie>] | [options: ResponseCookie]): this;
    
    delete(...args: [key: string] | [options: Omit<ResponseCookie, 'value' | 'expires'>]): this;
    toString(): string;
}

declare function stringifyCookie(c: ResponseCookie | RequestCookie): string;

declare function parseCookie(cookie: string): Map<string, string>;

declare function parseSetCookie(setCookie: string): undefined | ResponseCookie;

export { type CookieListItem, type RequestCookie, RequestCookies, type ResponseCookie, ResponseCookies, parseCookie, parseSetCookie, stringifyCookie };
