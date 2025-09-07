


function logError() {
    console.error(new Error('bad-sourcemap'));
}
export default function Page() {
    logError();
    return <p>Hello, Dave!</p>;
}
