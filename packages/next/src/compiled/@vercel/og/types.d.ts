



import type { SatoriOptions } from "next/dist/compiled/@vercel/og/satori";
import type { EmojiType } from './emoji';
import type { OutgoingHttpHeader } from 'http';
type ImageOptions = {
    
    width?: number;
    
    height?: number;
    
    debug?: boolean;
    
    fonts?: SatoriOptions['fonts'];
    
    emoji?: EmojiType;
};
export type ImageResponseNodeOptions = ImageOptions & {
    status?: number;
    statusText?: string;
    headers?: OutgoingHttpHeader[];
};
export type ImageResponseOptions = ImageOptions & ConstructorParameters<typeof Response>[1];
export interface FigmaImageResponseProps {
    
    url: string;
    
    template: Record<string, FigmaComplexTemplate | string>;
    
    fonts?: FontOptions[];
    
    imageResponseOptions?: Omit<ImageResponseOptions, 'width' | 'height'>;
}
export interface FigmaComplexTemplate {
    value: string;
    props?: {
        centerHorizontally?: boolean;
    } & React.CSSProperties;
}
type Weight = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;
type Style = 'normal' | 'italic';
interface FontOptions {
    data: Buffer | ArrayBuffer;
    name: string;
    weight?: Weight;
    style?: Style;
    lang?: string;
}
declare module 'react' {
    interface HTMLAttributes<T> {
        
        tw?: string;
    }
}
export {};
