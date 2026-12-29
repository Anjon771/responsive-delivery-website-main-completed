{
  const $ = (id) => document.getElementById(id), of = (c) => SHOP.items.filter((i) => i.cat === c), any = (l) => l[Math.floor(Math.random() * l.length)];
  let got = [];
  $("bg2").oninput = () => { $("bv").textContent = "$" + $("bg2").value; }; $("bg2").oninput();
  $("go").onclick = () => {
    let left = +$("bg2").value; got = [];
    for (const c of ["Mains", "Drinks", "Sides"]) { const ok = of(c).filter((i) => i.price <= left); if (ok.length) { const i = any(ok); got.push(i); left -= i.price; } }
    $("tray").innerHTML = got.map((i, n) => `<img src="img/${i.img}.webp" alt="" style="--n:${n}">`).join("");
    const names = got.map((i) => i.name.toLowerCase()), sum = got.reduce((a, i) => a + i.price, 0);
    $("ts").textContent = `${names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names.at(-1) : names[0]}. That's $${sum.toFixed(2)}.`.replace(/^./, (c) => c.toUpperCase());
    $("tk").hidden = false; $("tk").textContent = "Add it to my order"; $("go").textContent = "Pick again";
  };
  $("tk").onclick = () => { const pics = $("tray").querySelectorAll("img"); got.forEach((i, n) => document.dispatchEvent(new CustomEvent("take", { detail: { id: i.id, img: pics[n] } }))); $("tk").textContent = "Added"; };
}
