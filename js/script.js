$(document).ready(function(){

    // Initialize intl-tel-input on page load
  var input = document.querySelector("#phone");
  var iti = intlTelInput(input, {
    initialCountry: "eg", // Country code, set it to your desired default country
    preferredCountries: ['sa', 'ae', 'eg'], // Preferred countries
    separateDialCode: true, // Show dial code separately
    utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@17.0.8/build/js/utils.js" // Required for formatting and validation
  });

  // Event listener for phone input when the user leaves the field (blur)
  input.addEventListener('blur', function() {
    if (iti.isValidNumber()) {
      document.getElementById("phoneError").style.display = "none"; // Hide error if valid
      input.value = iti.getNumber(); // Format the number to the international format
    } else {
      document.getElementById("phoneError").style.display = "block"; // Show error if invalid
      document.getElementById("phoneError").textContent = "الرجاء إدخال رقم هاتف صحيح.";
    }
  });



  $(".testimonials_slider").owlCarousel({
    rtl: true,  // Arabic support
    loop: true,
    margin: 0,
    nav: false,
    dots: false,
    center: true, // Center the active item
    autoplay: true,
    autoplayTimeout: 3000,
    responsive: {
      0: { items: 1 },      // Small screens
      600: { items: 1 },    // Tablets
      1000: { items: 1 }    // Desktop
    }
  });

  // Get all the tab titles and content panels
  const tabTitles = document.querySelectorAll('.tab-title');
  const tabPanes = document.querySelectorAll('.tab-pane');

  // Add event listeners for each tab
  tabTitles.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs and content panels
      tabTitles.forEach(t => t.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      // Add active class to clicked tab and corresponding content
      tab.classList.add('active');
      document.getElementById(tab.getAttribute('data-tab')).classList.add('active');
    });
  });


  // Event listener for file upload input
  document.getElementById("card").addEventListener("change", function() {
    const fileName = this.files[0] ? this.files[0].name : "قم برفع صورة البطاقة";
    document.getElementById("fileName1").textContent = fileName;
  });

  document.getElementById("papers").addEventListener("change", function() {
    const fileName = this.files[0] ? this.files[0].name : "قم برفع أي أوراق أخرى";
    document.getElementById("fileName2").textContent = fileName;
  });



});


