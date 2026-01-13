import http from 'http';

let serverRunning = false;
const app = http.createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/plain" })
    res.end("Hello there \n")
})

export async function initiate_web_server() {
    if (serverRunning) {
        return "Server already running. Refusing to atert a server"
    }

    app.listen(3000, 'localhost', () => console.log("server started at port 3000"));

}

export async function stop_server() {
    if (!serverRunning) {
        return "no server is up"
    }
    app.close()
    serverRunning = false;
    return "server stopped"
}