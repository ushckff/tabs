const tabs = document.querySelectorAll(".tab");

tabs[0].classList.add("active");

function changeActiveTab(active_tab) {
  tabs.forEach((tab) => {
    tab.classList.remove("active");
  });
  active_tab.classList.add("active");
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    changeActiveTab(tab);
  });

  tab.addEventListener("focus", () => {
    changeActiveTab(tab);
  });
});
