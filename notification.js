/**
 * Site notification — ElNotification-style toast on the top-right.
 * Styles are injected to match the portfolio theme (#091434 / #ff923e).
 */
class SiteNotification {
  constructor() {
    this.notifications = new Map();
    this.nextId = 0;
    this.welcomeShown = false;
    this.injectStyles();
    this.ensureContainer();
  }

  injectStyles() {
    if (document.getElementById("site-notification-styles")) return;

    const style = document.createElement("style");
    style.id = "site-notification-styles";
    style.textContent = `
      .site-notification-container {
        position: fixed;
        top: 24px;
        right: 24px;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 12px;
        pointer-events: none;
        max-width: calc(100vw - 48px);
      }

      .site-notification {
        display: flex;
        align-items: flex-start;
        gap: 14px;
        width: 360px;
        max-width: 100%;
        padding: 18px 20px;
        border-radius: 16px;
        background: #ffffff;
        box-shadow: 0 12px 40px rgba(9, 20, 52, 0.18);
        border: 2px solid transparent;
        pointer-events: auto;
        transform: translateX(calc(100% + 32px));
        opacity: 0;
        transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1),
                    opacity 0.35s ease;
        position: relative;
        overflow: hidden;
      }

      .site-notification::before {
        content: "";
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 4px;
        background: #ff923e;
        border-radius: 16px 0 0 16px;
      }

      .site-notification.is-visible {
        transform: translateX(0);
        opacity: 1;
      }

      .site-notification.is-leaving {
        transform: translateX(calc(100% + 32px));
        opacity: 0;
        transition: transform 0.35s ease-in, opacity 0.3s ease;
      }

      .site-notification--success::before { background: #A1CC4D; }
      .site-notification--warning::before { background: #ffcb00; }
      .site-notification--error::before { background: #d85454; }
      .site-notification--info::before { background: #34bfff; }

      .site-notification__icon {
        width: 40px;
        height: 40px;
        border-radius: 12px;
        background: #091434;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        margin-left: 4px;
      }

      .site-notification__icon svg {
        width: 20px;
        height: 20px;
        fill: none;
        stroke: #ff923e;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .site-notification--success .site-notification__icon svg { stroke: #A1CC4D; }
      .site-notification--warning .site-notification__icon svg { stroke: #ffcb00; }
      .site-notification--error .site-notification__icon svg { stroke: #d85454; }
      .site-notification--info .site-notification__icon svg { stroke: #34bfff; }

      .site-notification__content {
        flex: 1;
        min-width: 0;
        padding-top: 2px;
      }

      .site-notification__title {
        font-size: 0.95rem;
        font-weight: 700;
        color: #091434;
        margin: 0 0 6px 0;
        font-family: "Noto Sans SC", sans-serif;
        line-height: 1.4;
      }

      .site-notification__message {
        font-size: 0.85rem;
        color: #5a6170;
        margin: 0;
        line-height: 1.65;
        font-family: "Noto Sans SC", sans-serif;
      }

      .site-notification__links {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 12px;
      }

      .site-notification__link {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 6px 14px;
        border-radius: 10px;
        font-size: 0.8rem;
        font-weight: 600;
        color: #ff923e;
        background: #ff923e15;
        text-decoration: none;
        font-family: "Noto Sans SC", sans-serif;
        transition: background 0.25s ease, color 0.25s ease, transform 0.2s ease;
      }

      .site-notification__link:hover {
        background: #ff923e;
        color: #fff;
        transform: translateX(2px);
      }

      .site-notification__link svg {
        width: 12px;
        height: 12px;
        stroke: currentColor;
        fill: none;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
        flex-shrink: 0;
      }

      .site-notification__link--external svg {
        transform: translateY(-0.5px);
      }

      .site-notification__close {
        width: 28px;
        height: 28px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
        color: #7C8594;
        background: transparent;
        border: none;
        padding: 0;
        transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
      }

      .site-notification__close:hover {
        background: rgba(9, 20, 52, 0.08);
        color: #091434;
      }

      .site-notification__close svg {
        width: 14px;
        height: 14px;
        stroke: currentColor;
        fill: none;
        stroke-width: 2;
        stroke-linecap: round;
      }

      @media (max-width: 480px) {
        .site-notification-container {
          top: 16px;
          right: 16px;
          left: 16px;
        }

        .site-notification {
          width: 100%;
          padding: 14px 16px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  ensureContainer() {
    if (document.getElementById("site-notification-container")) {
      this.container = document.getElementById("site-notification-container");
      return;
    }

    this.container = document.createElement("div");
    this.container.id = "site-notification-container";
    this.container.className = "site-notification-container";
    document.body.appendChild(this.container);
  }

  getIcon(type) {
    const icons = {
      success:
        '<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>',
      warning:
        '<svg viewBox="0 0 24 24"><path d="M12 9v4M12 17h.01"></path><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path></svg>',
      error:
        '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
      info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',
    };
    return icons[type] || icons.info;
  }

  /**
   * @param {Object} options
   * @param {string} options.title
   * @param {string} [options.message]
   * @param {'success'|'warning'|'error'|'info'} [options.type='info']
   * @param {number} [options.duration=5000] — 0 = no auto close
   * @param {{ text: string, href: string, target?: string }} [options.link] — 单个跳转链接
   * @param {Array<{ text: string, href: string, target?: string }>} [options.links] — 多个跳转链接
   * @param {Function} [options.onClose]
   */
  show(options = {}) {
    const {
      title = "",
      message = "",
      type = "info",
      duration = 5000,
      link,
      links,
      onClose,
    } = options;

    const linkList = this.normalizeLinks(link, links);
    const linksHtml = this.renderLinks(linkList);

    const id = ++this.nextId;
    const el = document.createElement("div");
    el.className = `site-notification site-notification--${type}`;
    el.setAttribute("role", "alert");
    el.innerHTML = `
      <div class="site-notification__icon">${this.getIcon(type)}</div>
      <div class="site-notification__content">
        <p class="site-notification__title">${this.escapeHtml(title)}</p>
        ${message ? `<p class="site-notification__message">${this.escapeHtml(message)}</p>` : ""}
        ${linksHtml}
      </div>
      <button class="site-notification__close" aria-label="关闭">
        <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
    `;

    const closeBtn = el.querySelector(".site-notification__close");
    closeBtn.addEventListener("click", () => this.close(id));

    el.querySelectorAll(".site-notification__link").forEach((anchor) => {
      anchor.addEventListener("click", (event) => event.stopPropagation());
    });

    this.container.appendChild(el);
    this.notifications.set(id, { el, timer: null, onClose });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => el.classList.add("is-visible"));
    });

    if (duration > 0) {
      const timer = setTimeout(() => this.close(id), duration);
      this.notifications.get(id).timer = timer;
    }

    return id;
  }

  close(id) {
    const item = this.notifications.get(id);
    if (!item || item.closing) return;

    item.closing = true;
    if (item.timer) clearTimeout(item.timer);

    const { el, onClose } = item;
    el.classList.remove("is-visible");
    el.classList.add("is-leaving");

    el.addEventListener(
      "transitionend",
      () => {
        el.remove();
        this.notifications.delete(id);
        if (typeof onClose === "function") onClose();
      },
      { once: true }
    );

    setTimeout(() => {
      if (this.notifications.has(id)) {
        el.remove();
        this.notifications.delete(id);
        if (typeof onClose === "function") onClose();
      }
    }, 400);
  }

  closeAll() {
    [...this.notifications.keys()].forEach((id) => this.close(id));
  }

  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  normalizeLinks(link, links) {
    const list = [];
    if (link && link.href) list.push(link);
    if (Array.isArray(links)) {
      links.forEach((item) => {
        if (item && item.href) list.push(item);
      });
    }
    return list;
  }

  isExternalUrl(href) {
    return /^https?:\/\//i.test(href);
  }

  renderLinks(linkList) {
    if (!linkList.length) return "";

    const items = linkList
      .map((item) => {
        const href = this.escapeHtml(item.href);
        const text = this.escapeHtml(item.text || "查看详情");
        const external = this.isExternalUrl(item.href);
        const target =
          item.target || (external ? "_blank" : "_self");
        const rel = target === "_blank" ? ' rel="noopener noreferrer"' : "";
        const externalClass = external
          ? " site-notification__link--external"
          : "";
        const icon = external
          ? '<svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>'
          : '<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';

        return `<a class="site-notification__link${externalClass}" href="${href}" target="${target}"${rel}>${text}${icon}</a>`;
      })
      .join("");

    return `<div class="site-notification__links">${items}</div>`;
  }

  /** Show welcome toast after intro finishes (or fallback delay). */
  initWelcome() {
    const show = () => {
      if (this.welcomeShown) return;
      this.welcomeShown = true;

      this.show({
        title: "你好，欢迎来访 👋",
        message:
          "我是马思宁，专注 Vue3/TypeScript 与可视化体验。欢迎浏览作品集或通过联系方式与我沟通。",
        type: "info",
        duration: 5000,
        links: [
          { text: "浏览作品集", href: "#work-section" },
          {
            text: "技术博客",
            href: "https://blog.csdn.net/m0_46165586",
            target: "_blank",
          },
        ],
      });
      // this.show({
      //   title: "友情链接",
      //   message:
      //     "欢迎访问我的友情链接",
      //   type: "info",
      //   duration: 5000,
      //   links: [
      //     { text: "浏览作品集", href: "#work-section" },
      //     {
      //       text: "技术博客",
      //       href: "https://blog.csdn.net/m0_46165586",
      //       target: "_blank",
      //     },
      //   ],
      // });
    };

    const intro = document.getElementById("intro-container");

    if (!intro) {
      setTimeout(show, 800);
      return;
    }

    if (intro.classList.contains("hide")) {
      setTimeout(show, 600);
      return;
    }

    const observer = new MutationObserver(() => {
      if (intro.classList.contains("hide")) {
        observer.disconnect();
        setTimeout(show, 600);
      }
    });

    observer.observe(intro, {
      attributes: true,
      attributeFilter: ["class"],
    });

    setTimeout(() => {
      observer.disconnect();
      show();
    }, 10000);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.siteNotification = new SiteNotification();
  window.siteNotification.initWelcome();
});
