const QUESTIONS = [
  { type:"multi", q:"Which three layers of the OSI model map to the application layer of the TCP/IP model?", hint:"Choose three.",
    options:["application","presentation","session","data link","transport","network"], answer:[0,1,2],
    why:"The TCP/IP application layer combines the OSI application, presentation and session layers. Transport and network are separate layers in TCP/IP, and data link maps to the network access layer." },
  { type:"multi", q:"What two characteristics describe an Ethernet cable?", hint:"Choose two.",
    options:["4 pairs of twisted cables","color coded pairs of cables","single copper core surrounded by a layer of insulation","glass core surrounded by multiple layers for isolation and protection","plastic core surrounded by multiple layers for isolation and protection"], answer:[0,1],
    why:"Ethernet (UTP) cable has 4 color-coded twisted pairs. A single insulated copper core describes coaxial-style or simple wire, and glass or plastic cores describe fiber-optic cable." },
  { type:"single", q:"Which information does a switch use to populate the MAC address table?",
    options:["the destination MAC address and the incoming port","the destination MAC address and the outgoing port","the source and destination MAC addresses and the incoming port","the source and destination MAC addresses and the outgoing port","the source MAC address and the incoming port","the source MAC address and the outgoing port"], answer:4,
    why:"A switch learns by reading the source MAC address of each frame and recording the port the frame arrived on (the incoming port). Destination addresses are only used to look up where to forward the frame." },
  { type:"single", q:"What is the purpose of the subnet mask in conjunction with an IP address?",
    options:["to uniquely identify a host on a network","to identify whether the address is public or private","to determine the subnet to which the host belongs","to mask the IP address to outsiders"], answer:2,
    why:"The mask separates the network (subnet) portion of an address from the host portion, so a device can tell which subnet the host is on. The IP address itself identifies the host, and the mask does not hide anything or indicate public vs. private." },
  { type:"single", q:"When a router receives a packet, what information must be examined in order for the packet to be forwarded to a remote destination?",
    options:["destination MAC address","source IP address","destination IP address","source MAC address"], answer:2,
    why:"Routers make forwarding decisions by matching the destination IP address against the routing table. MAC addresses are Layer 2 and change at each hop." },
  { type:"single", q:"Consider the IP configuration shown from PC1. What is a description of the default gateway address?",
    exhibit:"Ethernet adapter Local Area Connection:\n\n  Connection-specific DNS Suffix  . : launchmodem.com\n  IP Address. . . . . . . . . . . . : 192.168.1.95\n  Subnet Mask . . . . . . . . . . . : 255.255.255.0\n  Default Gateway . . . . . . . . . : 192.168.1.254\n\nTopology: PC1 - Switch1 - Router1 - (ISP cloud) - Router2 - Switch2 - PC2",
    options:["It is the IP address of the Router1 interface that connects the company to the Internet.","It is the IP address of the Router1 interface that connects the PC1 LAN to Router1.","It is the IP address of Switch1 that connects PC1 to other devices on the same LAN.","It is the IP address of the ISP network device located in the cloud."], answer:1,
    why:"The default gateway must be on the same subnet as PC1, so it is the LAN-facing interface of Router1. The Internet-facing interface is on a different network, and a Layer 2 switch is not a gateway." },
  { type:"single", q:"A client device has initiated a secure HTTP request to a web browser. Which well-known port number is associated with the destination address?",
    options:["404","80","443","110"], answer:2,
    why:"Secure HTTP (HTTPS) uses port 443. Port 80 is plain HTTP, 110 is POP3 email, and 404 is an HTTP error code, not a port." },
  { type:"single", q:"What type of applications are best suited for using UDP?",
    options:["applications that are sensitive to delay","applications that need reliable delivery","applications that require retransmission of lost segments","applications that are sensitive to packet loss"], answer:0,
    why:"UDP has low overhead and no retransmission, which suits delay-sensitive traffic such as voice and video. Reliable delivery and retransmission of lost segments are TCP features." },
  { type:"match", q:"Match the command line utility with the description.",
    items:["Tests connections to other IP hosts.","Displays the route taken to the destination.","Displays network connections.","Displays IP configuration information.","Directly queries the name server for information on a destination domain."],
    choices:["tracert","nslookup","ping","netstat","ipconfig"], answer:[2,0,3,4,1],
    why:"ping tests reachability, tracert shows each hop on the route, netstat lists connections, ipconfig shows local IP settings, and nslookup queries a DNS server directly." },
  { type:"multi", q:"ServerB is attempting to contact HostA. Which two statements correctly identify the addressing that ServerB will generate in the process?", hint:"Choose two.",
    exhibit:"Topology:\nHostA - SwitchA - RouterA ==== RouterB - SwitchB - ServerB",
    options:["ServerB will generate a packet with the destination IP address of RouterB.","ServerB will generate a frame with the destination MAC address of SwitchB.","ServerB will generate a packet with the destination IP address of RouterA.","ServerB will generate a frame with the destination MAC address of RouterB.","ServerB will generate a packet with the destination IP address of HostA.","ServerB will generate a frame with the destination MAC address of RouterA."], answer:[3,4],
    why:"The packet keeps the final destination IP (HostA) end to end. The frame only crosses the local LAN, so its destination MAC is the default gateway, RouterB. Switches do not use their own MAC as a destination, and RouterA's MAC is on a different network." },
  { type:"single", q:"A network engineer subnets the network 192.168.100.0 /24 into 16 subnets. How many usable host addresses will be available on each of the subnets?",
    options:["6","14","30","62"], answer:1,
    why:"16 subnets needs 4 borrowed bits, giving /28. That leaves 4 host bits: 2^4 = 16 addresses, minus the network and broadcast addresses = 14 usable." },
  { type:"single", q:"What subnet mask would be associated with the IPv4 prefix of /28?",
    options:["255.255.255.0","255.255.255.224","255.255.255.240","255.255.255.248","255.255.255.252"], answer:2,
    why:"/28 means 28 network bits: 24 in the first three octets plus 4 in the last (11110000 = 240), so 255.255.255.240. /27 is .224, /29 is .248, /30 is .252." }
];

const $ = id => document.getElementById(id);
const show = id => ["start","quiz","results"].forEach(s => $(s).hidden = s !== id);
let cur = 0, name = "", answers = [];

const fmt = (q, a) => {
  if (a == null || (Array.isArray(a) && !a.length)) return "(no answer)";
  if (q.type === "single") return q.options[a];
  if (q.type === "multi") return a.map(i => q.options[i]).join("; ");
  return q.items.map((t, i) => `${q.choices[a[i]] ?? "(blank)"} -> ${t}`).join("; ");
};
const fmtCorrect = q => q.type === "single" ? q.options[q.answer]
  : q.type === "multi" ? q.answer.map(i => q.options[i]).join("; ")
  : q.items.map((t, i) => `${q.choices[q.answer[i]]} -> ${t}`).join("; ");
const isRight = (q, a) => {
  if (a == null) return false;
  if (q.type === "single") return a === q.answer;
  if (q.type === "multi") return a.length === q.answer.length && q.answer.every(i => a.includes(i));
  return q.answer.every((c, i) => a[i] === c);
};

function render() {
  const q = QUESTIONS[cur], a = answers[cur];
  $("progress").textContent = `Question ${cur + 1} of ${QUESTIONS.length}`;
  $("fill").style.width = `${(cur / QUESTIONS.length) * 100}%`;
  $("qText").textContent = q.q;
  $("hint").textContent = q.hint || (q.type === "match" ? "Pick the utility for each description." : "");
  $("exhibit").hidden = !q.exhibit; $("exhibit").textContent = q.exhibit || "";
  $("ansErr").hidden = true;
  const box = $("answers"); box.innerHTML = "";
  if (q.type === "match") {
    q.items.forEach((t, i) => {
      const row = document.createElement("div"); row.className = "match";
      const sel = document.createElement("select"); sel.setAttribute("aria-label", t);
      sel.innerHTML = `<option value="">Select…</option>` + q.choices.map((c, j) => `<option value="${j}">${c}</option>`).join("");
      if (a && a[i] != null) sel.value = a[i];
      sel.onchange = () => { const arr = answers[cur] || Array(q.items.length).fill(null); arr[i] = sel.value === "" ? null : +sel.value; answers[cur] = arr; };
      const span = document.createElement("span"); span.textContent = t;
      row.append(span, sel); box.append(row);
    });
  } else {
    q.options.forEach((o, i) => {
      const lab = document.createElement("label"); lab.className = "opt";
      const inp = document.createElement("input");
      inp.type = q.type === "multi" ? "checkbox" : "radio"; inp.name = "opt";
      inp.checked = q.type === "multi" ? !!(a && a.includes(i)) : a === i;
      inp.onchange = () => {
        if (q.type === "multi") { const s = new Set(answers[cur] || []); inp.checked ? s.add(i) : s.delete(i); answers[cur] = [...s].sort((x, y) => x - y); }
        else answers[cur] = i;
      };
      const span = document.createElement("span"); span.textContent = o;
      lab.append(inp, span); box.append(lab);
    });
  }
  $("backBtn").disabled = cur === 0;
  $("nextBtn").textContent = cur === QUESTIONS.length - 1 ? "Finish quiz" : "Next";
}

function answered(q, a) {
  if (a == null) return false;
  if (q.type === "multi") return a.length > 0;
  if (q.type === "match") return a.every(x => x != null);
  return true;
}

function next() {
  const q = QUESTIONS[cur];
  if (!answered(q, answers[cur])) {
    $("ansErr").textContent = q.type === "match" ? "Match every description before continuing." : "Choose an answer before continuing.";
    $("ansErr").hidden = false; return;
  }
  if (cur === QUESTIONS.length - 1) return finish();
  cur++; render();
}

function buildReport() {
  const score = QUESTIONS.filter((q, i) => isRight(q, answers[i])).length;
  const lines = [`Name: ${name}`, `Quiz: ${CONFIG.QUIZ_TITLE}`, `Score: ${score}/${QUESTIONS.length} (${Math.round(score / QUESTIONS.length * 100)}%)`, `Submitted: ${new Date().toLocaleString()}`, ""];
  QUESTIONS.forEach((q, i) => {
    const ok = isRight(q, answers[i]);
    lines.push(`Q${i + 1}. ${q.q}`, `Result: ${ok ? "CORRECT" : "INCORRECT"}`, `Student answer: ${fmt(q, answers[i])}`);
    if (!ok) lines.push(`Correct answer: ${fmtCorrect(q)}`);
    lines.push("");
  });
  return { score, text: lines.join("\n") };
}

async function finish() {
  show("results");
  const { score, text } = buildReport();
  $("score").textContent = `${name}, you scored ${score} of ${QUESTIONS.length} (${Math.round(score / QUESTIONS.length * 100)}%)`;
  const rev = $("review"); rev.innerHTML = "";
  QUESTIONS.forEach((q, i) => {
    const ok = isRight(q, answers[i]);
    const d = document.createElement("div"); d.className = "rv " + (ok ? "ok" : "no");
    const h = document.createElement("h3"); h.innerHTML = `<span class="tag">${ok ? "Correct" : "Incorrect"}</span>`;
    h.append(`${i + 1}. ${q.q}`);
    const p1 = document.createElement("p"); p1.textContent = "Your answer: " + fmt(q, answers[i]);
    d.append(h, p1);
    if (!ok) { const p2 = document.createElement("p"); p2.textContent = "Correct answer: " + fmtCorrect(q); d.append(p2); }
    const p3 = document.createElement("p"); p3.textContent = (ok ? "Why this is right: " : "Why: ") + q.why;
    d.append(p3); rev.append(d);
  });
  $("mailLink").href = `mailto:${CONFIG.TEACHER_EMAIL}?subject=${encodeURIComponent(`${CONFIG.QUIZ_TITLE} - ${name} - ${score}/${QUESTIONS.length}`)}&body=${encodeURIComponent(text)}`;
  const st = $("emailStatus");
  if (!CONFIG.WEB3FORMS_KEY || CONFIG.WEB3FORMS_KEY.startsWith("PASTE")) {
    st.textContent = "Automatic emailing is not set up yet. Use the button below to send your results.";
    $("mailFallback").hidden = false; return;
  }
  st.textContent = "Sending your results…";
  try {
    const r = await fetch("https://api.web3forms.com/submit", {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: CONFIG.WEB3FORMS_KEY, subject: `${CONFIG.QUIZ_TITLE} - ${name} - ${score}/${QUESTIONS.length}`, from_name: name, name, score: `${score}/${QUESTIONS.length}`, message: text })
    });
    const j = await r.json();
    if (!j.success) throw new Error(j.message);
    st.textContent = "Your results were emailed to your instructor.";
  } catch (e) {
    st.textContent = "Your results could not be sent automatically. Use the button below to email them.";
    $("mailFallback").hidden = false;
  }
}

$("startBtn").onclick = () => {
  name = $("name").value.trim();
  if (!name) { $("nameErr").hidden = false; $("name").focus(); return; }
  $("nameErr").hidden = true; cur = 0; answers = []; show("quiz"); render();
};
$("name").addEventListener("keydown", e => { if (e.key === "Enter") $("startBtn").click(); });
$("nextBtn").onclick = next;
$("backBtn").onclick = () => { if (cur > 0) { cur--; render(); } };
$("retryBtn").onclick = () => { $("mailFallback").hidden = true; show("start"); };
