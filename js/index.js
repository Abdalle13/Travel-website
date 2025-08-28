 // Mobile menu toggle functionality
      const mobileMenu = document.getElementById("mobile-menu");
      const nav = document.getElementById("nav");

      mobileMenu.addEventListener("click", function () {
        nav.classList.toggle("active");
        mobileMenu.classList.toggle("active");
      });

      // Close mobile menu when clicking on a link
      const navLinks = document.querySelectorAll("nav ul li a");
      navLinks.forEach((link) => {
        link.addEventListener("click", () => {
          nav.classList.remove("active");
          mobileMenu.classList.remove("active");
        });
      });

      // Header scroll effect
      window.addEventListener("scroll", function () {
        const header = document.getElementById("header");
        const backToTop = document.querySelector(".back-to-top");

        if (window.scrollY > 100) {
          header.classList.add("scrolled");
          backToTop.classList.add("show");
        } else {
          header.classList.remove("scrolled");
          backToTop.classList.remove("show");
        }
      });

      // Smooth scrolling for navigation links
      document.querySelectorAll("nav a, .back-to-top").forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();

          const targetId = this.getAttribute("href");
          if (targetId === "#") return;

          const targetElement = document.querySelector(targetId);
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: "smooth",
          });
        });
      });

      // Active navigation link highlighting
      const sections = document.querySelectorAll("section");
      const navLinksAll = document.querySelectorAll("nav ul li a");

      window.addEventListener("scroll", function () {
        let current = "";

        sections.forEach((section) => {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.clientHeight;

          if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute("id");
          }
        });

        navLinksAll.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href").substring(1) === current) {
            link.classList.add("active");
          }
        });
      });

      // Destination buttons functionality
      const destinationBtns = document.querySelectorAll(".destination-btn");
      destinationBtns.forEach((btn) => {
        btn.addEventListener("click", function () {
          const destination = this.textContent;
          document.getElementById("destination").value = destination
            .toLowerCase()
            .replace(",", "")
            .replace(" ", "");
          document
            .querySelector("#booking")
            .scrollIntoView({ behavior: "smooth" });
        });
      });

      // Newsletter form submission
      const newsletterForm = document.querySelector(".newsletter-form");
      newsletterForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        if (emailInput.value.trim() !== "") {
          alert(`Thank you for subscribing with: ${emailInput.value}`);
          emailInput.value = "";
        }
      });

      // Booking form validation
      const bookingForm = document.querySelector(".booking-form form");
      bookingForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const destination = document.getElementById("destination");
        const checkIn = document.getElementById("check-in");
        const checkOut = document.getElementById("check-out");

        if (destination.value === "") {
          alert("Please select a destination");
          return;
        }

        if (new Date(checkIn.value) >= new Date(checkOut.value)) {
          alert("Check-out date must be after check-in date");
          return;
        }

        alert(
          "Your booking request has been received! We will contact you shortly."
        );
        this.reset();
      });