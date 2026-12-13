// 安心用藥大作戰：闖關引擎與互動邏輯
(function () {
  const STORAGE_KEY = "med_quest_v1";

  const state = {
    playerName: "",
    cleared: {}, // { [levelId]: bestHearts }
    freePlay: false
  };

  let session = null; // { level, stepIndex, hp, stepData }

  // DOM 參照
  const el = {
    screenMap: document.getElementById("screen-map"),
    screenLevel: document.getElementById("screen-level"),
    screenCert: document.getElementById("screen-cert"),
    btnHome: document.getElementById("btn-home"),
    btnKnowledge: document.getElementById("btn-knowledge"),
    btnResetProgress: document.getElementById("btn-reset-progress"),
    knowledgeCount: document.getElementById("knowledge-count"),
    toggleFreePlay: document.getElementById("toggle-free-play"),
    hudProgressText: document.getElementById("hud-progress-text"),
    hudProgressFill: document.getElementById("hud-progress-fill"),
    playerName: document.getElementById("player-name"),
    btnStartNext: document.getElementById("btn-start-next"),
    statCleared: document.getElementById("stat-cleared"),
    statStars: document.getElementById("stat-stars"),
    unitGrid: document.getElementById("unit-grid"),
    certBanner: document.getElementById("cert-banner"),
    btnOpenCert: document.getElementById("btn-open-cert"),
    levelUnitBadge: document.getElementById("level-unit-badge"),
    levelStepBadge: document.getElementById("level-step-badge"),
    levelTitle: document.getElementById("level-title"),
    levelDesc: document.getElementById("level-desc"),
    hpHearts: document.getElementById("hp-hearts"),
    stageContainer: document.getElementById("stage-container"),
    feedbackModal: document.getElementById("feedback-modal"),
    modalIcon: document.getElementById("modal-icon"),
    modalTitle: document.getElementById("modal-title"),
    modalBody: document.getElementById("modal-body"),
    modalActions: document.getElementById("modal-actions"),
    knowledgeModal: document.getElementById("knowledge-modal"),
    knowledgeList: document.getElementById("knowledge-list"),
    btnCloseKnowledge: document.getElementById("btn-close-knowledge"),
    certName: document.getElementById("cert-name"),
    certLevels: document.getElementById("cert-levels"),
    certStars: document.getElementById("cert-stars"),
    certDate: document.getElementById("cert-date"),
    btnPrintCert: document.getElementById("btn-print-cert"),
    btnCertBack: document.getElementById("btn-cert-back"),
    btnCertReset: document.getElementById("btn-cert-reset")
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state.playerName = parsed.playerName || "";
        state.cleared = parsed.cleared || {};
      }
    } catch (_) {}
    el.playerName.value = state.playerName;
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          playerName: state.playerName,
          cleared: state.cleared
        })
      );
    } catch (_) {}
  }

  function isUnitUnlocked(unitId) {
    const unitLevels = LEVELS.filter((l) => l.unitId === unitId);
    return unitLevels.every((l) => state.cleared[l.id] > 0);
  }

  function isLevelUnlocked(levelId) {
    if (state.freePlay) return true;
    if (levelId === 1) return true;
    return Boolean(state.cleared[levelId - 1]);
  }

  function getNextPlayableLevelId() {
    for (const lv of LEVELS) {
      if (!state.cleared[lv.id]) return lv.id;
    }
    return 1;
  }

  function showScreen(name) {
    el.screenMap.classList.toggle("active", name === "map");
    el.screenLevel.classList.toggle("active", name === "level");
    el.screenCert.classList.toggle("active", name === "cert");
    el.btnHome.style.display = name === "map" ? "none" : "inline-flex";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderMap() {
    const clearedCount = Object.keys(state.cleared).length;
    const totalStars = Object.values(state.cleared).reduce((a, b) => a + b, 0);
    const unlockedUnits = UNITS.filter((u) => isUnitUnlocked(u.id)).length;

    el.hudProgressText.textContent = `${clearedCount} / ${LEVELS.length} 關`;
    el.hudProgressFill.style.width = `${(clearedCount / LEVELS.length) * 100}%`;
    el.statCleared.textContent = `${clearedCount}/${LEVELS.length}`;
    el.statStars.textContent = `${totalStars}/${LEVELS.length * 3}`;
    el.knowledgeCount.textContent = unlockedUnits;

    const nextId = getNextPlayableLevelId();
    if (clearedCount === LEVELS.length) {
      el.btnStartNext.textContent = "🏆 查看小藥師結業證書";
      el.certBanner.classList.remove("hidden");
    } else {
      el.btnStartNext.textContent = `🚀 挑戰第 ${nextId} 關`;
      el.certBanner.classList.add("hidden");
    }

    el.unitGrid.innerHTML = "";
    UNITS.forEach((unit) => {
      const card = document.createElement("div");
      card.className = "unit-card";
      const unitLevels = LEVELS.filter((l) => l.unitId === unit.id);

      card.innerHTML = `
        <div class="unit-card-header">
          <div class="unit-icon">${unit.icon}</div>
          <div>
            <h3>${unit.title}</h3>
            <p>${unit.subtitle}</p>
          </div>
        </div>
        <div class="level-list"></div>
      `;

      const listEl = card.querySelector(".level-list");
      unitLevels.forEach((lv) => {
        const clearedHearts = state.cleared[lv.id] || 0;
        const unlocked = isLevelUnlocked(lv.id);
        const btn = document.createElement("button");
        btn.className = `level-node ${clearedHearts ? "completed" : unlocked ? "unlocked" : "locked"}`;
        btn.disabled = !unlocked;

        const statusText = clearedHearts
          ? `✅ 已過關 (${"❤️".repeat(clearedHearts)})`
          : unlocked
          ? "▶️ 開始挑戰"
          : "🔒 尚未解鎖";

        btn.innerHTML = `
          <div>
            <div class="level-node-title">${lv.title}</div>
            <div class="level-node-sub">${lv.desc}</div>
          </div>
          <div class="level-node-status">${statusText}</div>
        `;

        if (unlocked) {
          btn.addEventListener("click", () => startLevel(lv.id));
        }
        listEl.appendChild(btn);
      });

      el.unitGrid.appendChild(card);
    });
  }

  function startLevel(levelId) {
    const level = LEVELS.find((l) => l.id === levelId);
    if (!level) return;
    session = {
      level,
      stepIndex: 0,
      hp: 3,
      stepData: null
    };
    showScreen("level");
    renderStep();
  }

  function renderHearts() {
    const alive = "❤️".repeat(Math.max(0, session.hp));
    const dead = "🖤".repeat(Math.max(0, 3 - session.hp));
    el.hpHearts.textContent = alive + dead;
  }

  function renderStep() {
    const { level, stepIndex } = session;
    const step = level.steps[stepIndex];
    const unit = UNITS.find((u) => u.id === level.unitId);

    el.levelUnitBadge.textContent = `${unit.icon} ${unit.title}`;
    el.levelStepBadge.textContent = `關卡任務 ${stepIndex + 1} / ${level.steps.length}`;
    el.levelTitle.textContent = level.title;
    el.levelDesc.textContent = level.desc;
    renderHearts();

    el.stageContainer.innerHTML = "";

    const scenarioDiv = document.createElement("div");
    scenarioDiv.className = "scenario-banner";
    scenarioDiv.innerHTML = `<strong>📖 生活情境：</strong>${step.scenario}`;
    el.stageContainer.appendChild(scenarioDiv);

    const promptP = document.createElement("p");
    promptP.className = "prompt-question";
    promptP.textContent = step.prompt;
    el.stageContainer.appendChild(promptP);

    if (step.type === "classify") {
      renderClassifyStep(step);
    } else if (step.type === "scenario") {
      renderScenarioStep(step);
    } else if (step.type === "spot") {
      renderSpotStep(step);
    } else if (step.type === "sequence") {
      renderSequenceStep(step);
    }
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ---------- 題型 1：分類題 ----------
  function renderClassifyStep(step) {
    if (!session.stepData || session.stepData.stepRef !== step) {
      session.stepData = {
        stepRef: step,
        shuffledItems: shuffleArray(step.items),
        selectedChipId: null,
        assignments: {} // { [itemId]: binId }
      };
    }
    const data = session.stepData;

    const pool = document.createElement("div");
    pool.className = "classify-pool";
    const unplaced = data.shuffledItems.filter((it) => !data.assignments[it.id]);

    if (unplaced.length === 0) {
      pool.innerHTML = `<span class="helper-tip">✅ 所有項目都已放入分類區，請按下方「檢查分類」確認答案！</span>`;
    } else {
      unplaced.forEach((it) => {
        pool.appendChild(createClassifyChip(it, data));
      });
    }
    el.stageContainer.appendChild(pool);

    const binsGrid = document.createElement("div");
    binsGrid.className = `bins-grid ${data.selectedChipId ? "has-selection" : ""}`;

    step.bins.forEach((bin) => {
      const box = document.createElement("div");
      box.className = "bin-box";
      box.innerHTML = `
        <div class="bin-title">${bin.title}</div>
        <div class="bin-hint">${bin.hint}</div>
        <div class="bin-items"></div>
      `;

      const itemsWrap = box.querySelector(".bin-items");
      step.items
        .filter((it) => data.assignments[it.id] === bin.id)
        .forEach((it) => {
          const chip = createClassifyChip(it, data);
          chip.title = "點擊可移回上方或改放其他區";
          itemsWrap.appendChild(chip);
        });

      box.addEventListener("click", (e) => {
        if (e.target.closest(".drag-chip")) return;
        if (data.selectedChipId) {
          data.assignments[data.selectedChipId] = bin.id;
          data.selectedChipId = null;
          renderStep();
        }
      });

      box.addEventListener("dragover", (e) => {
        e.preventDefault();
        box.classList.add("drag-over");
      });
      box.addEventListener("dragleave", () => box.classList.remove("drag-over"));
      box.addEventListener("drop", (e) => {
        e.preventDefault();
        box.classList.remove("drag-over");
        const itemId = e.dataTransfer.getData("text/plain");
        if (itemId) {
          data.assignments[itemId] = bin.id;
          data.selectedChipId = null;
          renderStep();
        }
      });

      binsGrid.appendChild(box);
    });
    el.stageContainer.appendChild(binsGrid);

    const footer = document.createElement("div");
    footer.className = "stage-footer";
    footer.innerHTML = `<span class="helper-tip">💡 操作提示：點選項目卡片（亮起黃色）後，再點目標分類框即可放入（電腦也可拖曳）。</span>`;

    const submitBtn = document.createElement("button");
    submitBtn.className = "btn-primary";
    submitBtn.textContent = "檢查分類結果";
    submitBtn.disabled = unplaced.length > 0;
    submitBtn.addEventListener("click", () => {
      const wrongItems = step.items.filter(
        (it) => data.assignments[it.id] !== it.answerBin
      );
      if (wrongItems.length === 0) {
        handleStepSuccess("分類完全正確！每一項藥品都找到了最安全的位置。");
      } else {
        // 只把答錯的項目退回上方待重選
        wrongItems.forEach((it) => delete data.assignments[it.id]);
        const msg = wrongItems.map((it) => `• ${it.feedbackWrong}`).join("<br>");
        handleStepWrong(
          `有 ${wrongItems.length} 個項目放錯位置囉（已退回上方待重新分類）：<br><br>${msg}`
        );
      }
    });

    footer.appendChild(submitBtn);
    el.stageContainer.appendChild(footer);
  }

  function createClassifyChip(item, data) {
    const chip = document.createElement("div");
    chip.className = `drag-chip ${data.selectedChipId === item.id ? "active-chip" : ""}`;
    chip.textContent = item.label;
    chip.draggable = true;

    chip.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", item.id);
      data.selectedChipId = item.id;
    });

    chip.addEventListener("click", (e) => {
      e.stopPropagation();
      if (data.assignments[item.id] && data.selectedChipId !== item.id) {
        delete data.assignments[item.id];
        data.selectedChipId = item.id;
      } else if (data.selectedChipId === item.id) {
        data.selectedChipId = null;
      } else {
        data.selectedChipId = item.id;
      }
      renderStep();
    });
    return chip;
  }

  // ---------- 題型 2：情境決策 ----------
  function renderScenarioStep(step) {
    if (!session.stepData || session.stepData.stepRef !== step) {
      session.stepData = {
        stepRef: step,
        shuffledOptions: shuffleArray(step.options),
        selectedIndex: null
      };
    }
    const data = session.stepData;
    const keys = ["A", "B", "C", "D"];

    const grid = document.createElement("div");
    grid.className = "options-grid";

    data.shuffledOptions.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = `option-btn ${data.selectedIndex === idx ? "selected" : ""}`;
      btn.innerHTML = `<span class="option-key">${keys[idx]}</span><span>${opt.text}</span>`;
      btn.addEventListener("click", () => {
        data.selectedIndex = idx;
        renderStep();
      });
      grid.appendChild(btn);
    });
    el.stageContainer.appendChild(grid);

    const footer = document.createElement("div");
    footer.className = "stage-footer";
    footer.innerHTML = `<span class="helper-tip">💡 仔細想一想生活後果，選出最安全正確的作法。</span>`;

    const submitBtn = document.createElement("button");
    submitBtn.className = "btn-primary";
    submitBtn.textContent = "送出決定";
    submitBtn.disabled = data.selectedIndex === null;
    submitBtn.addEventListener("click", () => {
      const chosen = data.shuffledOptions[data.selectedIndex];
      if (chosen.isCorrect) {
        handleStepSuccess(chosen.feedback);
      } else {
        handleStepWrong(chosen.feedback);
      }
    });

    footer.appendChild(submitBtn);
    el.stageContainer.appendChild(footer);
  }

  // ---------- 題型 3：找碴 / 多選 ----------
  function renderSpotStep(step) {
    if (!session.stepData || session.stepData.stepRef !== step) {
      session.stepData = {
        stepRef: step,
        shuffledCards: shuffleArray(step.cards),
        pickedIds: new Set()
      };
    }
    const data = session.stepData;

    const grid = document.createElement("div");
    grid.className = "spot-grid";

    data.shuffledCards.forEach((c) => {
      const isPicked = data.pickedIds.has(c.id);
      const btn = document.createElement("button");
      btn.className = `spot-card ${isPicked ? "picked" : ""}`;
      btn.innerHTML = `<span>${isPicked ? "🚨" : "⬜"}</span><span>${c.text}</span>`;
      btn.addEventListener("click", () => {
        if (isPicked) data.pickedIds.delete(c.id);
        else data.pickedIds.add(c.id);
        renderStep();
      });
      grid.appendChild(btn);
    });
    el.stageContainer.appendChild(grid);

    const footer = document.createElement("div");
    footer.className = "stage-footer";
    footer.innerHTML = `<span class="helper-tip">💡 已選取 ${data.pickedIds.size} 項（請仔細核對，漏選或誤選都會扣愛心喔！）</span>`;

    const submitBtn = document.createElement("button");
    submitBtn.className = "btn-primary";
    submitBtn.textContent = "確認送出";
    submitBtn.disabled = data.pickedIds.size === 0;
    submitBtn.addEventListener("click", () => {
      const targets = step.cards.filter((c) => c.isHazard);
      const missed = targets.filter((c) => !data.pickedIds.has(c.id));
      const falseAlarm = step.cards.filter(
        (c) => !c.isHazard && data.pickedIds.has(c.id)
      );

      if (missed.length === 0 && falseAlarm.length === 0) {
        const summary = targets.map((c) => `• ${c.feedback}`).join("<br>");
        handleStepSuccess(`全部抓出來了！<br><br>${summary}`);
      } else {
        const hints = [];
        if (missed.length > 0) {
          hints.push(`還有 <strong>${missed.length}</strong> 個目標沒有選到喔！`);
        }
        falseAlarm.forEach((c) => hints.push(`• ${c.feedback}`));
        handleStepWrong(hints.join("<br>"));
      }
    });

    footer.appendChild(submitBtn);
    el.stageContainer.appendChild(footer);
  }

  // ---------- 題型 4：步驟排序 ----------
  function renderSequenceStep(step) {
    if (!session.stepData || session.stepData.stepRef !== step) {
      // 打亂顯示順序，確保不會剛好直接是正確順序
      let shuffled = shuffleArray(step.items);
      if (shuffled.every((it, idx) => it.correctOrder === idx + 1)) {
        shuffled = shuffleArray(step.items);
        if (shuffled.every((it, idx) => it.correctOrder === idx + 1) && shuffled.length > 1) {
          [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
        }
      }
      session.stepData = {
        stepRef: step,
        shuffled,
        orderIds: []
      };
    }
    const data = session.stepData;

    const slotsWrap = document.createElement("div");
    slotsWrap.className = "sequence-slots";

    for (let i = 0; i < step.items.length; i++) {
      const slot = document.createElement("div");
      slot.className = "seq-slot";
      const assignedId = data.orderIds[i];
      const item = assignedId
        ? step.items.find((it) => it.id === assignedId)
        : null;

      slot.innerHTML = `<div class="seq-num">${i + 1}</div>`;
      if (item) {
        const chip = document.createElement("div");
        chip.className = "drag-chip";
        chip.textContent = item.label;
        chip.title = "點擊可取消此步驟";
        chip.addEventListener("click", () => {
          data.orderIds.splice(i, 1);
          renderStep();
        });
        slot.appendChild(chip);
      } else {
        const placeholder = document.createElement("span");
        placeholder.className = "helper-tip";
        placeholder.textContent = "請從下方點選對應步驟...";
        slot.appendChild(placeholder);
      }
      slotsWrap.appendChild(slot);
    }
    el.stageContainer.appendChild(slotsWrap);

    const pool = document.createElement("div");
    pool.className = "classify-pool";
    const remaining = data.shuffled.filter(
      (it) => !data.orderIds.includes(it.id)
    );
    if (remaining.length === 0) {
      pool.innerHTML = `<span class="helper-tip">✅ 步驟已排完，請按「檢查順序」！</span>`;
    } else {
      remaining.forEach((it) => {
        const chip = document.createElement("div");
        chip.className = "drag-chip";
        chip.textContent = it.label;
        chip.addEventListener("click", () => {
          data.orderIds.push(it.id);
          renderStep();
        });
        pool.appendChild(chip);
      });
    }
    el.stageContainer.appendChild(pool);

    const footer = document.createElement("div");
    footer.className = "stage-footer";
    footer.innerHTML = `<span class="helper-tip">💡 依序點擊下方卡片即可填入 1～${step.items.length} 步驟；點上方卡片可移除重排。</span>`;

    const submitBtn = document.createElement("button");
    submitBtn.className = "btn-primary";
    submitBtn.textContent = "檢查順序";
    submitBtn.disabled = data.orderIds.length < step.items.length;
    submitBtn.addEventListener("click", () => {
      const isAllRight = data.orderIds.every((id, idx) => {
        const it = step.items.find((x) => x.id === id);
        return it.correctOrder === idx + 1;
      });
      if (isAllRight) {
        handleStepSuccess(
          "順序完全正確！「放吸水物 → 倒藥水 → 密封 → 丟一般垃圾並回收空瓶」，既環保又安全！"
        );
      } else {
        handleStepWrong(
          "步驟順序不對喔！請想一想：如果先倒藥水進空袋子再放吸水物會怎麼樣？記得「放 → 倒 → 封 → 丟」的順序！"
        );
      }
    });

    footer.appendChild(submitBtn);
    el.stageContainer.appendChild(footer);
  }

  // ---------- 過關 / 扣血處理 ----------
  function handleStepSuccess(messageHtml) {
    const { level, stepIndex, hp } = session;
    const isLastStep = stepIndex + 1 >= level.steps.length;

    if (!isLastStep) {
      openModal({
        icon: "✅",
        title: "任務完成！",
        body: messageHtml,
        actions: [
          {
            label: "繼續下一小關 ➡️",
            cls: "btn-primary",
            onClick: () => {
              closeModal();
              session.stepIndex += 1;
              session.stepData = null;
              renderStep();
            }
          }
        ]
      });
    } else {
      // 關卡全部完成
      const prevBest = state.cleared[level.id] || 0;
      const unitWasUnlocked = isUnitUnlocked(level.unitId);
      state.cleared[level.id] = Math.max(prevBest, hp);
      saveState();
      const unitNowUnlocked = isUnitUnlocked(level.unitId);

      let extraNote = "";
      if (!unitWasUnlocked && unitNowUnlocked) {
        const unit = UNITS.find((u) => u.id === level.unitId);
        extraNote = `<br><br>📘 <strong>解鎖新知識卡！</strong>你已通過「${unit.title}」全部關卡，可到上方查看重點整理！`;
      }

      const nextLevel = LEVELS.find((l) => l.id === level.id + 1);
      const actions = [];
      if (nextLevel) {
        actions.push({
          label: `挑戰第 ${nextLevel.id} 關 ➡️`,
          cls: "btn-primary",
          onClick: () => {
            closeModal();
            startLevel(nextLevel.id);
          }
        });
      } else {
        actions.push({
          label: "🏆 領取小藥師結業證書",
          cls: "btn-primary",
          onClick: () => {
            closeModal();
            openCertificate();
          }
        });
      }
      actions.push({
        label: "🗺️ 回到關卡地圖",
        cls: "btn-secondary",
        onClick: () => {
          closeModal();
          renderMap();
          showScreen("map");
        }
      });

      openModal({
        icon: "🎉",
        title: `恭喜通過 ${level.title}！`,
        body: `${messageHtml}<br><br>本關保留愛心：<strong>${"❤️".repeat(hp)}</strong>（${hp}/3 顆）${extraNote}`,
        actions
      });
    }
  }

  function handleStepWrong(messageHtml) {
    session.hp -= 1;
    renderHearts();
    el.stageContainer.classList.remove("shake");
    void el.stageContainer.offsetWidth;
    el.stageContainer.classList.add("shake");

    if (session.hp <= 0) {
      openModal({
        icon: "💔",
        title: "健康愛心歸零・挑戰失敗！",
        body: `${messageHtml}<br><br>別灰心，把剛才的用藥觀念記起來，重新挑戰這關吧！`,
        actions: [
          {
            label: "🔄 重新挑戰本關",
            cls: "btn-primary",
            onClick: () => {
              closeModal();
              startLevel(session.level.id);
            }
          },
          {
            label: "🗺️ 回到關卡地圖",
            cls: "btn-secondary",
            onClick: () => {
              closeModal();
              renderMap();
              showScreen("map");
            }
          }
        ]
      });
    } else {
      openModal({
        icon: "⚠️",
        title: `小心陷阱！扣除 1 顆愛心（剩 ${session.hp} 顆）`,
        body: messageHtml,
        actions: [
          {
            label: "我知道了，再試一次",
            cls: "btn-primary",
            onClick: () => {
              closeModal();
              renderStep();
            }
          }
        ]
      });
    }
  }

  function openModal({ icon, title, body, actions }) {
    el.modalIcon.textContent = icon;
    el.modalTitle.textContent = title;
    el.modalBody.innerHTML = body;
    el.modalActions.innerHTML = "";
    actions.forEach((act) => {
      const btn = document.createElement("button");
      btn.className = act.cls;
      btn.textContent = act.label;
      btn.addEventListener("click", act.onClick);
      el.modalActions.appendChild(btn);
    });
    el.feedbackModal.classList.remove("hidden");
  }

  function closeModal() {
    el.feedbackModal.classList.add("hidden");
  }

  function openKnowledgeModal() {
    el.knowledgeList.innerHTML = "";
    UNITS.forEach((u) => {
      const unlocked = isUnitUnlocked(u.id) || state.freePlay;
      const div = document.createElement("div");
      div.className = `knowledge-item ${unlocked ? "" : "locked"}`;
      if (unlocked) {
        div.innerHTML = `
          <h4>${u.icon} ${u.title}</h4>
          <ul>${u.knowledge.map((k) => `<li>${k}</li>`).join("")}</ul>
        `;
      } else {
        div.innerHTML = `
          <h4>🔒 ${u.title}</h4>
          <p style="margin:0;font-size:0.85rem;color:#64748b;">通過此單元的全部 2 道關卡即可解鎖重點知識卡！</p>
        `;
      }
      el.knowledgeList.appendChild(div);
    });
    el.knowledgeModal.classList.remove("hidden");
  }

  function openCertificate() {
    const name = (state.playerName || "").trim() || "健康小藥師";
    const clearedCount = Object.keys(state.cleared).length;
    const totalStars = Object.values(state.cleared).reduce((a, b) => a + b, 0);
    const today = new Date();
    const dateStr = `${today.getFullYear()} 年 ${today.getMonth() + 1} 月 ${today.getDate()} 日`;

    el.certName.textContent = name;
    el.certLevels.textContent = `${clearedCount} / ${LEVELS.length} 關`;
    el.certStars.textContent = `${totalStars} / ${LEVELS.length * 3} 顆`;
    el.certDate.textContent = dateStr;
    showScreen("cert");
  }

  function confirmResetProgress() {
    openModal({
      icon: "🔄",
      title: "確定要重新挑戰嗎？",
      body: "這將會清除目前所有的<strong>過關進度、愛心紀錄、已解鎖知識卡與守護員稱號</strong>，並從第 1 關重新開始。",
      actions: [
        {
          label: "確定清除並重新開始",
          cls: "btn-danger",
          onClick: () => {
            try {
              localStorage.removeItem(STORAGE_KEY);
            } catch (_) {}
            state.playerName = "";
            state.cleared = {};
            el.playerName.value = "";
            session = null;
            closeModal();
            renderMap();
            showScreen("map");
          }
        },
        {
          label: "取消",
          cls: "btn-secondary",
          onClick: closeModal
        }
      ]
    });
  }

  // 事件綁定
  el.playerName.addEventListener("input", (e) => {
    state.playerName = e.target.value;
    saveState();
  });

  el.btnHome.addEventListener("click", () => {
    renderMap();
    showScreen("map");
  });

  el.btnStartNext.addEventListener("click", () => {
    const clearedCount = Object.keys(state.cleared).length;
    if (clearedCount === LEVELS.length) {
      openCertificate();
    } else {
      startLevel(getNextPlayableLevelId());
    }
  });

  el.toggleFreePlay.addEventListener("change", (e) => {
    state.freePlay = e.target.checked;
    renderMap();
  });

  el.btnKnowledge.addEventListener("click", openKnowledgeModal);
  el.btnResetProgress.addEventListener("click", confirmResetProgress);
  el.btnCloseKnowledge.addEventListener("click", () =>
    el.knowledgeModal.classList.add("hidden")
  );
  el.knowledgeModal.addEventListener("click", (e) => {
    if (e.target === el.knowledgeModal) {
      el.knowledgeModal.classList.add("hidden");
    }
  });

  el.btnOpenCert.addEventListener("click", openCertificate);
  el.btnPrintCert.addEventListener("click", () => window.print());
  el.btnCertBack.addEventListener("click", () => {
    renderMap();
    showScreen("map");
  });
  el.btnCertReset.addEventListener("click", confirmResetProgress);

  // 初始化
  loadState();
  renderMap();
})();
