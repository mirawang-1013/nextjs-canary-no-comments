
declare class EventTarget<TEventMap extends Record<string, Event$1> = Record<string, Event$1>, TMode extends "standard" | "strict" = "standard"> {
	
	constructor();
	
	addEventListener<T extends string & keyof TEventMap>(type: T, callback?: EventTarget.EventListener<this, TEventMap[T]> | null, options?: EventTarget.AddOptions): void;
	
	addEventListener(type: string, callback?: EventTarget.FallbackEventListener<this, TMode>, options?: EventTarget.AddOptions): void;
	
	addEventListener<T extends string & keyof TEventMap>(type: T, callback: EventTarget.EventListener<this, TEventMap[T]> | null | undefined, capture: boolean): void;
	
	addEventListener(type: string, callback: EventTarget.FallbackEventListener<this, TMode>, capture: boolean): void;
	
	removeEventListener<T extends string & keyof TEventMap>(type: T, callback?: EventTarget.EventListener<this, TEventMap[T]> | null, options?: EventTarget.Options): void;
	
	removeEventListener(type: string, callback?: EventTarget.FallbackEventListener<this, TMode>, options?: EventTarget.Options): void;
	
	removeEventListener<T extends string & keyof TEventMap>(type: T, callback: EventTarget.EventListener<this, TEventMap[T]> | null | undefined, capture: boolean): void;
	
	removeEventListener(type: string, callback: EventTarget.FallbackEventListener<this, TMode>, capture: boolean): void;
	
	dispatchEvent<T extends string & keyof TEventMap>(event: EventTarget.EventData<TEventMap, TMode, T>): boolean;
	
	dispatchEvent(event: EventTarget.FallbackEvent<TMode>): boolean;
}
declare namespace EventTarget {
	
	type EventListener<TEventTarget extends EventTarget<any, any>, TEvent extends Event$1> = CallbackFunction<TEventTarget, TEvent> | CallbackObject<TEvent>;
	
	interface CallbackFunction<TEventTarget extends EventTarget<any, any>, TEvent extends Event$1> {
		(this: TEventTarget, event: TEvent): void;
	}
	
	interface CallbackObject<TEvent extends Event$1> {
		handleEvent(event: TEvent): void;
	}
	
	interface Options {
		capture?: boolean;
	}
	
	interface AddOptions extends Options {
		passive?: boolean;
		once?: boolean;
		signal?: AbortSignal | null | undefined;
	}
	
	interface AbortSignal extends EventTarget<{
		abort: Event$1;
	}> {
		readonly aborted: boolean;
		onabort: CallbackFunction<this, Event$1> | null;
	}
	
	type EventData<TEventMap extends Record<string, Event$1>, TMode extends "standard" | "strict", TEventType extends string> = TMode extends "strict" ? IsValidEventMap<TEventMap> extends true ? ExplicitType<TEventType> & Omit<TEventMap[TEventType], keyof Event$1> & Partial<Omit<Event$1, "type">> : never : never;
	
	type ExplicitType<T extends string> = string extends T ? never : {
		readonly type: T;
	};
	
	type FallbackEventListener<TEventTarget extends EventTarget<any, any>, TMode extends "standard" | "strict"> = TMode extends "standard" ? EventListener<TEventTarget, Event$1> | null | undefined : never;
	
	type FallbackEvent<TMode extends "standard" | "strict"> = TMode extends "standard" ? Event$1 : never;
	
	type IsValidEventMap<T> = string extends keyof T ? false : true;
}

declare class Event$1<TEventType extends string = string> {
	
	static get NONE(): number;
	
	static get CAPTURING_PHASE(): number;
	
	static get AT_TARGET(): number;
	
	static get BUBBLING_PHASE(): number;
	
	constructor(type: TEventType, eventInitDict?: Event$1.EventInit);
	
	get type(): TEventType;
	
	get target(): EventTarget | null;
	
	get srcElement(): EventTarget | null;
	
	get currentTarget(): EventTarget | null;
	
	composedPath(): EventTarget[];
	
	get NONE(): number;
	
	get CAPTURING_PHASE(): number;
	
	get AT_TARGET(): number;
	
	get BUBBLING_PHASE(): number;
	
	get eventPhase(): number;
	
	stopPropagation(): void;
	
	get cancelBubble(): boolean;
	
	set cancelBubble(value: boolean);
	
	stopImmediatePropagation(): void;
	
	get bubbles(): boolean;
	
	get cancelable(): boolean;
	
	get returnValue(): boolean;
	
	set returnValue(value: boolean);
	
	preventDefault(): void;
	
	get defaultPrevented(): boolean;
	
	get composed(): boolean;
	
	get isTrusted(): boolean;
	
	get timeStamp(): number;
	
	initEvent(type: string, bubbles?: boolean, cancelable?: boolean): void;
}
declare namespace Event$1 {
	
	interface EventInit {
		bubbles?: boolean;
		cancelable?: boolean;
		composed?: boolean;
	}
}

declare const EventTargetConstructor: typeof EventTarget
declare const EventConstructor: typeof Event

declare class FetchEvent {
  request: Request
  response: Response | null
  awaiting: Set<Promise<void>>
  constructor(request: Request)
  respondWith(response: Response | Promise<Response>): void
  waitUntil(promise: Promise<void>): void
}

export { EventConstructor as Event, EventTargetConstructor as EventTarget, FetchEvent, EventTarget as PromiseRejectionEvent };
