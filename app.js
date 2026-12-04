/* 舟山锚地供油指数看板 - 渲染逻辑 */
(function () {
  "use strict";

  var DATA_URL = "/data/latest.json";

  var currentLanguage = "zh";
  var currentData = null;
  var currentError = null;

  var I18N = {
    zh: {
      documentTitle: "舟山锚地供油指数看板",
      pageStatusLabel: "页面状态",
      eyebrow: "API 数据 · 精细化预报",
      title: "舟山锚地供油指数看板",
      subtitle: "条帚门锚地、虾峙门外锚地、马峙锚地、秀山东锚地的 MIO 供油指数精细化预报一览。",
      sourceLabel: "数据来源",
      sourceName: "舟山海洋气象台 zs121.com.cn",
      sourceShortName: "舟山海洋气象台",
      publishTimeLabel: "预报发布时间",
      localUpdateLabel: "本地更新时间",
      loading: "等待数据",
      refreshLocalData: "重新读取本地数据",
      unknown: "未知",
      loaded: "已加载",
      weatherSummary: "天气概况：",
      tideCurrentLink: "舟山海域潮汐潮流信息发布",
      dataReadFailed: "数据读取失败",
      readFailed: "读取失败",
      localDataUnavailable: "本地数据暂不可用",
      runScript: "请先运行 <code>python3 scripts/update_data.py</code> 生成数据文件。",
      tableTime: "时段（北京时间）",
      tableWindDirection: "风向",
      tableAverageWind: "平均风速",
      tableGust: "阵风",
      tableWave: "浪高",
      tableVisibility: "能见度",
      tableMio: "MIO评分",
      publishPrefix: "发布",
      currentPrefix: "当前",
      currentUnavailable: "暂无覆盖当前时刻的预报",
      footerSource: "数据来源：",
      footerMio: " · MIO 评分：",
      rating4: "适宜",
      rating3: "一般",
      rating2: "较差",
      rating1: "恶劣",
      legendOrder: "● 顺序：风力 阵风 浪高 能见度",
      ratings: {
        4: "适宜",
        3: "一般",
        2: "较差",
        1: "恶劣",
      },
      mioLabels: ["风力", "阵风", "浪高", "能见度"],
    },
    en: {
      documentTitle: "Zhoushan Anchorage MIO Dashboard",
      pageStatusLabel: "Page status",
      eyebrow: "API Data · Fine-grained Forecast",
      title: "Zhoushan Anchorage MIO Dashboard",
      subtitle: "Fine-grained MIO bunkering forecasts for Tiaozhoumen, Outer Xiazhimen, Mazhi, and East Xiushan anchorages.",
      sourceLabel: "Data source",
      sourceName: "Zhoushan Marine Meteorological Observatory zs121.com.cn",
      sourceShortName: "Zhoushan Marine Meteorological Observatory",
      publishTimeLabel: "Forecast issued",
      localUpdateLabel: "Local update",
      loading: "Waiting for data",
      refreshLocalData: "Reload local data",
      unknown: "Unknown",
      loaded: "Loaded",
      weatherSummary: "Weather summary: ",
      tideCurrentLink: "Zhoushan sea-area tide and current information",
      dataReadFailed: "Failed to read data",
      readFailed: "Read failed",
      localDataUnavailable: "Local data unavailable",
      runScript: "Run <code>python3 scripts/update_data.py</code> first to generate the data file.",
      tableTime: "Period (Beijing time)",
      tableWindDirection: "Wind",
      tableAverageWind: "Avg wind",
      tableGust: "Gust",
      tableWave: "Wave",
      tableVisibility: "Visibility",
      tableMio: "MIO rating",
      publishPrefix: "Issued",
      currentPrefix: "Current",
      currentUnavailable: "No forecast for the current time",
      footerSource: "Data source: ",
      footerMio: " · MIO rating: ",
      rating4: "Suitable",
      rating3: "Fair",
      rating2: "Poor",
      rating1: "Severe",
      legendOrder: "Order: wind, gust, wave, visibility",
      ratings: {
        4: "Suitable",
        3: "Fair",
        2: "Poor",
        1: "Severe",
      },
      mioLabels: ["Wind", "Gust", "Wave", "Visibility"],
    },
  };

  var ANCHOR_NAMES = {
    "条帚门锚地": "Tiaozhoumen Anchorage",
    "虾峙门外锚地": "Outer Xiazhimen Anchorage",
    "马峙锚地": "Mazhi Anchorage",
    "秀山东锚地": "East Xiushan Anchorage",
  };

  var WIND_DIRECTIONS = {
    "东风": "Easterly",
    "东南风": "Southeasterly",
    "南风": "Southerly",
    "西南风": "Southwesterly",
    "西风": "Westerly",
    "西北风": "Northwesterly",
    "北风": "Northerly",
    "东北风": "Northeasterly",
    "偏东风": "Easterly",
    "偏南风": "Southerly",
    "偏西风": "Westerly",
    "偏北风": "Northerly",
    "东到东南风": "East to southeast",
    "东到东北风": "East to northeast",
    "西到西南风": "West to southwest",
    "西到西北风": "West to northwest",
    "南到东南风": "South to southeast",
    "南到西南风": "South to southwest",
    "北到东北风": "North to northeast",
    "北到西北风": "North to northwest",
  };

  var MIO_COLORS = {
    4: { cls: "mio-4", bg: "#2f9d57" },
    3: { cls: "mio-3", bg: "#f5a623" },
    2: { cls: "mio-2", bg: "#f5732a" },
    1: { cls: "mio-1", bg: "#e53e3e" },
  };

  /* Data loading */

  function fetchLatestData() {
    return fetch(DATA_URL + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("读取数据失败: " + r.status);
      return r.json();
    });
  }

  function loadData() {
    var embeddedData = window.__ANCHOR_DATA__;
    if (embeddedData) {
      window.setTimeout(function () {
        fetchLatestData().then(function (data) {
          if (data.lastUpdated !== embeddedData.lastUpdated || data.publishTime !== embeddedData.publishTime) {
            window.__ANCHOR_DATA__ = data;
            render(data);
          }
        }).catch(function () {});
      }, 1000);
      return Promise.resolve(embeddedData);
    }

    return fetchLatestData();
  }

  /* Language */

  function languagePack() {
    return I18N[currentLanguage] || I18N.zh;
  }

  function t(key) {
    var pack = languagePack();
    return pack[key] !== undefined ? pack[key] : I18N.zh[key] || key;
  }

  function applyStaticTranslations() {
    document.documentElement.lang = currentLanguage === "en" ? "en" : "zh-CN";
    document.title = t("documentTitle");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria-label")));
    });
  }

  function updateLanguageButtons() {
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      var active = button.getAttribute("data-lang") === currentLanguage;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function setLoadingText() {
    var publishTime = document.getElementById("publish-time");
    var lastUpdated = document.getElementById("last-updated");
    var status = document.getElementById("status-pill");

    if (publishTime) publishTime.textContent = t("loading");
    if (lastUpdated) lastUpdated.textContent = t("loading");
    if (status) status.textContent = t("loading");
  }

  function setLanguage(lang) {
    if (lang !== "zh" && lang !== "en") return;
    currentLanguage = lang;
    applyStaticTranslations();
    updateLanguageButtons();

    if (currentData) {
      render(currentData);
    } else if (currentError) {
      renderError(currentError);
    } else {
      setLoadingText();
    }
  }

  function setupLanguageSwitcher() {
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      button.addEventListener("click", function () {
        setLanguage(button.getAttribute("data-lang"));
      });
    });
    updateLanguageButtons();
  }

  /* Helpers */

  function parseRiskrating(str) {
    if (!str) return [0, 0, 0, 0];
    return str.trim().split(/\s+/).map(Number);
  }

  function overallRating(ratings) {
    var valid = ratings.filter(function (v) { return v > 0; });
    return valid.length ? Math.min.apply(null, valid) : 1;
  }

  function ratingLabel(val) {
    return languagePack().ratings[val] || I18N.zh.ratings[val] || I18N.zh.ratings[1];
  }

  function ratingColor(val) {
    var color = MIO_COLORS[val] || MIO_COLORS[1];
    return {
      cls: color.cls,
      bg: color.bg,
      label: ratingLabel(val),
    };
  }

  var HOUR_MS = 60 * 60 * 1000;
  var DAY_MS = 24 * HOUR_MS;
  var BEIJING_OFFSET_MS = 8 * HOUR_MS;

  function parseTimeSlot(timeStr) {
    var m = String(timeStr || "").trim().match(/^(\d{1,2})日\s*(\d{1,2})时\s*[-－–—~～至]\s*(?:(\d{1,2})日\s*)?(\d{1,2})时$/);
    if (!m) return null;
    return { day: Number(m[1]), startHour: Number(m[2]), endDay: m[3] ? Number(m[3]) : null, endHour: Number(m[4]) };
  }

  function parseIssueDay(value) {
    var text = String(value || "");
    var m = text.match(/^(\d{4})年(\d{1,2})月(\d{1,2})日\d{1,2}时$/) ||
      text.match(/^(\d{4})(\d{2})(\d{2})\d{2}$/);
    if (!m) return null;
    // Treat UTC midnight here as a calendar date, not yet a Beijing instant.
    var midnight = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    var calendar = new Date(midnight);
    if (calendar.getUTCFullYear() !== Number(m[1]) ||
        calendar.getUTCMonth() + 1 !== Number(m[2]) ||
        calendar.getUTCDate() !== Number(m[3])) return null;
    return midnight;
  }

  function slotBounds(slot, issueDay) {
    if (!slot || slot.startHour > 23 || slot.endHour > 24) return null;
    var startDay = null;
    // The source omits month/year. Resolve relative to issuance, not the browser.
    for (var offset = -1; offset <= 14; offset++) {
      var candidate = issueDay + offset * DAY_MS;
      if (new Date(candidate).getUTCDate() === slot.day) {
        startDay = candidate;
        break;
      }
    }
    if (startDay === null) return null;

    var endDay = startDay;
    if (slot.endDay !== null && slot.endDay !== slot.day) {
      endDay += DAY_MS;
      if (new Date(endDay).getUTCDate() !== slot.endDay) return null;
    } else if (slot.endDay === null && slot.endHour < slot.startHour) {
      endDay += DAY_MS;
    }
    var start = startDay + slot.startHour * HOUR_MS - BEIJING_OFFSET_MS;
    var end = endDay + slot.endHour * HOUR_MS - BEIJING_OFFSET_MS;
    return end > start && end - start <= DAY_MS ? [start, end] : null;
  }

  function getCurrentSlotIndex(forecasts, issueDay, now) {
    if (issueDay === null) return -1;
    for (var i = 0; i < forecasts.length; i++) {
      var bounds = slotBounds(parseTimeSlot(forecasts[i].Time), issueDay);
      if (bounds && bounds[0] <= now && now < bounds[1]) return i;
    }
    return -1;
  }

  function translateAnchorName(name) {
    if (currentLanguage === "zh") return name;
    return ANCHOR_NAMES[name] || name;
  }

  function formatWindDirection(forecast) {
    if (currentLanguage === "zh") return forecast.WindDirect || "";
    return WIND_DIRECTIONS[forecast.WindDirect] || forecast.wd_en || forecast.WindDirect || "";
  }

  function ordinalDay(day) {
    var mod100 = day % 100;
    if (mod100 >= 11 && mod100 <= 13) return day + "th";
    switch (day % 10) {
      case 1:
        return day + "st";
      case 2:
        return day + "nd";
      case 3:
        return day + "rd";
      default:
        return day + "th";
    }
  }

  function padHour(hour) {
    return String(hour).padStart(2, "0");
  }

  function formatTimeSlot(timeStr) {
    if (currentLanguage === "zh") return timeStr || "";

    var slot = parseTimeSlot(timeStr);
    if (!slot) return timeStr || "";

    var endLabel = slot.endDay === null || slot.endDay === slot.day ? "" : ordinalDay(slot.endDay) + " ";
    return ordinalDay(slot.day) + " " + padHour(slot.startHour) + ":00-" + endLabel + padHour(slot.endHour) + ":00";
  }

  function formatPublishTime(value) {
    if (!value) return t("unknown");
    if (currentLanguage === "zh") return value;

    var m = String(value).match(/(\d{4})年(\d{1,2})月(\d{1,2})日(\d{1,2})时/);
    if (!m) return value;

    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var month = months[parseInt(m[2], 10) - 1] || m[2];
    return month + " " + parseInt(m[3], 10) + ", " + m[1] + " " + padHour(parseInt(m[4], 10)) + ":00";
  }

  function translateStatus(status) {
    if (!status) return t("loaded");
    if (currentLanguage === "zh") return status;

    var map = {
      "更新完成": "Updated",
      "部分更新": "Partially updated",
      "沿用上次数据": "Using cached data",
    };
    return map[status] || status;
  }

  function cleanWeatherText(raw) {
    return String(raw || "")
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function formatWeatherText(raw) {
    var text = cleanWeatherText(raw);
    if (!text || currentLanguage === "zh") return text;
    return translateWeatherText(text);
  }

  function translateWeatherText(text) {
    var body = text.replace(/^天气预报：/, "");
    var sentences = body.split("。").map(function (sentence) {
      return sentence.trim();
    }).filter(Boolean);

    if (!sentences.length) return "Forecast unavailable.";

    return ("Forecast: " + sentences.map(function (sentence) {
      return ensureEnglishWeather(translateWeatherSentence(sentence));
    }).filter(Boolean).join(" "))
      .replace(/,\s*,+/g, ",")
      .replace(/\s+,/g, ",")
      .replace(/\s+/g, " ")
      .trim();
  }

  function translateWeatherSentence(sentence) {
    var rangeCondition = translateRangeConditionSentence(sentence);
    if (rangeCondition) return rangeCondition;

    var dayList = sentence.match(/^(今天|明天|后天)、(今天|明天|后天)(.+)$/);
    if (dayList) {
      return dayLabel(dayList[1]) + " and " + dayLabel(dayList[2]).toLowerCase() + ", " +
        translateWeatherClause(dayList[3]) + ".";
    }

    var dateRange = sentence.match(/^(\d{1,2})-(\d{1,2})日(.+)$/);
    if (dateRange) {
      return "From the " + ordinalDay(parseInt(dateRange[1], 10)) + " to the " +
        ordinalDay(parseInt(dateRange[2], 10)) + ", " + translateWeatherClause(dateRange[3]) + ".";
    }

    var temp = sentence.match(/^预计(今天|明天|后天)?最高气温([\d.-]+)摄氏度，(今天|明天|后天)?最低气温([\d.-]+)摄氏度$/);
    if (temp) {
      return dayPossessive(temp[1] || "今天") + " high is expected to be " + temp[2] + " deg C; " +
        dayPossessive(temp[3] || "明天").toLowerCase() + " low " + temp[4] + " deg C.";
    }

    var prefix = "";
    var prefixMatch = sentence.match(/^(今天|明天|后天)/);
    if (prefixMatch) {
      prefix = dayLabel(prefixMatch[1]);
      sentence = sentence.slice(prefixMatch[1].length);
    } else {
      prefixMatch = sentence.match(/^(\d{1,2})月(\d{1,2})日/);
      if (prefixMatch) {
        prefix = "On " + monthName(parseInt(prefixMatch[1], 10)) + " " + parseInt(prefixMatch[2], 10);
        sentence = sentence.slice(prefixMatch[0].length);
      } else {
        prefixMatch = sentence.match(/^(\d{1,2})日/);
        if (prefixMatch) {
          prefix = "On the " + ordinalDay(parseInt(prefixMatch[1], 10));
          sentence = sentence.slice(prefixMatch[0].length);
        }
      }
    }

    var timeMatch = sentence.match(/^(早晨|上午|中午|下午|傍晚|夜里)/);
    if (timeMatch) {
      var time = timeLabel(timeMatch[1]);
      if (prefix === "Today" && time === "morning") {
        prefix = "This morning";
      } else {
        prefix += (prefix ? " " : "") + time;
      }
      sentence = sentence.slice(timeMatch[1].length);
    }

    var clauses = sentence.split("，").map(function (clause) {
      return translateWeatherClause(clause.trim());
    }).filter(Boolean);

    var translated = clauses.join(", ");
    if (!translated) return prefix ? prefix + "." : "";
    return (prefix ? prefix + ", " : "") + translated + ".";
  }

  function translateRangeConditionSentence(sentence) {
    var conditionMatch = sentence.match(/^(.+?)(局部有雾|有雾)$/);
    if (!conditionMatch || conditionMatch[1].indexOf("到") === -1) return "";

    var condition = translateWeatherClause(conditionMatch[2]);
    var ranges = conditionMatch[1].split("、").map(function (range) {
      return translateTimeRange(range.trim());
    }).filter(Boolean);

    if (!ranges.length) return "";
    return capitalize(condition) + " from " + ranges.join(" and from ") + ".";
  }

  function translateTimeRange(value) {
    var parts = String(value || "").split("到");
    if (parts.length < 2) return "";
    return translateTimePoint(parts[0]) + " to " + translateTimePoint(parts.slice(1).join("到"));
  }

  function translateTimePoint(value) {
    var text = String(value || "").trim();
    var special = {
      "今天早晨": "this morning",
      "今天上午": "this morning",
      "今天中午": "noon today",
      "今天下午": "this afternoon",
      "今天傍晚": "this evening",
      "今天夜里": "tonight",
      "今天半夜": "late tonight",
      "明天早晨": "tomorrow morning",
      "明天上午": "tomorrow morning",
      "明天中午": "tomorrow noon",
      "明天下午": "tomorrow afternoon",
      "明天傍晚": "tomorrow evening",
      "明天夜里": "tomorrow night",
      "明天半夜": "late tomorrow night",
      "后天早晨": "the morning of the day after tomorrow",
      "后天上午": "the morning of the day after tomorrow",
      "后天中午": "noon of the day after tomorrow",
      "后天下午": "the afternoon of the day after tomorrow",
      "后天傍晚": "the evening of the day after tomorrow",
      "后天夜里": "the night of the day after tomorrow",
      "后天半夜": "late night on the day after tomorrow",
    };
    if (special[text]) return special[text];

    var dayTime = text.match(/^(今天|明天|后天)(早晨|上午|中午|下午|傍晚|夜里|半夜)$/);
    if (dayTime) return dayLabel(dayTime[1]).toLowerCase() + " " + timeLabel(dayTime[2]);

    var dateTime = text.match(/^(\d{1,2})日(早晨|上午|中午|下午|傍晚|夜里|半夜)?$/);
    if (dateTime) {
      return "the " + ordinalDay(parseInt(dateTime[1], 10)) +
        (dateTime[2] ? " " + timeLabel(dateTime[2]) : "");
    }

    return ensureEnglishWeather(translateWeatherClause(text));
  }

  function capitalize(value) {
    value = String(value || "");
    return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
  }

  function hasChinese(text) {
    return /[\u3400-\u9fff]/.test(String(text || ""));
  }

  function ensureEnglishWeather(text) {
    if (!text) return text;
    if (!hasChinese(text)) return text;

    var cleaned = String(text)
      .replace(/[\u3400-\u9fff]+/g, "")
      .replace(/[，。、；：、]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    return cleaned || "Forecast details unavailable.";
  }

  function dayLabel(value) {
    return {
      "今天": "Today",
      "明天": "Tomorrow",
      "后天": "The day after tomorrow",
    }[value] || value;
  }

  function dayPossessive(value) {
    return {
      "今天": "Today's",
      "明天": "Tomorrow's",
      "后天": "The day after tomorrow's",
    }[value] || "Expected";
  }

  function monthName(month) {
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months[month - 1] || String(month);
  }

  function timeLabel(value) {
    return {
      "早晨": "morning",
      "上午": "morning",
      "中午": "noon",
      "下午": "afternoon",
      "傍晚": "evening",
      "夜里": "night",
    }[value] || value;
  }

  function translateWeatherClause(clause) {
    var exact = {
      "晴": "sunny",
      "多云": "cloudy",
      "阴": "overcast",
      "晴到多云": "sunny to cloudy",
      "晴转多云": "sunny, turning cloudy",
      "多云到晴": "cloudy to sunny",
      "阴到多云": "overcast to cloudy",
      "阴有阵雨": "overcast with showers",
      "阴有阵雨或雷雨": "overcast with showers or thunderstorms",
      "局部有阵雨": "isolated showers",
      "阵雨": "showers",
      "阵雨或雷雨": "showers or thunderstorms",
      "下午起阴有阵雨": "overcast with showers from the afternoon",
      "下午起阴有阵雨或雷雨": "overcast with showers or thunderstorms from the afternoon",
      "下午起阴有时有阵雨或雷雨": "overcast with occasional showers or thunderstorms from the afternoon",
      "中午起局部有阵雨": "isolated showers from noon",
      "夜里阴有阵雨或雷雨": "overcast with showers or thunderstorms at night",
      "上午转多云到晴": "turning cloudy to sunny in the morning",
      "多云转阴有阵雨": "cloudy, turning overcast with showers",
      "夜里雨量中等": "with moderate rainfall at night",
      "雨量中等": "with moderate rainfall",
      "雨量中到大": "with moderate to heavy rainfall",
      "雨止转多云到晴": "rain ending and turning cloudy to sunny",
      "下半夜转阴到多云": "turning overcast to cloudy after midnight",
      "局部有雾": "patchy fog",
      "有雾": "fog",
    };

    if (exact[clause]) return exact[clause];

    var translated = clause;
    [
      ["下午起", "from the afternoon "],
      ["中午起", "from noon "],
      ["夜里", "at night "],
      ["上午", "in the morning "],
      ["早晨", "morning"],
      ["下半夜", "after midnight "],
      ["半夜", "late night"],
      ["雨止转", "rain ending and turning "],
      ["有时有阵雨或雷雨", "occasional showers or thunderstorms"],
      ["有时有阵雨", "occasional showers"],
      ["下午转阴有时有小雨", "turning overcast with occasional light rain in the afternoon"],
      ["阴有阵雨或雷雨", "overcast with showers or thunderstorms"],
      ["阴有阵雨", "overcast with showers"],
      ["阵雨或雷雨", "showers or thunderstorms"],
      ["雨量中到大", "with moderate to heavy rainfall"],
      ["雨量中等", "with moderate rainfall"],
      ["晴转多云", "sunny, turning cloudy"],
      ["晴到多云", "sunny to cloudy"],
      ["阴到多云", "overcast to cloudy"],
      ["多云到晴", "cloudy to sunny"],
      ["局部有雾", "patchy fog"],
      ["局部有阵雨", "isolated showers"],
      ["雷雨", "thunderstorms"],
      ["阵雨", "showers"],
      ["今天", "today"],
      ["明天", "tomorrow"],
      ["后天", "the day after tomorrow"],
      ["多云", "cloudy"],
      ["晴", "sunny"],
      ["阴", "overcast"],
      ["转", ", turning "],
      ["到", " to "],
      ["、", " and "],
      ["或", " or "],
    ].forEach(function (pair) {
      translated = translated.split(pair[0]).join(pair[1]);
    });

    return translated
      .replace(/(\d{1,2})月(\d{1,2})日/g, function (_, month, day) {
        return monthName(parseInt(month, 10)) + " " + parseInt(day, 10);
      })
      .replace(/(\d{1,2})日/g, function (_, day) {
        return "the " + ordinalDay(parseInt(day, 10));
      })
      .replace(/,\s*,+/g, ",")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(str) {
    var div = document.createElement("div");
    div.appendChild(document.createTextNode(str || ""));
    return div.innerHTML;
  }

  /* Rendering */

  function makeMioDots(ratings) {
    var labels = languagePack().mioLabels;
    var html = '<div class="mio-cell">';
    for (var i = 0; i < ratings.length; i++) {
      var val = ratings[i];
      var info = ratingColor(val);
      html += '<span class="mio-dot ' + info.cls + '" title="' + escapeHtml(labels[i] + ": " + info.label + " (" + val + ")") + '"></span>';
    }
    html += "</div>";
    return html;
  }

  function buildTable(forecasts, currentIdx) {
    var html = '<div class="forecast-table-wrap"><table class="forecast-table">';
    html += "<thead><tr>";
    html += "<th>" + escapeHtml(t("tableTime")) + "</th>";
    html += "<th>" + escapeHtml(t("tableWindDirection")) + "</th>";
    html += "<th>" + escapeHtml(t("tableAverageWind")) + "</th>";
    html += "<th>" + escapeHtml(t("tableGust")) + "</th>";
    html += "<th>" + escapeHtml(t("tableWave")) + "</th>";
    html += "<th>" + escapeHtml(t("tableVisibility")) + "</th>";
    html += "<th>" + escapeHtml(t("tableMio")) + "</th>";
    html += "</tr></thead><tbody>";

    var prevDay = null;

    for (var i = 0; i < forecasts.length; i++) {
      var f = forecasts[i];
      var ratings = parseRiskrating(f.Riskrating);
      var slot = parseTimeSlot(f.Time);
      var dayVal = slot ? slot.day : null;

      var rowClass = "";
      if (i === currentIdx) rowClass += " current-slot";
      if (prevDay !== null && dayVal !== null && dayVal !== prevDay) rowClass += " day-sep";
      prevDay = dayVal;

      html += '<tr class="' + rowClass.trim() + '">';
      html += "<td>" + escapeHtml(formatTimeSlot(f.Time)) + "</td>";
      html += "<td>" + escapeHtml(formatWindDirection(f)) + "</td>";
      html += "<td>" + escapeHtml(String(f.WindSpeedAvg)) + " m/s</td>";
      html += "<td>" + escapeHtml(String(f.WindSpeed)) + " m/s</td>";
      html += "<td>" + escapeHtml(f.WindWave) + "</td>";
      html += "<td>" + escapeHtml(f.Vis) + "</td>";
      html += "<td>" + makeMioDots(ratings) + "</td>";
      html += "</tr>";
    }

    html += "</tbody></table></div>";
    return html;
  }

  function buildCard(name, anchorData, issueDay, now) {
    var forecasts = anchorData.PreciseForecast || [];
    var anchorIssueDay = anchorData.PreciseForecastTime ?
      parseIssueDay(anchorData.PreciseForecastTime) : issueDay;
    var currentIdx = getCurrentSlotIndex(forecasts, anchorIssueDay, now);

    var card = document.createElement("article");
    card.className = "anchor-card";

    var headerHtml = '<header class="anchor-header">';
    headerHtml += "<div>";
    headerHtml += '<h2 class="anchor-name">' + escapeHtml(translateAnchorName(name)) + "</h2>";
    if (anchorData.PreciseForecastTime) {
      headerHtml += '<p class="anchor-publish-time">' + escapeHtml(t("publishPrefix")) + ": " + escapeHtml(formatPublishTime(anchorData.PreciseForecastTime)) + "</p>";
    }
    headerHtml += "</div>";
    if (currentIdx >= 0) {
      var currentRatings = parseRiskrating(forecasts[currentIdx].Riskrating);
      var overallInfo = ratingColor(overallRating(currentRatings));
      headerHtml += '<span class="overall-badge" style="background:' + overallInfo.bg + '22;color:' + overallInfo.bg + '">';
      headerHtml += '<span class="dot" style="background:' + overallInfo.bg + '"></span>';
      headerHtml += escapeHtml(t("currentPrefix") + " " + overallInfo.label);
      headerHtml += "</span>";
    } else {
      headerHtml += '<span class="overall-badge" style="color:var(--muted)">' + escapeHtml(t("currentUnavailable")) + "</span>";
    }
    headerHtml += "</header>";

    card.innerHTML = headerHtml + buildTable(forecasts, currentIdx);

    var legend = document.createElement("div");
    legend.className = "mio-legend";
    legend.innerHTML =
      '<span class="mio-legend-item"><span class="mio-legend-dot" style="background:var(--mio-4)"></span>4 ' + escapeHtml(ratingLabel(4)) + "</span>" +
      '<span class="mio-legend-item"><span class="mio-legend-dot" style="background:var(--mio-3)"></span>3 ' + escapeHtml(ratingLabel(3)) + "</span>" +
      '<span class="mio-legend-item"><span class="mio-legend-dot" style="background:var(--mio-2)"></span>2 ' + escapeHtml(ratingLabel(2)) + "</span>" +
      '<span class="mio-legend-item"><span class="mio-legend-dot" style="background:var(--mio-1)"></span>1 ' + escapeHtml(ratingLabel(1)) + "</span>" +
      '<span class="mio-legend-item mio-legend-order">' + escapeHtml(t("legendOrder")) + "</span>";
    card.appendChild(legend);

    return card;
  }

  function render(data) {
    currentData = data;
    currentError = null;

    var grid = document.getElementById("anchor-grid");
    var publishTime = document.getElementById("publish-time");
    var lastUpdated = document.getElementById("last-updated");
    var status = document.getElementById("status-pill");
    var weatherText = document.getElementById("weather-text");

    publishTime.textContent = formatPublishTime(data.publishTime);
    lastUpdated.textContent = data.lastUpdated || t("unknown");
    status.textContent = translateStatus(data.status);

    var anchorNames = Object.keys(data.anchors || {});
    weatherText.textContent = "";
    if (anchorNames.length > 0) {
      var firstAnchor = data.anchors[anchorNames[0]];
      if (firstAnchor && firstAnchor.Text) {
        weatherText.innerHTML = "<strong>" + escapeHtml(t("weatherSummary")) + "</strong>" + escapeHtml(formatWeatherText(firstAnchor.Text));
      }
    }

    grid.innerHTML = "";

    var issueDay = parseIssueDay(data.publishCode);
    if (issueDay === null) issueDay = parseIssueDay(data.publishTime);
    var now = Date.now();
    for (var i = 0; i < anchorNames.length; i++) {
      var name = anchorNames[i];
      var card = buildCard(name, data.anchors[name], issueDay, now);
      grid.appendChild(card);
    }
  }

  function renderError(error) {
    currentError = error;
    currentData = null;

    var grid = document.getElementById("anchor-grid");
    var publishTime = document.getElementById("publish-time");
    var lastUpdated = document.getElementById("last-updated");
    var status = document.getElementById("status-pill");
    var weatherText = document.getElementById("weather-text");

    publishTime.textContent = t("unknown");
    lastUpdated.textContent = t("readFailed");
    status.textContent = t("localDataUnavailable");
    weatherText.textContent = "";
    grid.innerHTML =
      '<article class="anchor-card" style="grid-column:1/-1;padding:40px;text-align:center">' +
      '<h2 style="margin:0 0 12px;font-size:20px">' + escapeHtml(t("dataReadFailed")) + "</h2>" +
      '<p style="color:var(--muted)">' + escapeHtml(error.message) + "</p>" +
      '<p style="color:var(--muted);margin-top:12px">' + t("runScript") + "</p>" +
      "</article>";
  }

  function refresh() {
    loadData()
      .then(function (data) { render(data); })
      .catch(function (err) { renderError(err); });
  }

  setupLanguageSwitcher();
  applyStaticTranslations();
  setLoadingText();

  document.getElementById("refresh-button").addEventListener("click", function () {
    if (window.__ANCHOR_DATA__) {
      window.location.reload();
      return;
    }
    refresh();
  });

  refresh();
})();
