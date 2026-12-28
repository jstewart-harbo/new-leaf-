/* New Leaf Community Initiative Inc.
   Calm, quiet progressive enhancement. */

(function () {
  "use strict";

  var prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Update copyright year cleanly
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  // 2. Subtle header hairline & reading progress indicator
  var header = document.getElementById("siteHeader");
  var progressFill = document.getElementById("progressFill");

  var onScroll = function () {
    if (header) {
      if (window.scrollY > 12) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }
    if (progressFill) {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      progressFill.style.width = pct + "%";
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  // 3. Calm scroll reveal using IntersectionObserver
  var reveals = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    reveals.forEach(function (el) {
      observer.observe(el);
    });
  }

  // 4. Interactive 168-hour week grid with lived moments
  var weekGrid = document.getElementById("weekGrid");
  var readoutTime = document.getElementById("readoutTime");
  var readoutNote = document.getElementById("readoutNote");
  var walkBtn = document.getElementById("walkWeekBtn");
  var walkLabel = document.getElementById("walkWeekLabel");

  if (weekGrid && readoutTime && readoutNote) {
    var days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    var clinicIndex = 24 + 10; // Tue 10:00 AM

    var formatHour = function (hour) {
      var suffix = hour >= 12 ? "PM" : "AM";
      var display = hour % 12 === 0 ? 12 : hour % 12;
      return display + ":00 " + suffix;
    };

    var specialMoments = {};
    specialMoments[clinicIndex] = "Inside the clinic. For one hour, someone is paid to listen.";
    specialMoments[3] = "Awake in the quiet, trying to turn down the noise alone.";
    specialMoments[12] = "Standing in line, smiling softly, hoping no one notices how hard today feels.";
    specialMoments[24 + 11] = "Walking back to the parking lot. 167 hours left until next Tuesday.";
    specialMoments[48 + 20] = "Staring at a phone, wondering whether anyone would really pick up.";
    specialMoments[72 + 8] = "Getting out of bed anyway — an effort nobody else can measure.";
    specialMoments[96 + 15] = "Catching a judgmental glance and wanting to disappear for a minute.";
    specialMoments[120 + 23] = "Late Friday night. The world is loud outside; the room is very quiet.";
    specialMoments[144 + 14] = "Sunday afternoon. Counting the hours until the clinic opens again.";

    var defaultNote = function (hour) {
      if (hour < 6) return "The quietest hours of the night — carried without an audience.";
      if (hour < 12) return "Morning arrives. Putting on a calm face for another day.";
      if (hour < 18) return "Out in the world, navigating noise and expectations alone.";
      return "Evening settles in. Carrying what stayed unspoken all day.";
    };

    var cells = [];
    var activeCell = null;

    var selectHour = function (index) {
      if (activeCell) {
        activeCell.classList.remove("is-active");
      }
      var cell = cells[index];
      if (!cell) return;
      cell.classList.add("is-active");
      activeCell = cell;

      var dayIndex = Math.floor(index / 24);
      var hour = index % 24;
      readoutTime.textContent = days[dayIndex] + " · " + formatHour(hour);
      readoutNote.textContent = specialMoments[index] || defaultNote(hour);
    };

    var fragment = document.createDocumentFragment();
    for (var i = 0; i < 168; i++) {
      (function (idx) {
        var dayName = days[Math.floor(idx / 24)];
        var hourStr = formatHour(idx % 24);
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "hour-cell" + (idx === clinicIndex ? " is-clinic" : "");
        btn.setAttribute(
          "aria-label",
          idx === clinicIndex
            ? dayName + " " + hourStr + " — 1 hour inside the clinic"
            : dayName + " " + hourStr + " — outside the clinic"
        );
        btn.addEventListener("mouseenter", function () {
          stopWalk();
          selectHour(idx);
        });
        btn.addEventListener("focus", function () {
          stopWalk();
          selectHour(idx);
        });
        btn.addEventListener("click", function () {
          stopWalk();
          selectHour(idx);
        });
        cells.push(btn);
        fragment.appendChild(btn);
      })(i);
    }
    weekGrid.appendChild(fragment);
    selectHour(clinicIndex);

    // Calm guided walkthrough across key moments of the week
    var tourStops = [clinicIndex, 24 + 11, 48 + 20, 72 + 8, 96 + 15, 120 + 23, 144 + 14];
    var walkTimer = null;
    var walkPos = 0;

    var stopWalk = function () {
      if (walkTimer !== null) {
        window.clearInterval(walkTimer);
        walkTimer = null;
        if (walkLabel) walkLabel.textContent = "Walk through one week";
      }
    };

    if (walkBtn && walkLabel) {
      walkBtn.addEventListener("click", function () {
        if (walkTimer !== null) {
          stopWalk();
          return;
        }
        walkPos = 0;
        walkLabel.textContent = "Pause walkthrough";
        selectHour(tourStops[walkPos]);
        walkTimer = window.setInterval(function () {
          walkPos = (walkPos + 1) % tourStops.length;
          selectHour(tourStops[walkPos]);
        }, 2800);
      });
    }
  }

  // 5. Graceful fallback for The 167-Hour Therapy Gap MP4 if not yet dropped in assets/
  var video = document.getElementById("gapVideo");
  var fallback = document.getElementById("videoFallback");
  if (video && fallback) {
    var showFallback = function () {
      video.hidden = true;
      fallback.hidden = false;
    };
    var source = video.querySelector("source");
    if (source) {
      source.addEventListener("error", showFallback);
    }
    video.addEventListener("error", showFallback);
    video.addEventListener("loadedmetadata", function () {
      video.hidden = false;
      fallback.hidden = true;
    });
    window.setTimeout(function () {
      if (video.readyState === 0 && video.networkState === 3) {
        showFallback();
      }
    }, 300);
  }

  // 6. Quiet private compassion moment in Closing
  var pledgeBtn = document.getElementById("pledgeButton");
  var pledgeLabel = document.getElementById("pledgeLabel");
  var pledgeNote = document.getElementById("pledgeNote");
  if (pledgeBtn && pledgeLabel && pledgeNote) {
    pledgeBtn.addEventListener("click", function () {
      pledgeBtn.classList.add("is-taken");
      pledgeBtn.setAttribute("aria-expanded", "true");
      pledgeLabel.textContent = "Thank you for pausing here.";
      pledgeNote.hidden = false;
    });
  }

  // 7. Gentle "Share this message" interaction
  var shareBtn = document.getElementById("shareButton");
  var shareStatus = document.getElementById("shareStatus");
  if (shareBtn && shareStatus) {
    shareBtn.addEventListener("click", function () {
      var shareText =
        "Just show a little compassion for those who don't have a say in the matter. — New Leaf Community Initiative Inc.";
      var shareUrl = window.location.href;

      if (navigator.share) {
        navigator
          .share({
            title: "New Leaf Community Initiative Inc. — A Message to the World",
            text: shareText,
            url: shareUrl
          })
          .then(function () {
            shareStatus.textContent = "Thank you for sharing this message.";
          })
          .catch(function () {
            // User dismissed share sheet — stay quiet.
          });
        return;
      }

      var copyPayload = shareText + " " + shareUrl;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(copyPayload)
          .then(function () {
            shareStatus.textContent = "Message and link copied — thank you for sharing.";
          })
          .catch(function () {
            shareStatus.textContent = "Copy the page address from your browser to share this message.";
          });
      } else {
        shareStatus.textContent = "Copy the page address from your browser to share this message.";
      }
    });
  }
})();
