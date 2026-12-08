document.querySelectorAll(".picker").forEach((box) => {
  const hub = box.querySelector(".pk-hub")
  const names = box.querySelectorAll("[data-agent-name]")
  box.addEventListener("tabchange", (e) => {
    const chip = e.detail
    hub.querySelector(".pk-hub-ic").innerHTML = chip.querySelector(".ag-ic").innerHTML
    names.forEach((n) => { n.textContent = chip.querySelector(".ag-name").textContent })
    box.classList.remove("draw")
    void box.offsetWidth
    box.classList.add("draw")
  })
})
