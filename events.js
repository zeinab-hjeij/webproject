function filterEvents(category) {
  if (category === "all" || category === "readings") {
    $("#poetry").show();
  } else {
    $("#poetry").hide();
  }

  if (category === "all" || category === "workshops") {
    $("#bookbinding").show();
  } else {
    $("#bookbinding").hide();
  }

  if (category === "all" || category === "story_time") {
    $("#children").show();
  } else {
    $("#children").hide();
  }
}

$(document).ready(function () {
  $("#all").click(function () {
    filterEvents("all");
  });
  $("#readings").click(function () {
    filterEvents("readings");
  });
  $("#workshops").click(function () {
    filterEvents("workshops");
  });
  $("#story_time").click(function () {
    filterEvents("story_time");
  });
});
