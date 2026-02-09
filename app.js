const data = {
  user: {
    name: "Nova Park",
    handle: "@novapark",
    status: "online",
    statusText: "Live: Creator Lab",
    avatar: {
      colors: ["#ff3b5c", "#4db1ff"],
    },
  },
  hero: {
    kicker: "Season 04 // Creator Client",
    title: "Eclipse Protocol",
    subtitle: "Secure the grid, deploy new creator tools, and launch with confidence.",
    meta: [
      { label: "Version", value: "4.2.1" },
      { label: "Build", value: "CC-1189" },
      { label: "Queue", value: "Stable" },
    ],
  },
  news: [
    {
      tag: "Patch Notes",
      title: "Skyline Update 4.2.1",
      summary: "Latency fixes, new creator presets, and a reworked streaming pipeline.",
      meta: "2 min read",
      time: "Today",
      gradient: ["rgba(77, 177, 255, 0.35)", "rgba(255, 59, 92, 0.25)"],
    },
    {
      tag: "Featured",
      title: "Creator Labs: Neon Pulse",
      summary: "New modular scenes designed for fast ideation and cinematic output.",
      meta: "Live event",
      time: "Feb 10",
      gradient: ["rgba(255, 59, 92, 0.35)", "rgba(77, 177, 255, 0.2)"],
    },
    {
      tag: "News",
      title: "Community Spotlight",
      summary: "Top creator-built worlds now available in the shared vault.",
      meta: "6 min read",
      time: "Feb 7",
      gradient: ["rgba(77, 177, 255, 0.3)", "rgba(80, 90, 160, 0.3)"],
    },
  ],
  patch: {
    version: "4.2.1",
    items: [
      "New asset streaming cache with 18% faster load time.",
      "Expanded vault filters for teams and shared collections.",
      "Audio capture stack rebuilt for low-latency monitoring.",
      "Improved sync resilience across Creator Coaster services.",
      "Updated launcher core with modernized patch delivery.",
    ],
  },
  featured: {
    title: "Creator Lab: Orbits",
    body: "Experiment with motion-driven scenes and real-time cinematic cues.",
    gradient: ["rgba(77, 177, 255, 0.2)", "rgba(255, 59, 92, 0.2)"],
  },
  recent: [
    {
      title: "Studio Board",
      subtitle: "Workspace",
      time: "2h ago",
      gradient: ["rgba(77, 177, 255, 0.25)", "rgba(30, 40, 70, 0.3)"],
    },
    {
      title: "Driftline Arena",
      subtitle: "Prototype",
      time: "Yesterday",
      gradient: ["rgba(255, 59, 92, 0.3)", "rgba(60, 30, 50, 0.35)"],
    },
    {
      title: "Waveform HUD",
      subtitle: "Toolkit",
      time: "2d ago",
      gradient: ["rgba(77, 177, 255, 0.35)", "rgba(40, 60, 100, 0.3)"],
    },
    {
      title: "Nebula Social",
      subtitle: "Community",
      time: "3d ago",
      gradient: ["rgba(255, 59, 92, 0.25)", "rgba(77, 177, 255, 0.25)"],
    },
    {
      title: "Pulse Compiler",
      subtitle: "Build",
      time: "5d ago",
      gradient: ["rgba(80, 90, 160, 0.35)", "rgba(77, 177, 255, 0.2)"],
    },
  ],
  friends: [
    {
      id: "f1",
      name: "Aster",
      activity: "In Game • Driftline",
      status: "in-game",
      joinable: true,
      gradient: ["#ff3b5c", "#7d3bff"],
    },
    {
      id: "f2",
      name: "Koi",
      activity: "Online • Lobby",
      status: "online",
      joinable: true,
      gradient: ["#4db1ff", "#2b5cff"],
    },
    {
      id: "f3",
      name: "Lyric",
      activity: "Away • In Studio",
      status: "away",
      joinable: false,
      gradient: ["#f6c34c", "#ff6b6b"],
    },
    {
      id: "f4",
      name: "Echo",
      activity: "Offline",
      status: "offline",
      joinable: false,
      gradient: ["#2f3948", "#48566b"],
    },
    {
      id: "f5",
      name: "Rune",
      activity: "Online • Creator Lab",
      status: "online",
      joinable: false,
      gradient: ["#4db1ff", "#27d0ff"],
    },
  ],
  messages: [
    {
      from: "Riven",
      preview: "Sync after the patch notes review?",
      time: "3m",
    },
    {
      from: "Studio Ops",
      preview: "Build queue cleared. You can launch the new branch.",
      time: "25m",
    },
    {
      from: "Maru",
      preview: "Shared a vault preset: Motion/Neon-Studio.",
      time: "1h",
    },
  ],
  chat: [
    { sender: "Aster", message: "Lobby is ready for capture.", time: "Now" },
    { sender: "You", message: "Launching in 60 seconds.", time: "Now" },
    { sender: "Koi", message: "Copy that. Setting up overlays.", time: "Now" },
  ],
};

const statusStyles = {
  online: { label: "Online", color: "#4dffa3" },
  "in-game": { label: "In Game", color: "#ff3b5c" },
  away: { label: "Away", color: "#f6c34c" },
  offline: { label: "Offline", color: "#5a6275" },
};

const state = {
  reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  activePopover: null,
  previousFocus: null,
  isInstalling: false,
};

const qs = (selector) => document.querySelector(selector);
const qsa = (selector) => Array.from(document.querySelectorAll(selector));

const appElements = {
  userAvatar: qs("#user-avatar"),
  userName: qs("#user-name"),
  userHandle: qs("#user-handle"),
  userStatusDot: qs("#user-status-dot"),
  userStatusText: qs("#user-status-text"),
  heroKicker: qs("#hero-kicker"),
  heroTitle: qs("#hero-title"),
  heroSubtitle: qs("#hero-subtitle"),
  heroMeta: qs("#hero-meta"),
  newsGrid: qs("#news-grid"),
  patchList: qs("#patch-list"),
  patchVersion: qs("#patch-version"),
  featuredTitle: qs("#featured-title"),
  featuredBody: qs("#featured-body"),
  featuredCard: qs("#featured-card"),
  recentTrack: qs("#recent-track"),
  friendsList: qs("#friends-list"),
  friendsCount: qs("#friends-count"),
  messagesList: qs("#messages-list"),
  chatMessages: qs("#chat-messages"),
  playButton: qs("#play-btn"),
  detailsButton: qs("#details-btn"),
  modal: qs("#install-modal"),
  modalTitle: qs("#install-title"),
  modalSubtitle: qs("#install-subtitle"),
  progressBar: qs("#progress-bar"),
  progressPercent: qs("#progress-percent"),
  progressStatus: qs("#progress-status"),
  toast: qs("#toast"),
  toastMessage: qs("#toast-message"),
  popover: qs("#friend-popover"),
  popoverName: qs("#popover-name"),
  popoverStatus: qs("#popover-status"),
  appRoot: qs("#app"),
};

const renderUser = () => {
  appElements.userName.textContent = data.user.name;
  appElements.userHandle.textContent = data.user.handle;
  appElements.userStatusText.textContent = data.user.statusText;
  const status = statusStyles[data.user.status] || statusStyles.offline;
  appElements.userStatusDot.style.background = status.color;
  appElements.userStatusDot.style.boxShadow = `0 0 12px ${status.color}88`;
  appElements.userAvatar.style.background = `linear-gradient(135deg, ${data.user.avatar.colors[0]}, ${data.user.avatar.colors[1]})`;
};

const renderHero = () => {
  appElements.heroKicker.textContent = data.hero.kicker;
  appElements.heroTitle.textContent = data.hero.title;
  appElements.heroSubtitle.textContent = data.hero.subtitle;
  appElements.heroMeta.innerHTML = "";
  data.hero.meta.forEach((item) => {
    const card = document.createElement("div");
    card.className = "hero-meta-card";
    card.innerHTML = `<span>${item.label}</span><strong>${item.value}</strong>`;
    appElements.heroMeta.appendChild(card);
  });
};

const renderNews = () => {
  appElements.newsGrid.innerHTML = "";
  data.news.forEach((item) => {
    const card = document.createElement("div");
    card.className = "news-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.dataset.activatable = "news";
    card.dataset.title = item.title;
    card.style.backgroundImage = `linear-gradient(135deg, ${item.gradient[0]}, ${item.gradient[1]})`;
    card.innerHTML = `
      <div class="news-tag">${item.tag}</div>
      <div class="news-title">${item.title}</div>
      <div class="news-body">${item.summary}</div>
      <div class="news-footer">
        <span>${item.meta}</span>
        <span>${item.time}</span>
      </div>
    `;
    appElements.newsGrid.appendChild(card);
  });
};

const renderPatch = () => {
  appElements.patchList.innerHTML = "";
  appElements.patchVersion.textContent = `v${data.patch.version}`;
  data.patch.items.forEach((item) => {
    const li = document.createElement("li");
    li.className = "patch-item";
    li.textContent = item;
    appElements.patchList.appendChild(li);
  });
};

const renderFeatured = () => {
  appElements.featuredTitle.textContent = data.featured.title;
  appElements.featuredBody.textContent = data.featured.body;
  appElements.featuredCard.style.backgroundImage = `linear-gradient(135deg, ${data.featured.gradient[0]}, ${data.featured.gradient[1]})`;
  appElements.featuredCard.dataset.activatable = "featured";
  appElements.featuredCard.dataset.title = data.featured.title;
};

const renderRecent = () => {
  appElements.recentTrack.innerHTML = "";
  data.recent.forEach((item) => {
    const card = document.createElement("div");
    card.className = "recent-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.dataset.activatable = "recent";
    card.dataset.title = item.title;
    card.style.backgroundImage = `linear-gradient(135deg, ${item.gradient[0]}, ${item.gradient[1]})`;
    card.innerHTML = `
      <div class="recent-title">${item.title}</div>
      <div class="news-body">${item.subtitle}</div>
      <div class="recent-meta">
        <span>Recent</span>
        <span>${item.time}</span>
      </div>
    `;
    appElements.recentTrack.appendChild(card);
  });
};

const renderFriends = () => {
  appElements.friendsList.innerHTML = "";
  const onlineCount = data.friends.filter((friend) => friend.status !== "offline").length;
  appElements.friendsCount.textContent = `${onlineCount} online`;
  data.friends.forEach((friend) => {
    const status = statusStyles[friend.status] || statusStyles.offline;
    const card = document.createElement("div");
    card.className = "friend-item";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.dataset.friendId = friend.id;
    card.dataset.activatable = "friend";
    card.setAttribute("aria-label", `${friend.name}, ${status.label}`);
    card.innerHTML = `
      <div class="friend-avatar" aria-hidden="true"></div>
      <div class="friend-meta">
        <div class="friend-name">${friend.name}</div>
        <div class="friend-activity">${friend.activity}</div>
      </div>
      <div class="friend-actions"></div>
    `;
    const avatar = card.querySelector(".friend-avatar");
    avatar.style.background = `linear-gradient(135deg, ${friend.gradient[0]}, ${friend.gradient[1]})`;
    const dot = document.createElement("span");
    dot.className = "friend-status-dot";
    dot.style.background = status.color;
    avatar.appendChild(dot);

    const actions = card.querySelector(".friend-actions");
    if (friend.joinable) {
      const joinButton = document.createElement("button");
      joinButton.className = "join-btn";
      joinButton.textContent = "Join";
      joinButton.type = "button";
      joinButton.addEventListener("click", (event) => {
        event.stopPropagation();
        showToast(`Joining ${friend.name}...`);
      });
      actions.appendChild(joinButton);
    } else {
      const pill = document.createElement("span");
      pill.className = "status-pill";
      pill.textContent = status.label;
      actions.appendChild(pill);
    }
    appElements.friendsList.appendChild(card);
  });
};

const renderMessages = () => {
  appElements.messagesList.innerHTML = "";
  data.messages.forEach((message) => {
    const card = document.createElement("div");
    card.className = "message-card";
    card.innerHTML = `
      <div class="message-title">${message.from}</div>
      <div class="message-preview">${message.preview}</div>
      <div class="message-time">${message.time}</div>
    `;
    appElements.messagesList.appendChild(card);
  });
};

const renderChat = () => {
  appElements.chatMessages.innerHTML = "";
  data.chat.forEach((message) => {
    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    bubble.textContent = `${message.sender}: ${message.message}`;
    appElements.chatMessages.appendChild(bubble);
  });
};

const showToast = (message) => {
  appElements.toastMessage.textContent = message;
  appElements.toast.classList.add("is-visible");
  appElements.toast.setAttribute("aria-hidden", "false");
  window.setTimeout(() => {
    appElements.toast.classList.remove("is-visible");
    appElements.toast.setAttribute("aria-hidden", "true");
  }, 2200);
};

const openModal = () => {
  appElements.modal.classList.add("is-visible");
  appElements.modal.setAttribute("aria-hidden", "false");
  state.previousFocus = document.activeElement;
  appElements.modal.focus?.();
};

const closeModal = () => {
  appElements.modal.classList.remove("is-visible");
  appElements.modal.setAttribute("aria-hidden", "true");
  if (state.previousFocus) {
    state.previousFocus.focus();
  }
};

const runInstallSequence = () => {
  if (state.isInstalling) return;
  state.isInstalling = true;
  openModal();
  const duration = state.reduceMotion ? 400 : 2600;
  const start = performance.now();
  appElements.playButton.textContent = "LAUNCHING...";
  appElements.playButton.disabled = true;
  appElements.modalTitle.textContent = "Installing Updates";
  appElements.modalSubtitle.textContent = "Preparing assets...";
  appElements.progressBar.style.width = "0%";
  appElements.progressBar.setAttribute("aria-valuenow", "0");
  appElements.progressPercent.textContent = "0%";
  const statusSteps = [
    { at: 0, text: "Checking packages" },
    { at: 25, text: "Installing modules" },
    { at: 55, text: "Optimizing cache" },
    { at: 80, text: "Finalizing launch" },
  ];
  appElements.progressStatus.textContent = statusSteps[0].text;

  const animate = (time) => {
    const progress = Math.min((time - start) / duration, 1);
    const percent = Math.round(progress * 100);
    appElements.progressBar.style.width = `${percent}%`;
    appElements.progressBar.setAttribute("aria-valuenow", `${percent}`);
    appElements.progressPercent.textContent = `${percent}%`;
    const step = statusSteps.slice().reverse().find((item) => percent >= item.at);
    if (step) {
      appElements.progressStatus.textContent = step.text;
    }
    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      appElements.modalTitle.textContent = "Launch Ready";
      appElements.progressStatus.textContent = "Launch successful";
      window.setTimeout(() => {
        closeModal();
        showToast("Launch Successful");
        appElements.playButton.textContent = "PLAY / LAUNCH";
        appElements.playButton.disabled = false;
        state.isInstalling = false;
      }, state.reduceMotion ? 200 : 700);
    }
  };

  requestAnimationFrame(animate);
};

const setupTabs = () => {
  const friendsTab = qs("#tab-friends");
  const messagesTab = qs("#tab-messages");
  const friendsPanel = qs("#friends-panel");
  const messagesPanel = qs("#messages-panel");

  const activateTab = (tab) => {
    const isFriends = tab === friendsTab;
    friendsTab.classList.toggle("active", isFriends);
    messagesTab.classList.toggle("active", !isFriends);
    friendsTab.setAttribute("aria-selected", String(isFriends));
    messagesTab.setAttribute("aria-selected", String(!isFriends));
    friendsPanel.hidden = !isFriends;
    messagesPanel.hidden = isFriends;
  };

  friendsTab.addEventListener("click", () => activateTab(friendsTab));
  messagesTab.addEventListener("click", () => activateTab(messagesTab));
};

const setupCarousel = () => {
  const carousel = qs("#recent-carousel");
  qsa("[data-carousel]").forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.dataset.carousel === "next" ? 1 : -1;
      carousel.scrollBy({
        left: direction * carousel.clientWidth * 0.7,
        behavior: state.reduceMotion ? "auto" : "smooth",
      });
    });
  });
};

const openPopover = (friendId, anchor) => {
  const friend = data.friends.find((item) => item.id === friendId);
  if (!friend) return;
  const status = statusStyles[friend.status] || statusStyles.offline;
  appElements.popoverName.textContent = friend.name;
  appElements.popoverStatus.textContent = `${status.label} • ${friend.activity}`;
  appElements.popover.classList.add("is-visible");
  appElements.popover.setAttribute("aria-hidden", "false");

  const panel = qs(".social-panel");
  const panelRect = panel.getBoundingClientRect();
  const anchorRect = anchor.getBoundingClientRect();
  const popoverRect = appElements.popover.getBoundingClientRect();
  const top = anchorRect.top - panelRect.top + anchorRect.height + 8;
  const left = Math.min(
    Math.max(16, anchorRect.left - panelRect.left),
    panelRect.width - popoverRect.width - 16
  );
  appElements.popover.style.top = `${top}px`;
  appElements.popover.style.left = `${left}px`;
  state.activePopover = friendId;
};

const closePopover = () => {
  appElements.popover.classList.remove("is-visible");
  appElements.popover.setAttribute("aria-hidden", "true");
  state.activePopover = null;
};

const setupPopover = () => {
  appElements.friendsList.addEventListener("click", (event) => {
    const friendCard = event.target.closest(".friend-item");
    if (!friendCard) return;
    openPopover(friendCard.dataset.friendId, friendCard);
  });

  appElements.friendsList.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const friendCard = event.target.closest(".friend-item");
    if (!friendCard) return;
    event.preventDefault();
    openPopover(friendCard.dataset.friendId, friendCard);
  });

  document.addEventListener("click", (event) => {
    if (!state.activePopover) return;
    if (event.target.closest(".friend-popover")) return;
    if (event.target.closest(".friend-item")) return;
    closePopover();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.activePopover) {
      closePopover();
    }
  });
};

const setupActivationHandlers = () => {
  document.addEventListener("click", (event) => {
    const activatable = event.target.closest("[data-activatable]");
    if (!activatable) return;
    if (event.target.closest("button")) return;
    const title = activatable.dataset.title || "Item";
    showToast(`${title} opened.`);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const activatable = event.target.closest("[data-activatable]");
    if (!activatable) return;
    event.preventDefault();
    activatable.click();
  });
};

const setupInteractions = () => {
  appElements.playButton.addEventListener("click", runInstallSequence);
  appElements.detailsButton.addEventListener("click", () => showToast("Opening update details..."));
  appElements.popover.addEventListener("click", (event) => {
    const action = event.target.closest(".popover-btn")?.dataset.action;
    if (!action) return;
    showToast(`${action} requested.`);
    closePopover();
  });
};

const initializeLoadingScreen = () => {
  document.body.classList.add("is-loading");
  if (state.reduceMotion) {
    document.body.classList.add("reduce-motion");
  }
  const delay = state.reduceMotion ? 300 : 1600;
  window.setTimeout(() => {
    document.body.classList.add("is-ready");
    appElements.appRoot.setAttribute("aria-hidden", "false");
  }, delay);
};

const init = () => {
  renderUser();
  renderHero();
  renderNews();
  renderPatch();
  renderFeatured();
  renderRecent();
  renderFriends();
  renderMessages();
  renderChat();
  setupTabs();
  setupCarousel();
  setupPopover();
  setupActivationHandlers();
  setupInteractions();
  initializeLoadingScreen();
};

document.addEventListener("DOMContentLoaded", init);
