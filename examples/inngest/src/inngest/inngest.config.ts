import { EventSchemas, Inngest } from "inngest";


export type Events = {
  "test/hello.world": {
    name: "test/hello.world";
    data: {
      message: string;
    };
  };
};


export const inngest = new Inngest({
  id: "demo-app",
  schemas: new EventSchemas().fromRecord<Events>(),
});


const helloWorld = inngest.createFunction(
  { id: "hello-world", name: "Hello World" },
  { event: "test/hello.world" },
  async ({ event, step }) => {
    await step.sleep("sleep for a second", "1s");
    return { event, body: event.data.message };
  },
);


export const inngestConfig = {
  client: inngest,
  functions: [helloWorld],
};
