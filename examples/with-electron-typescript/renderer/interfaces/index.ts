






declare global {
  
  interface Window {
    electron: {
      sayHello: () => void;
      receiveHello: (handler: (event, args) => void) => void;
      stopReceivingHello: (handler: (event, args) => void) => void;
    };
  }
}

export type User = {
  id: number;
  name: string;
};
