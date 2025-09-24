document.addEventListener("DOMContentLoaded", () => {
  const navItems = document.querySelectorAll(".navbar ul li");

  navItems.forEach((lintItem) => {
    const link = lintItem.querySelector("a");
    const droparrow = lintItem.querySelector("img");
    const dropdownList = lintItem.querySelector(".dropmenu");

    if (link && dropdownList) { // check if the current list item has link and dropdownlist
      link.addEventListener("click", (e) => {
        e.preventDefault();

        navItems.forEach((otherlinkItem) => {
          const otherDrops = otherlinkItem.querySelector(".dropmenu");
          const otherArrowImg = otherlinkItem.querySelector("img");

          if (
            otherDrops && // if those list or mainlink not selected has a dropdown
            otherDrops !== dropdownList && // which isnot activtated like currently dropdown
            otherDrops.style.display === "flex" // if the one being active is currently being used
          ) {
            otherDrops.style.display = "none";
            otherArrowImg.src = "images/icon-arrow-light.svg";
          }
        });

        if (
          dropdownList.style.display === "none" ||
          dropdownList.style.display === ""
        ) {
          dropdownList.style.display = "flex";
          droparrow.src = `images/icon-arrow-dark.svg`;
        } else {
          dropdownList.style.display = "none";
          droparrow.src = `images/icon-arrow-light.svg`;
        }
      });
    }
  });

  //to remove the dropdown when clicked out of thoes concrened i.e out of the box
  document.addEventListener("click", (e) => {
    navItems.forEach((lintItem) => {
      const link = lintItem.querySelector("a");
      const droparrow = lintItem.querySelector("img");
      const dropdownList = lintItem.querySelector(".dropmenu");

      if (
        dropdownList &&
        dropdownList.style.display === "flex" &&
        !lintItem.contains(e.target)
      ) {
        dropdownList.style.display = "none";
        droparrow.src = `images/icon-arrow-light.svg`;
      }
    });
  });

  const menuIcon = document.getElementById("menu");
  const closeIcon = document.getElementById("close");
  const linkContainer = document.querySelector(".part1");

  if(menuIcon && closeIcon && linkContainer) {
    menuIcon.addEventListener('click', () => {
        linkContainer.style.display = 'flex';
        menuIcon.style.display = 'none';
        closeIcon.style.display = 'flex';
    });

    closeIcon.addEventListener('click', () => {
       linkContainer.style.display = 'none';
        closeIcon.style.display = 'none';
        menuIcon.style.display = 'flex';
    })
  }


});
