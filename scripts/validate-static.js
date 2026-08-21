const fs = require("fs");
const http = require("http");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const requiredFiles = [
  "index.html",
  "styles.css",
  "app.js",
  "assets/garage-hero.png"
];

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function validateFiles() {
  for (const file of requiredFiles) {
    assert(fs.existsSync(path.join(root, file)), `Missing required file: ${file}`);
  }
}

function validateSyntax() {
  new vm.Script(read("app.js"), { filename: "app.js" });
}

function validateDomBindings() {
  const html = read("index.html");
  const js = read("app.js");
  const ids = [...js.matchAll(/\$\("#([^"]+)"\)/g)].map((match) => match[1]);
  const missing = [...new Set(ids)].filter((id) => !html.includes(`id="${id}"`));
  assert(missing.length === 0, `Missing HTML ids: ${missing.join(", ")}`);
}

function createElementStore() {
  const elements = new Map();
  const getElement = (selector) => {
    if (!elements.has(selector)) {
      elements.set(selector, {
        textContent: "",
        innerHTML: "",
        value: "",
        disabled: false,
        style: {},
        addEventListener() {}
      });
    }
    return elements.get(selector);
  };
  return { elements, getElement };
}

function runAppWithSavedState(savedValue) {
  const { getElement } = createElementStore();
  const sandbox = {
    console,
    Date,
    Math,
    Number,
    Set,
    Blob: function Blob() {},
    URL: {
      createObjectURL: () => "blob:test",
      revokeObjectURL() {}
    },
    confirm: () => true,
    localStorage: {
      value: savedValue,
      getItem() {
        return this.value;
      },
      setItem(key, value) {
        this.saved = value;
      },
      removeItem() {
        this.value = null;
      }
    },
    document: {
      querySelector: getElement,
      querySelectorAll: () => [],
      addEventListener() {},
      createElement: () => ({ click() {} })
    }
  };

  vm.runInNewContext(read("app.js"), sandbox, { filename: "app.js" });
  assert(getElement("#budgetGapList").innerHTML.includes("Cash buffer"), "Budget gaps did not render");
  assert(getElement("#carRankingList").innerHTML.includes("ranking-item"), "Car ranking did not render");
  assert(getElement("#topRecommendationText").textContent.length > 0, "Top recommendation did not render");
  assert(getElement("#fuelCard").innerHTML.includes("Current range"), "Fuel card did not render");
  return sandbox.localStorage.saved;
}

function validateSavedStateRecovery() {
  runAppWithSavedState("{bad json");
  const saved = runAppWithSavedState(JSON.stringify({
    carId: "missing",
    selectedMods: "bad",
    badges: ["logbook", "fake"],
    completedServices: "bad",
    income: "nope",
    nickname: "",
    mileage: -10
  }));
  const parsed = JSON.parse(saved);
  assert(parsed.carId === "civic", "Invalid car id was not normalized");
  assert(Array.isArray(parsed.selectedMods), "Selected mods were not normalized");
  assert(parsed.nickname === "", "Empty nickname was not preserved");
  assert(parsed.mileage === 0, "Negative mileage was not clamped");
  assert(parsed.customCar && parsed.customCar.mpg > 0, "Custom car profile was not migrated");
}

function request(port, route) {
  return new Promise((resolve, reject) => {
    http.get({ hostname: "127.0.0.1", port, path: route }, (res) => {
      let length = 0;
      res.on("data", (chunk) => {
        length += chunk.length;
      });
      res.on("end", () => resolve({ route, status: res.statusCode, length }));
    }).on("error", reject);
  });
}

function validateStaticServer() {
  const types = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "application/javascript",
    ".png": "image/png"
  };

  const server = http.createServer((req, res) => {
    const requestPath = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const relative = requestPath === "/" ? "index.html" : requestPath.slice(1);
    const filePath = path.resolve(root, relative);
    const insideRoot = filePath === root || filePath.startsWith(root + path.sep);

    if (!insideRoot) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }

    fs.readFile(filePath, (error, data) => {
      if (error) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      res.writeHead(200, { "Content-Type": types[path.extname(filePath)] || "application/octet-stream" });
      res.end(data);
    });
  });

  return new Promise((resolve, reject) => {
    server.listen(0, "127.0.0.1", async () => {
      try {
        const port = server.address().port;
        const routes = ["/", "/styles.css", "/app.js", "/assets/garage-hero.png"];
        const results = [];
        for (const route of routes) results.push(await request(port, route));
        for (const result of results) {
          assert(result.status === 200, `${result.route} returned ${result.status}`);
          assert(result.length > 0, `${result.route} returned an empty response`);
        }
        resolve();
      } catch (error) {
        reject(error);
      } finally {
        server.close();
      }
    });
  });
}

async function main() {
  validateFiles();
  validateSyntax();
  validateDomBindings();
  validateSavedStateRecovery();
  await validateStaticServer();
  console.log("Static app validation passed");
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
