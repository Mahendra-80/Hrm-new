// circle 

// birthday slider
// $('.birthday_slider').slick({
//   dots: true,
//   infinite: false,
//   speed: 300,
//   slidesToShow: 1,
//   slidesToScroll: 1,
//   responsive: [
//   ]
// });
// read more and read less js
function readMore(id) {
  var dots = document.getElementById("dots"+id);
  var moreText = document.getElementById("more"+id);
  var btnText = document.getElementById("myBtn"+id);
 
  if (dots.style.display === "none") {
      dots.style.display = "inline";
      btnText.innerHTML = "Read more";
      moreText.style.display = "none";
  } else {
      dots.style.display = "none";
      btnText.innerHTML = "Read less";
      moreText.style.display = "inline";
  }
 }
//  custom file selection
$(".custom-file-input").on("change", function() {
	var fileName = $(this).val().split("\\").pop();
	$(this).siblings(".custom-file-label").addClass("selected").html(fileName);
  });

//menu js
$('.openMenu').on('click', function () { $('.dashboard_left_block').toggleClass('active'); });
     
$('.closemenu').on('click', 
function () { $('.dashboard_left_block').removeClass('active'); });

$(document).click(function (event) { if (!$(event.target).closest(".dashboard_left_block, .openMenu").length) { $("body").find(".dashboard_left_block").removeClass("active"); } });

// data picker
$( function() {
  $( ".datepicker" ).datepicker({
		dateFormat: "dd-mm-yy"
		,	duration: "fast"
	});	
} );

// multi tags in single input
$(document).ready(function() {

  $('input[name="Workingtime"]').tagsinput({
      trimValue: true,
      confirmKeys: [13, 44, 32],
      focusClass: 'my-focus-class'
  });
  
  $('.bootstrap-tagsinput input').on('focus', function() {
      $(this).closest('.bootstrap-tagsinput').addClass('has-focus');
  }).on('blur', function() {
      $(this).closest('.bootstrap-tagsinput').removeClass('has-focus');
  });
  
  });
  // Password show hide button
  $(".toggle-password").click(function() {
    $(this).toggleClass("fa-eye fa-eye-slash");
    input = $(this).parent().find("input");
    if (input.attr("type") == "password") {
        input.attr("type", "text");
    } else {
        input.attr("type", "password");
    }
  });

  // ADD REMOVE FORM
  $(document).ready(function() {
    // $(".delete").hide();
    //when the Add Field button is clicked
    $("#add").click(function(e) {
      // $(".delete").fadeIn("1500");
      //Append a new row of code to the "#items" div
      $("#e").append(
        '<div class="col-lg-4 col-xl-3 col-md-4 col-sm-6"><label for="teamleader" class="form-label">Relation</label> <input type="text" class="form-control" id="teamleader" placeholder="Enter Relation"></div>'
      );
    });
    $("body").on("click", ".delete", function(e) {
      $(".next-referral").last().remove();
    });
  });
  


  let defaultOptions = {
    startAngle: -1.6,
    value: 0.0025,  // Default value for Check In (60 Min)
    fill: { gradient: ['#44CCFC', '#E88EFF', '#8162FB'] },  // Default colors for Check In
    thickness: 13,
    lineCap: 'round',
    emptyFill: "rgba(13, 14, 15, 0.1)",  // Background color of the empty progress
    size: 190  // Default size, can be adjusted based on screen width
  };
  
  function updateCircleSize() {
    var screenWidth = window.innerWidth;
    var circleSize;
  
    // Adjust the size of the circle based on the screen width
    if (screenWidth < 480) {
      circleSize = 220;  // Smaller size for very small screens
    
    } 
    else if ( screenWidth < 1199) {
      circleSize = 220;  // Larger size for screens between 1400 and 1600
    } 
     else if (screenWidth >= 1200 && screenWidth < 1400) {
      circleSize = 240;  // Larger size for screens between 1400 and 1600
    } 
    else if (screenWidth >= 1400 && screenWidth < 1600) {
      circleSize = 190;  // Medium size for tablet-sized screens
    }
    else if (screenWidth >= 1600 && screenWidth < 1830) {
      circleSize = 220;  // Medium size for tablet-sized screens
    }
    else {
      circleSize = 240;  // Default size for larger screens (1600 and above)
    }
  
    // Update the size in default options
    defaultOptions.size = circleSize;
  
    // Initialize the progress circle with the updated size
    $(".circle .bar").circleProgress(defaultOptions);
  }
  
  // Initialize the progress circle on page load
  $(document).ready(function () {
    // Ensure the circle is initialized with the correct size and default value on page load
    updateCircleSize();
    
    // Call the updateCircleSize function on window resize
    $(window).on('resize', updateCircleSize);
  
    // Toggle functionality for checkIn-checkout button
    let isCheckedIn = false;  // Flag to track check-in/check-out state
  
    $(".checkIn-checkout").on('click', function () {
      // Check the presence of swipe-left or swipe-right class
      let isSwipeLeft = $(this).hasClass('swipe-left');
  
      if (isCheckedIn) {
        // Check out
        $(".circle .bar").circleProgress({
          value: isSwipeLeft ?   0.0025:0.150 ,  // 0.150 for Check Out if swipe-left (60 mins), otherwise 0.0025 (1 min)
          fill: { gradient: ['#44CCFC', '#E88EFF', '#8162FB'] },  // Colors for Check Out
          emptyFill: "#f0f0f0",  // Empty background color
          size: defaultOptions.size  // Adjusted size
        });
      } else {
        // Check in
        $(".circle .bar").circleProgress({
          value: isSwipeLeft ?  0.0025 : 0.150,  // 0.150 for Check In if swipe-left (60 mins), otherwise 0.0025 (1 min)
          fill: { gradient: ['#44CCFC', '#E88EFF', '#8162FB'] },  // Default colors for Check In
          emptyFill: "#f0f0f0",  // Empty background color
          size: defaultOptions.size  // Adjusted size
        });
      }
  
      // Update the check-in state
      isCheckedIn = !isCheckedIn;  // Toggle the state between Check In and Check Out
    });
  
    // Toggle functionality for brakeBtn
    let isBrakeActive = false;  // Flag to track brake button state
  
    $(".brakeBtn").on('click', function () {
      isBrakeActive = !isBrakeActive;  // Toggle the state
  
      if (isBrakeActive) {
        // Set brake button colors and value
        $(".circle .bar").circleProgress({
          value: 0.150,  // Set value for Brake mode
          fill: { gradient: ['#FFC47E', '#FF6827', '#FF0000'] },  // Brake mode colors
          emptyFill: "#f0f0f0",  // Same gray color for unfilled portion
          size: defaultOptions.size  // Adjusted size
        });
      } else {
        // Reset to default colors and value for Check In
        $(".circle .bar").circleProgress({
          value: 0.0025,  // Reset value for Check In
          fill: { gradient: ['#44CCFC', '#E88EFF', '#8162FB'] },  // Default colors for Check In
          emptyFill: "#f0f0f0",  // Same gray color for unfilled portion
          size: defaultOptions.size  // Adjusted size
        });
      }
    });
  });
  
  
  
  
  
  
  
  