(function () {
  var PLUGIN_ID = "acode.theme.cobre_industrial";
  var STYLE_ID = "acode-theme-style-cobre-industrial";
  var EDITOR_THEME_ID = "acode_theme_cobre_industrial";
  var TERMINAL_THEME_ID = "acode_term_cobre_industrial";
  var THEME_NAME = "Cobre Industrial";
  var THEME_TYPE = "dark";
  var THEME_VERSION = "free";
  var THEME_CSS = ":root{--primary-color: #241a16;--darkened-primary-color: #241a16;--secondary-color: #241a16;--primary-text-color: #fcd34d;--secondary-text-color: #9ca3af;--active-color: #d97706;--active-icon-color: #d97706;--link-text-color: #60a5fa;--error-text-color: #ef4444;--popup-background-color: #241a16;--popup-text-color: #d4b8a8;--popup-active-color: #382820;--popup-border-color: #4a3528;--button-background-color: #d97706;--button-text-color: #1c1411;--button-active-color: #b45309;--scrollbar-color: #4a3528;--border-color: #4a3528;--box-shadow-color: rgba(0, 0, 0, 0.35);}#root > header, #root > .header, .app-header{background: #241a16 !important;color: #fcd34d !important;min-height: 46px !important;border-bottom: 1px solid #382820 !important;box-shadow: none !important;}#root > header .title, #root > .header .title{color: #fcd34d !important;}#root > header .sub-title, #root > .header .sub-title{color: #9ca3af !important;}#root > header .icon, #root > .header .icon{color: #d97706 !important;}#root > header .icon[attr-action=\"toggle-sidebar\"], :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu), #sidebar-toggler{background-color: transparent !important;color: #a69590 !important;box-sizing: border-box !important;width: 36px !important;height: 36px !important;min-width: 36px !important;min-height: 36px !important;padding: 6px !important;margin-inline: 8px !important;border-radius: 10px !important;border: none !important;opacity: 1 !important;box-shadow: none !important;display: inline-flex !important;align-items: center !important;justify-content: center !important;transition: background-color 200ms ease, color 200ms ease, border-color 200ms ease, transform 200ms ease, opacity 200ms ease !important;--ac-tg-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%23000' stroke-width='1.65' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='2.5' y='2.5' width='4.5' height='4.5' rx='1'/%3E%3Crect x='9' y='2.5' width='4.5' height='4.5' rx='1'/%3E%3Crect x='2.5' y='9' width='4.5' height='4.5' rx='1'/%3E%3Crect x='9' y='9' width='4.5' height='4.5' rx='1'/%3E%3C/svg%3E\");font-size: 0 !important;line-height: 0 !important;background-image: none !important;}#root > header .icon[attr-action=\"toggle-sidebar\"]::before, :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu)::before, #sidebar-toggler::before{color: #a69590 !important;font-size: 20px !important;transition: transform 200ms ease, color 200ms ease, background-color 200ms ease !important;content: \"\" !important;position: static !important;display: inline-block !important;flex-shrink: 0 !important;width: 20px !important;height: 20px !important;margin: 0 !important;padding: 0 !important;font-size: 0 !important;line-height: 0 !important;background-image: none !important;background-color: #a69590 !important;-webkit-mask-image: var(--ac-tg-icon) !important;mask-image: var(--ac-tg-icon) !important;-webkit-mask-position: center !important;mask-position: center !important;-webkit-mask-repeat: no-repeat !important;mask-repeat: no-repeat !important;-webkit-mask-size: contain !important;mask-size: contain !important;pointer-events: none !important;}#root > header .icon[attr-action=\"toggle-sidebar\"]:is(:active,.active,[aria-expanded=\"true\"]), :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu):is(:active,.active,[aria-expanded=\"true\"]), #sidebar-toggler:is(:active,.active,[aria-expanded=\"true\"]), body:has(#sidebar.show) #root > header .icon[attr-action=\"toggle-sidebar\"], body:has(#sidebar.show) :is(:is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu),#sidebar-toggler){background-color: #b45309 !important;color: #ffffff !important;opacity: 1 !important;transform: scale(0.92) !important;--ac-tg-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%23000' stroke-width='1.65' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='2.5' y='2.5' width='4.5' height='4.5' rx='1'/%3E%3Crect x='9' y='2.5' width='4.5' height='4.5' rx='1'/%3E%3Crect x='2.5' y='9' width='4.5' height='4.5' rx='1'/%3E%3Crect x='9' y='9' width='4.5' height='4.5' rx='1'/%3E%3C/svg%3E\");}#root > header .icon[attr-action=\"toggle-sidebar\"]:is(:active,.active,[aria-expanded=\"true\"])::before, :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu):is(:active,.active,[aria-expanded=\"true\"])::before, #sidebar-toggler:is(:active,.active,[aria-expanded=\"true\"])::before, body:has(#sidebar.show) #root > header .icon[attr-action=\"toggle-sidebar\"]::before, body:has(#sidebar.show) :is(:is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu),#sidebar-toggler)::before{color: #ffffff !important;background-color: #ffffff !important;}#root > header .icon[attr-action=\"toggle-sidebar\"] > :is(svg,i,img,.icon), :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu) > :is(svg,i,img,.icon), #sidebar-toggler > :is(svg,i,img,.icon){display: none !important;}.open-file-list, #open-file-list{background: #241a16 !important;border-bottom: 1px solid #382820 !important;min-height: 48px !important;box-shadow: none !important;}.open-file-list .tile, #open-file-list .tile{height: 40px !important;min-height: 40px !important;font-size: 12px !important;padding-left: 13px !important;padding-right: 13px !important;margin-top: 4px !important;margin-bottom: 4px !important;border-radius: 8px !important;background: #1c1411 !important;color: #9ca3af !important;}.open-file-list .tile.active, #open-file-list .tile.active{background: #2d201a !important;color: #fcd34d !important;border: 1px solid #d97706 !important;}@keyframes acode-sidebar-enter-cobre-industrial{0%{transform: translate3d(290px, 0, 0) scale(0.96);opacity: 0;filter: none;}100%{transform: translate3d(0, 0, 0) scale(1);opacity: 1;filter: none;}}@keyframes acode-mask-enter-cobre-industrial{0%{opacity: 0;}100%{opacity: 1;}}div#sidebar, div.sidebar{background: rgba(36, 26, 22, 0.9) !important;color: #e5e7eb !important;width: 258px !important;max-width: calc(100vw - 28px) !important;left: auto !important;right: 12px !important;top: 8% !important;bottom: auto !important;height: 84% !important;max-height: none !important;margin: 0 !important;flex-direction: row-reverse !important;border-radius: 12px !important;border: 1px solid #4a3528 !important;border-top: 3px solid #d97706 !important;box-shadow: 0px 4px 12px 0px rgba(0, 0, 0, 0.35) !important;overflow: hidden !important;transform-origin: right center !important;will-change: transform, opacity, filter;}div#sidebar.phone.show, div.sidebar.phone.show, div#sidebar.show, div.sidebar.show{transform: translate3d(0, 0, 0) scale(1);opacity: 1;filter: none;pointer-events: auto;transition: transform 280ms cubic-bezier(0.4, 0, 0.2, 1), opacity 238ms ease, filter 280ms ease, box-shadow 280ms ease;animation: acode-sidebar-enter-cobre-industrial 300ms cubic-bezier(0.22, 1, 0.36, 1) 1;}div#sidebar.tab:not(.hide):not([aria-hidden=\"true\"]), div.sidebar.tab:not(.hide):not([aria-hidden=\"true\"]){transform: translate3d(0, 0, 0) scale(1);opacity: 1;filter: none;pointer-events: auto;transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 255ms ease, filter 300ms ease, box-shadow 300ms ease;animation: none;}div#sidebar.phone:not(.show), div.sidebar.phone:not(.show), div#sidebar.hide, div.sidebar.hide, div#sidebar[aria-hidden=\"true\"], div.sidebar[aria-hidden=\"true\"]{left: auto !important;right: 12px !important;transform: translate3d(290px, 0, 0) scale(0.96);opacity: 0;filter: none;box-shadow: none !important;pointer-events: none;transition: transform 280ms cubic-bezier(0.4, 0, 0.2, 1), opacity 238ms ease, filter 280ms ease, box-shadow 280ms ease;animation: none;}div#sidebar .container, div#sidebar .container > .list > ul, div#sidebar .apps .app-icons-container{scroll-behavior: smooth;overscroll-behavior: contain;}div#sidebar + .mask, div.sidebar + .mask, #acode-sidebar-mask{background: rgba(0, 0, 0, 0.5) !important;backdrop-filter: none !important;-webkit-backdrop-filter: none !important;transition: opacity 280ms ease, backdrop-filter 280ms ease;}div#sidebar.show + .mask, div.sidebar.show + .mask{opacity: 1;pointer-events: auto;animation: acode-mask-enter-cobre-industrial 300ms ease 1;}div#sidebar.phone:not(.show) + .mask, div.sidebar.phone:not(.show) + .mask, div#sidebar.hide + .mask, div.sidebar.hide + .mask, div#sidebar[aria-hidden=\"true\"] + .mask, div.sidebar[aria-hidden=\"true\"] + .mask{opacity: 0;pointer-events: none;}#plugin h1#sidebar, #plugin h2#sidebar, #plugin h3#sidebar, #plugin h4#sidebar, #plugin h5#sidebar, #plugin h6#sidebar, .md h1#sidebar, .md h2#sidebar, .md h3#sidebar, .md h4#sidebar, .md h5#sidebar, .md h6#sidebar{position: static !important;display: block !important;width: auto !important;max-width: none !important;height: auto !important;max-height: none !important;left: auto !important;right: auto !important;top: auto !important;bottom: auto !important;z-index: auto !important;transform: none !important;opacity: 1 !important;filter: none !important;background: transparent !important;color: inherit !important;border: none !important;border-radius: 0 !important;box-shadow: none !important;backdrop-filter: none !important;-webkit-backdrop-filter: none !important;pointer-events: auto !important;animation: none !important;transition: none !important;}body.no-animation div#sidebar, body.no-animation div.sidebar, body.no-animation div#sidebar + .mask, body.no-animation div.sidebar + .mask{animation: none !important;transition: none !important;}@media (prefers-reduced-motion: reduce){div#sidebar, div.sidebar, div#sidebar + .mask, div.sidebar + .mask{animation: none !important;transition: none !important;}}div#sidebar .header, div.sidebar .header{background: rgba(45, 32, 26, 0.41) !important;color: #e5e7eb !important;border-bottom: 1px solid #4a3528 !important;}div#sidebar .tile:hover, div.sidebar .tile:hover{background: #382820 !important;}div#sidebar .tile.active, div.sidebar .tile.active{background: #382820 !important;color: #fcd34d !important;}div#sidebar .icon, div.sidebar .icon{color: #d97706 !important;}div#sidebar .folder .icon, div.sidebar .folder .icon{color: #f59e0b !important;}:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav{background: rgba(28, 20, 17, 0.41) !important;border-left: 1px solid #4a3528 !important;border-right: none !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(button,a,.app,.icon,.icon::before,i,i::before,svg){color: #9ca3af !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(svg:not([fill=\"none\"]),svg:not([fill=\"none\"]) [fill]:not([fill=\"none\"])){fill: currentColor !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(svg[stroke]:not([stroke=\"none\"]),svg [stroke]:not([stroke=\"none\"])){stroke: currentColor !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),a:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),.app:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])){background: #2d201a !important;color: #d97706 !important;border-radius: 8px !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]) :is(.icon,i,span,svg){background: transparent !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])::before,:is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])) :is(.icon,.icon::before,i,i::before,span,svg)){color: #d97706 !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(:is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])) svg:not([fill=\"none\"]),:is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])) svg:not([fill=\"none\"]) [fill]:not([fill=\"none\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]) svg:not([fill=\"none\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])[fill]:not([fill=\"none\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]) [fill]:not([fill=\"none\"])){fill: currentColor !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(:is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])) svg[stroke]:not([stroke=\"none\"]),:is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])) svg [stroke]:not([stroke=\"none\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])[stroke]:not([stroke=\"none\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]) [stroke]:not([stroke=\"none\"])){stroke: currentColor !important;}.prompt, .context-menu, .palette, .box, dialog, #context-menu, .menu{background: rgba(36, 26, 22, 0.95) !important;color: #d4b8a8 !important;border: 1px solid #4a3528 !important;border-radius: 4px !important;box-shadow: 0px 4px 12px 0px rgba(0, 0, 0, 0.35) !important;}.prompt + .mask, .prompt-overlay, dialog::backdrop{background: rgba(0, 0, 0, 0.5) !important;backdrop-filter: none !important;-webkit-backdrop-filter: none !important;}.prompt button.ok, button.primary, .btn-primary{background: #d97706 !important;color: #1c1411 !important;}div#editor, div#editor .cm-editor, .cm-editor{background-color: #1c1411 !important;color: #d4b8a8 !important;}.cm-editor .cm-scroller{background-color: #1c1411 !important;}.cm-editor .cm-content{caret-color: #d97706 !important;color: #d4b8a8 !important;}.cm-editor .cm-line{text-shadow: none !important;}.cm-editor .cm-gutters{background: #1c1411 !important;color: #785c4d !important;border-right: none !important;text-shadow: none !important;}.cm-editor .cm-activeLine, .cm-editor .cm-activeLineGutter{background: #241a16 !important;}.cm-editor .cm-selectionBackground, .cm-editor .cm-content ::selection{background: #4a3528 !important;}.cm-editor .cm-cursor, .cm-editor .cm-dropCursor{border-left-color: #d97706 !important;}#quick-tools, .quick-tools{background: #241a16 !important;border-top: 1px solid #382820 !important;min-height: 36px !important;color: #d4b8a8 !important;}#quick-tools button, .quick-tools button{background: #2d201a !important;color: #d4b8a8 !important;border-radius: 6px !important;}#quick-tools button[data-action=\"key\"][data-value=\"9\"], .quick-tools .tab-key{color: #fcd34d !important;}.terminal-container, .xterm, .xterm .xterm-viewport, .xterm .xterm-screen{background-color: #1c1411 !important;color: #d4b8a8 !important;}.terminal-container .terminal-header, .terminal-container .terminal-tabs{background-color: #241a16 !important;color: #fcd34d !important;border-color: #4a3528 !important;}.terminal-container .terminal-tab.active{background-color: #1c1411 !important;color: #d97706 !important;border-bottom-color: #d97706 !important;}.xterm .xterm-selection div{background-color: #4a3528 !important;}.xterm .xterm-viewport::-webkit-scrollbar-thumb{background-color: #4a3528 !important;}::-webkit-scrollbar-thumb{background: #4a3528 !important;}";
  var THEME_TERMINAL = {"background":"#1c1411","foreground":"#d4b8a8","cursor":"#d97706","cursorAccent":"#1c1411","selectionBackground":"#4a3528","black":"#362b26","red":"#ef4444","green":"#34d399","yellow":"#f472b6","blue":"#f59e0b","magenta":"#60a5fa","cyan":"#d97706","white":"#b79e90","brightBlack":"#785c4d","brightRed":"#f36d6d","brightGreen":"#61ddaf","brightYellow":"#f691c6","brightBlue":"#f7b341","brightMagenta":"#83b9fb","brightCyan":"#e1953d","brightWhite":"#e0ccc0"};
  var ICON_PACK = {"f":[["acode-codicon","assets/fonts/codicon.ttf","truetype"]],"b":"div#sidebar .folder .icon, div.sidebar .folder .icon, div#sidebar .tile > .icon.folder, div#sidebar .tile[data-type=\"dir\"] > .icon, div#sidebar .file .icon, div.sidebar .file .icon, div#sidebar .tile > .file, div#sidebar .tile > [class*=\"file_type_\"], div#sidebar [class*=\"file_type_\"], .open-file-list .tile .file, #open-file-list .tile .file, .open-file-list .tile [class*=\"file_type_\"], #open-file-list .tile [class*=\"file_type_\"], .open-file-list .tile .file-type, #open-file-list .tile .file-type{background-image: none !important;background-color: transparent !important;font-size: 0 !important;line-height: 0 !important;min-width: 18px !important;min-height: 18px !important;display: inline-flex !important;align-items: center !important;justify-content: center !important;}div#sidebar .folder .icon::after, div.sidebar .folder .icon::after, div#sidebar .tile > .icon.folder::after, div#sidebar .tile[data-type=\"dir\"] > .icon::after, div#sidebar .file .icon::after, div.sidebar .file .icon::after, div#sidebar .tile > .file::after, div#sidebar .tile > [class*=\"file_type_\"]::after, div#sidebar [class*=\"file_type_\"]::after, .open-file-list .tile .file::after, #open-file-list .tile .file::after, .open-file-list .tile [class*=\"file_type_\"]::after, #open-file-list .tile [class*=\"file_type_\"]::after, .open-file-list .tile .file-type::after, #open-file-list .tile .file-type::after{content: none !important;display: none !important;opacity: 0 !important;}div#sidebar .folder .icon::before, div.sidebar .folder .icon::before, div#sidebar .tile > .icon.folder::before, div#sidebar .tile[data-type=\"dir\"] > .icon::before, div#sidebar .file .icon::before, div.sidebar .file .icon::before, div#sidebar .tile > .file::before, div#sidebar .tile > [class*=\"file_type_\"]::before, div#sidebar [class*=\"file_type_\"]::before, .open-file-list .tile .file::before, #open-file-list .tile .file::before, .open-file-list .tile [class*=\"file_type_\"]::before, #open-file-list .tile [class*=\"file_type_\"]::before, .open-file-list .tile .file-type::before, #open-file-list .tile .file-type::before{display: inline-flex !important;align-items: center !important;justify-content: center !important;font-style: normal !important;font-weight: 400 !important;font-variant: normal !important;text-transform: none !important;font-size: 16px !important;line-height: 1 !important;opacity: 1 !important;visibility: visible !important;background-image: none !important;-webkit-font-smoothing: antialiased !important;-moz-osx-font-smoothing: grayscale !important;}div#sidebar .folder .icon::before, div.sidebar .folder .icon::before, div#sidebar .tile > .icon.folder::before, div#sidebar .tile[data-type=\"dir\"] > .icon::before, div#sidebar .list.collapsible.hidden > .tile > .icon.folder::before{content: \"\\ea83\" !important;font-family: \"acode-codicon\" !important;color: #f59e0b !important;}div#sidebar .folder.open .icon::before, div.sidebar .folder.open .icon::before, div#sidebar .list.collapsible:not(.hidden) > .tile > .icon.folder::before, div#sidebar .tile[data-type=\"dir\"].open > .icon::before, div#sidebar .tile[aria-expanded=\"true\"] > .icon.folder::before{content: \"\\eaf7\" !important;font-family: \"acode-codicon\" !important;color: #f59e0b !important;}div#sidebar .file .icon::before, div.sidebar .file .icon::before, div#sidebar .file::before, div#sidebar [class*=\"file_type_\"]::before, .open-file-list .tile .file::before, #open-file-list .tile .file::before, .open-file-list .tile [class*=\"file_type_\"]::before, #open-file-list .tile [class*=\"file_type_\"]::before, .open-file-list .tile .file-type::before, #open-file-list .tile .file-type::before{content: \"\\ea7b\" !important;font-family: \"acode-codicon\" !important;color: #d97706 !important;}","r":[["\\eac4","",["html","htm","xhtml"],["html","htm","xhtml","xht"],[],[]],["\\eb5c","",["css"],["css"],[],[]],["\\eb5c","",["scss","sass"],["scss","sass"],[],[]],["\\eb5c","",["less"],["less"],[],[]],["\\eae9","",["js","javascript","cjs","mjs"],["js","mjs","cjs"],[],[]],["\\eae9","",["jsx","reactjs"],["jsx"],[],[]],["\\eae9","",["ts","typescript","tsconfig"],["ts","mts","cts"],[],[]],["\\eae9","",["tsx","reactts"],["tsx"],[],[]],["\\eb61","",["typescriptdef"],[],[],[]],["\\eae9","",["vue","vuejs"],["vue"],[],[]],["\\eae9","",["svelte"],["svelte"],[],[]],["\\eae9","",["astro"],["astro"],[],[]],["\\eae9","",["angular"],[],[],[]],["\\eb5c","",["tailwind"],[],[],[]],["\\eb5c","",["postcssconfig","postcss"],[],[],[]],["\\eb29","",["webpack"],[],[],[]],["\\eb29","",["rollup"],[],[],[]],["\\eae9","",["babel"],[],[],[]],["\\eb51","",["eslint"],[],[],[]],["\\eb51","",["prettier"],[],[],[]],["\\eb29","",["vite"],[],[],[]],["\\eb01","",["nextjs"],[],[],[]],["\\eb01","",["nuxtjs"],[],[],[]],["\\ea79","",["testjs"],[],[],[]],["\\ea79","",["testts"],[],[],[]],["\\eb0f","",["jsmap"],[],[],[]],["\\eb0f","",["cssmap"],[],[],[]],["\\eac4","",["handlebars","hbs"],["hbs","handlebars"],[],[]],["\\eae9","",["php"],["php","phtml"],[],[]],["\\eae9","",["py","python"],["py","pyw","pyi"],[],[]],["\\eb5b","",["java"],["java"],[],[]],["\\eb5b","",["kotlin","kt"],["kt","kts"],[],[]],["\\eb6d","",["gradle"],["gradle"],[],[]],["\\eae6","",["android"],["apk","aab","slim"],[],[]],["\\eae9","",["swift"],["swift"],[],[]],["\\eae9","",["dart","dartlang"],["dart"],[],[]],["\\eae9","",["c"],["c","h"],[],[]],["\\eae9","",["cpp","cppheader","c++"],["cpp","cc","cxx","hh","hpp","hxx"],[],[]],["\\eb5b","",["csharp","cs"],["cs","csx"],[],[]],["\\eae9","",["go","golang"],["go"],[],[]],["\\eae9","",["rs","rust"],["rs"],[],[]],["\\eae9","",["rb","ruby"],["rb","rake","gemspec"],[],[]],["\\eae9","",["lua","luau"],["lua","luau"],[],[]],["\\eae9","",["perl","pl"],["pl","pm"],[],[]],["\\eae9","",["r"],["r","rmd"],[],[]],["\\eae9","",["elixir"],["ex","exs"],[],[]],["\\eb0f","",["clojure","clojurescript","edn"],["clj","cljs","cljc","edn"],[],[]],["\\eae9","",["groovy"],["groovy","gvy"],[],[]],["\\eae8","",["wasm","wat"],["wasm","wat"],[],[]],["\\eae8","",["asm","gas"],["asm","s","gas"],[],[]],["\\eb0f","",["json","jsonc","jsconfig","jsbeautify"],["json","jsonc","hintrc"],[],[]],["\\eb29","",["npm"],[],[],[]],["\\eb29","",["yarn"],[],[],[]],["\\eac4","",["xml"],["xml","xsl","plist"],[],[]],["\\eaf8","",["yml","yaml"],["yml","yaml"],[],[]],["\\eaf8","",["toml"],["toml"],[],[]],["\\eaf8","",["ini","properties","env"],["ini","cfg","conf","properties","env","editorconfig"],[],[]],["\\eace","",["sql","mysql","postgresql","sqlite"],["sql","sqlite","db"],[],[]],["\\eace","",["graphql","gql"],["graphql","gql"],[],[]],["\\ebb9","",["protobuf","proto"],["proto","pb"],[],[]],["\\ea7b","",["csv","tsv"],["csv","tsv"],[],[]],["\\eb1d","",["md","markdown","mdx"],["md","mdx","markdown"],[],[]],["\\ea7b","",["latex","stex","tex"],["tex","sty","bib","stex"],[],[]],["\\ea7b","",["txt","text","plaintext","log"],["txt","text","log","plain"],[],[]],["\\eb12","",["license"],[],[],[]],["\\eaeb","",["pdf"],["pdf"],[],[]],["\\ea85","",["sh","bash","shell","zsh"],["sh","bash","zsh","fish","bashrc","zshrc","bash_profile","zprofile","profile"],[],[]],["\\ea85","",["powershell","ps1","bat"],["ps1","psm1","bat","cmd"],[],[]],["\\ea68","",["git"],[],[],[]],["\\eb50","",["docker","dockerfile"],[],[],[]],["\\eb6d","",["makefile"],["mk"],[],[]],["\\eb6d","",["cmake"],["cmake"],[],[]],["\\eb50","",["apache","htpasswd"],[],[],[]],["\\eb50","",["nginx"],[],[],[]],["\\ea75","",["lock"],["lock"],[],[]],["\\eae1","",["diff","patch"],["diff","patch"],[],[]],["\\eaea","",["image"],["png","jpg","jpeg","gif","bmp","ico","webp","avif"],[],[]],["\\eb63","",["svg"],["svg"],[],[]],["\\eaea","",["audio"],["mp3","wav","ogg","flac","aac"],[],[]],["\\eaea","",["video"],["mp4","m4a","mov","3gp","wmv","flv","avi","webm","mkv"],[],[]],["\\eb5d","",["font"],["ttf","otf","woff","woff2","eot"],[],[]],["\\eaef","",["compressed","archive","zip"],["zip","rar","7z","tar","gz","gzip","tgz","dmg","iso","bz2","xz"],[],[]],["\\eae8","",["binary"],["bin","exe","dll","so","o","class"],[],[]],["\\eb61","",[],["d.ts"],[],[]],["\\ea79","",[],["test.js","spec.js","test.jsx","spec.jsx"],[],[]],["\\ea79","",[],["test.ts","spec.ts","test.tsx","spec.tsx"],[],[]],["\\eb0f","",[],["js.map"],[],[]],["\\eb0f","",[],["css.map"],[],[]],["\\eaef","",[],["tar.gz"],[],[]],["\\eae9","",[],[],["gulpfile.js","gruntfile.js"],[]],["\\eae9","",[],[],["tsconfig.json","tsconfig.build.json","tsconfig.app.json","tsconfig.node.json"],[]],["\\eae9","",[],[],["svelte.config.js","svelte.config.ts"],[]],["\\eae9","",[],[],["astro.config.mjs","astro.config.js","astro.config.ts"],[]],["\\eae9","",[],[],["angular.json"],[]],["\\eb5c","",[],[],["tailwind.config.js","tailwind.config.cjs","tailwind.config.mjs","tailwind.config.ts"],[]],["\\eb5c","",[],[],[".postcssrc",".postcssrc.json",".postcssrc.js","postcss.config.js","postcss.config.cjs","postcss.config.mjs","postcss.config.json"],[]],["\\eb29","",[],[],["webpack.config.js","webpack.config.cjs","webpack.config.mjs","webpack.config.ts","webpack.config.babel.js"],[]],["\\eb29","",[],[],["rollup.config.js","rollup.config.mjs","rollup.config.ts"],[]],["\\eae9","",[],[],[".babelrc",".babelrc.json",".babelrc.js",".babelrc.cjs",".babelrc.mjs","babel.config.js","babel.config.cjs","babel.config.json"],[]],["\\eb51","",[],[],[".eslintrc",".eslintrc.js",".eslintrc.cjs",".eslintrc.json","eslint.config.js","eslint.config.cjs","eslint.config.mjs","eslint.config.ts","eslint.config.json"],[]],["\\eb51","",[],[],[".prettierrc",".prettierrc.json",".prettierrc.js","prettier.config.js","prettier.config.cjs","prettier.config.mjs"],[]],["\\eb29","",[],[],["vite.config.js","vite.config.ts","vite.config.mjs"],[]],["\\eb01","",[],[],["next.config.js","next.config.mjs","next.config.ts"],[]],["\\eb01","",[],[],["nuxt.config.js","nuxt.config.ts"],[]],["\\eae9","",[],[],["composer.json","composer.lock"],[]],["\\eae9","",[],[],["pyproject.toml","requirements.txt","pipfile","pipfile.lock","poetry.lock"],[]],["\\eb5b","",[],[],["pom.xml"],[]],["\\eb6d","",[],[],["build.gradle","build.gradle.kts","settings.gradle","settings.gradle.kts","gradle.properties"],[]],["\\eae6","",[],[],["androidmanifest.xml"],[]],["\\eae9","",[],[],["pubspec.yaml","pubspec.yml"],[]],["\\eae9","",[],[],["go.mod","go.sum"],[]],["\\eae9","",[],[],["cargo.toml","cargo.lock"],[]],["\\eae9","",[],[],["gemfile","rakefile","guardfile","vagrantfile"],[]],["\\eae9","",[],[],["mix.exs"],[]],["\\eae9","",[],[],["jenkinsfile"],[]],["\\eb0f","",[],[],["jsconfig.json","jsconfig.build.json",".jsbeautifyrc",".hintrc","vercel.json","firebase.json",".firebaserc"],[]],["\\eb29","",[],[],["package.json","package-lock.json","npm-shrinkwrap.json",".npmrc",".nvmrc"],[]],["\\eb29","",[],[],["yarn.lock",".yarnrc",".yarnrc.yml","bun.lock"],[]],["\\eac4","",[],[],["sitemap.xml"],[]],["\\eaf8","",[],[],["netlify.toml","wrangler.toml"],[]],["\\eaf8","",[],[],[".env",".env.local",".env.development",".env.production",".env.test",".editorconfig"],[".env."]],["\\ea7b","",[],[],["procfile","robots.txt"],[]],["\\eb12","",[],[],["license","licence","copying","license.md","license.txt"],[]],["\\ea85","",[],[],[".bashrc",".zshrc",".bash_profile",".zprofile",".zlogin",".zlogout",".zshenv",".profile",".bash_login",".bash_logout"],[]],["\\ea68","",[],[],[".gitignore",".gitattributes",".gitmodules",".gitkeep",".gitconfig",".mailmap"],[]],["\\eb50","",[],[],["dockerfile","dockerfile.dev","dockerfile.prod",".dockerignore","docker-compose.yml","docker-compose.yaml","compose.yml","compose.yaml"],["dockerfile."]],["\\eb6d","",[],[],["makefile","gnumakefile"],[]],["\\eb6d","",[],[],["cmakelists.txt"],[]],["\\eb50","",[],[],[".htaccess",".htpasswd"],[]],["\\eb50","",[],[],["nginx.conf"],[]]]};
  var activeBaseUrl = '';
  var registeredThemeId = THEME_NAME.toLowerCase();
  var appThemeListener = null;
  var THEME_COLORS = {"primaryColor":"#241a16","darkenedPrimaryColor":"#241a16","secondaryColor":"#241a16","primaryTextColor":"#fcd34d","secondaryTextColor":"#9ca3af","activeColor":"#d97706","activeIconColor":"#d97706","linkTextColor":"#60a5fa","errorTextColor":"#ef4444","borderColor":"#4a3528","popupBackgroundColor":"#241a16","popupTextColor":"#d4b8a8","popupActiveColor":"#382820","popupIconColor":"#d97706","buttonBackgroundColor":"#d97706","buttonTextColor":"#1c1411","buttonActiveColor":"#b45309","scrollbarColor":"#4a3528","boxShadowColor":"rgba(0, 0, 0, 0.35)"};
  var THEME_EDITOR = {"id":"acode_theme_cobre_industrial","caption":"Cobre Industrial","dark":true,"background":"#1c1411","foreground":"#d4b8a8","selection":"#4a3528","lineNumbers":"#785c4d","activeLine":"#241a16","cursor":"#d97706","keyword":"#f59e0b","string":"#34d399","comment":"#785c4d","function":"#60a5fa","number":"#f472b6","variable":"#d4b8a8","operator":"#9ca3af","type":"#fbbf24","syntaxFilters":{"keyword":"none","string":"none","comment":"none","function":"none","number":"none","variable":"none","operator":"none","type":"none"}};

  function buildFontFacesCss(pack, baseUrl) {
    if (!pack || !pack.f || !pack.f.length) return '';
    var prefix =
      typeof baseUrl === 'string' && baseUrl
        ? baseUrl.charAt(baseUrl.length - 1) === '/'
          ? baseUrl
          : baseUrl + '/'
        : '';
    var css = '';
    for (var i = 0; i < pack.f.length; i++) {
      var f = pack.f[i];
      css +=
        '@font-face{font-family:"' +
        f[0] +
        '";src:url("' +
        prefix +
        f[1] +
        '") format("' +
        f[2] +
        '");font-weight:400;font-style:normal;font-display:swap;}';
    }
    return css;
  }

  function buildIconCss(pack, baseUrl) {
    if (!pack) return '';
    var css = buildFontFacesCss(pack, baseUrl) + pack.b;
    var sel = function (a) {
      return ':is(div#sidebar .tile[' + a + ']>.icon,:is(.open-file-list,#open-file-list) .tile[' + a + '] :is(.file,.file-type))::before';
    };
    for (var i = 0; i < pack.r.length; i++) {
      var e = pack.r[i], s = [];
      for (var j = 0; j < e[2].length; j++) s.push(':is(div#sidebar,.open-file-list,#open-file-list) .file_type_' + e[2][j] + '::before');
      for (var j = 0; j < e[3].length; j++) s.push(sel('data-name$=".' + e[3][j] + '" i'));
      for (var j = 0; j < e[4].length; j++) s.push(sel('data-name="' + e[4][j] + '" i'));
      for (var j = 0; j < e[5].length; j++) s.push(sel('data-name^="' + e[5][j] + '" i'));
      if (s.length) css += s.join(',') + '{content:"' + e[0] + '" !important;' + (e[1] ? 'color:' + e[1] + ' !important;' : '') + '}';
    }
    return css;
  }

  function injectStyles() {
    var fullCss = THEME_CSS + buildIconCss(ICON_PACK, activeBaseUrl);
    var existing = document.getElementById(STYLE_ID);
    if (existing) {
      existing.textContent = fullCss;
      return;
    }
    var styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = fullCss;
    document.head.appendChild(styleEl);
  }

  function removeStyles() {
    var existing = document.getElementById(STYLE_ID);
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
  }

  function getCurrentAppTheme(settings) {
    if (!settings) return '';
    if (typeof settings.get === 'function') {
      return settings.get('appTheme') || '';
    }
    if (settings.value && settings.value.appTheme) {
      return settings.value.appTheme;
    }
    return '';
  }

  function isThemeSelected(appThemeValue) {
    var current = appThemeValue;
    if (current === undefined || current === null || current === '') {
      if (typeof acode !== 'undefined' && acode.require) {
        try {
          current = getCurrentAppTheme(acode.require('settings'));
        } catch (_e) {
          current = '';
        }
      }
    }
    if (typeof current !== 'string') return false;
    var normalized = current.trim().toLowerCase();
    return normalized === registeredThemeId || normalized === THEME_NAME.toLowerCase();
  }

  function syncThemeStyles(appThemeValue) {
    if (isThemeSelected(appThemeValue)) {
      injectStyles();
    } else {
      removeStyles();
    }
  }

  function detachThemeListener() {
    if (!appThemeListener || typeof acode === 'undefined' || !acode.require) {
      appThemeListener = null;
      return;
    }
    try {
      var settings = acode.require('settings');
      if (settings && typeof settings.off === 'function') {
        settings.off('update:appTheme', appThemeListener);
      }
    } catch (err) {
      console.warn('[' + THEME_NAME + '] settings unmount:', err);
    }
    appThemeListener = null;
  }

  function attachThemeListener() {
    if (typeof acode === 'undefined' || !acode.require) return;
    try {
      var settings = acode.require('settings');
      if (!settings || typeof settings.on !== 'function') return;
      detachThemeListener();
      appThemeListener = function (nextAppTheme) {
        syncThemeStyles(nextAppTheme);
      };
      settings.on('update:appTheme', appThemeListener);
    } catch (err) {
      console.warn('[' + THEME_NAME + '] settings listener fallback:', err);
    }
  }

  function compactTags(list) {
    var result = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i]) result.push(list[i]);
    }
    return result;
  }

  function makeTagRule(tags, color, filterCss, extra) {
    var rule = { tag: tags.length === 1 ? tags[0] : tags, color: color };
    if (filterCss && filterCss !== 'none') {
      rule.filter = filterCss;
    }
    if (extra) {
      Object.keys(extra).forEach(function (k) {
        rule[k] = extra[k];
      });
    }
    return rule;
  }

  function buildCodeMirrorExtension(editorThemes) {
    var cm = editorThemes.cm;
    var createTheme = editorThemes.createTheme;
    var createHighlightStyle = editorThemes.createHighlightStyle;
    var t = cm && cm.tags ? cm.tags : null;
    var highlightStyle;

    if (t && typeof createHighlightStyle === 'function') {
      var filters = THEME_EDITOR.syntaxFilters || {};
      var rules = [];
      var keywordTags = compactTags([
        t.keyword,
        t.controlKeyword,
        t.operatorKeyword,
        t.definitionKeyword,
        t.moduleKeyword,
        t.modifier,
      ]);
      var stringTags = compactTags([
        t.string,
        typeof t.special === 'function' && t.string ? t.special(t.string) : null,
        t.regexp,
      ]);
      var commentTags = compactTags([t.comment, t.lineComment, t.blockComment, t.docComment]);
      var fnTags = compactTags([
        typeof t.function === 'function' && t.variableName ? t.function(t.variableName) : null,
        typeof t.function === 'function' && t.propertyName ? t.function(t.propertyName) : null,
        typeof t.definition === 'function' && typeof t.function === 'function' && t.variableName
          ? t.definition(t.function(t.variableName))
          : null,
      ]);
      var numberTags = compactTags([t.number, t.integer, t.float, t.bool, t.atom]);
      var variableTags = compactTags([t.variableName, t.propertyName, t.attributeName]);
      var operatorTags = compactTags([
        t.operator,
        t.punctuation,
        t.compareOperator,
        t.arithmeticOperator,
        t.logicOperator,
      ]);
      var typeTags = compactTags([
        t.typeName,
        t.className,
        t.namespace,
        t.tagName,
        typeof t.standard === 'function' && t.typeName ? t.standard(t.typeName) : null,
      ]);

      if (keywordTags.length) rules.push(makeTagRule(keywordTags, THEME_EDITOR.keyword, filters.keyword));
      if (stringTags.length) rules.push(makeTagRule(stringTags, THEME_EDITOR.string, filters.string));
      if (commentTags.length) {
        rules.push(makeTagRule(commentTags, THEME_EDITOR.comment, filters.comment, { fontStyle: 'italic' }));
      }
      if (fnTags.length) rules.push(makeTagRule(fnTags, THEME_EDITOR.function, filters.function));
      if (numberTags.length) rules.push(makeTagRule(numberTags, THEME_EDITOR.number, filters.number));
      if (variableTags.length) rules.push(makeTagRule(variableTags, THEME_EDITOR.variable, filters.variable));
      if (operatorTags.length) rules.push(makeTagRule(operatorTags, THEME_EDITOR.operator, filters.operator));
      if (typeTags.length) rules.push(makeTagRule(typeTags, THEME_EDITOR.type, filters.type));
      if (t.invalid) rules.push(makeTagRule([t.invalid], THEME_COLORS.errorTextColor || '#ff6b6b'));

      highlightStyle = createHighlightStyle(rules);
    }

    return createTheme({
      dark: THEME_EDITOR.dark,
      styles: {
        '&': {
          color: THEME_EDITOR.foreground,
          backgroundColor: THEME_EDITOR.background,
        },
        '.cm-scroller': {
          backgroundColor: THEME_EDITOR.background,
        },
        '.cm-content': {
          caretColor: THEME_EDITOR.cursor,
          color: THEME_EDITOR.foreground,
        },
        '.cm-cursor, .cm-dropCursor': {
          borderLeftColor: THEME_EDITOR.cursor,
        },
        '.cm-selectionBackground, .cm-content ::selection': {
          backgroundColor: THEME_EDITOR.selection,
        },
        '&.cm-focused .cm-selectionBackground': {
          backgroundColor: THEME_EDITOR.selection,
        },
        '.cm-gutters': {
          backgroundColor: THEME_EDITOR.background,
          color: THEME_EDITOR.lineNumbers,
          border: 'none',
        },
        '.cm-activeLine': {
          backgroundColor: THEME_EDITOR.activeLine,
        },
        '.cm-activeLineGutter': {
          backgroundColor: THEME_EDITOR.activeLine,
          color: THEME_EDITOR.foreground,
        },
      },
      highlightStyle: highlightStyle,
    });
  }

  function registerCodeMirrorTheme() {
    if (typeof acode === 'undefined' || !acode.require) return false;
    try {
      var editorThemes = acode.require('editorThemes');
      if (
        !editorThemes ||
        typeof editorThemes.register !== 'function' ||
        typeof editorThemes.createTheme !== 'function'
      ) {
        return false;
      }

      editorThemes.register({
        id: EDITOR_THEME_ID,
        caption: THEME_EDITOR.caption,
        dark: THEME_EDITOR.dark,
        getExtension: function () {
          return buildCodeMirrorExtension(editorThemes);
        },
        config: {
          name: EDITOR_THEME_ID,
          dark: THEME_EDITOR.dark,
          background: THEME_EDITOR.background,
          foreground: THEME_EDITOR.foreground,
          keyword: THEME_EDITOR.keyword,
          string: THEME_EDITOR.string,
          number: THEME_EDITOR.number,
          comment: THEME_EDITOR.comment,
          function: THEME_EDITOR.function,
          variable: THEME_EDITOR.variable,
          operator: THEME_EDITOR.operator,
          type: THEME_EDITOR.type,
        },
      });

      return true;
    } catch (err) {
      console.warn('[' + THEME_NAME + '] editorThemes fallback:', err);
      return false;
    }
  }

  function unregisterCodeMirrorTheme() {
    if (typeof acode === 'undefined' || !acode.require) return;
    try {
      var editorThemes = acode.require('editorThemes');
      if (editorThemes && typeof editorThemes.unregister === 'function') {
        editorThemes.unregister(EDITOR_THEME_ID);
      }
    } catch (err) {
      console.warn('[' + THEME_NAME + '] editorThemes unmount:', err);
    }
  }

  function registerTerminalTheme() {
    if (typeof acode === 'undefined' || !acode.require) return false;
    try {
      var terminal = acode.require('terminal');
      if (
        !terminal ||
        !terminal.themes ||
        typeof terminal.themes.register !== 'function'
      ) {
        return false;
      }
      if (typeof terminal.themes.unregister === 'function') {
        try {
          terminal.themes.unregister(TERMINAL_THEME_ID, PLUGIN_ID);
        } catch (_e) {}
      }
      terminal.themes.register(TERMINAL_THEME_ID, THEME_TERMINAL, PLUGIN_ID);
      return true;
    } catch (err) {
      console.warn('[' + THEME_NAME + '] terminal.themes fallback:', err);
      return false;
    }
  }

  function unregisterTerminalTheme() {
    if (typeof acode === 'undefined' || !acode.require) return;
    try {
      var terminal = acode.require('terminal');
      if (
        terminal &&
        terminal.themes &&
        typeof terminal.themes.unregister === 'function'
      ) {
        terminal.themes.unregister(TERMINAL_THEME_ID, PLUGIN_ID);
      }
    } catch (err) {
      console.warn('[' + THEME_NAME + '] terminal.themes unmount:', err);
    }
  }

  function registerAcodeTheme() {
    if (typeof acode === 'undefined' || !acode.require) return;
    try {
      var themes = acode.require('themes');
      var ThemeBuilder = acode.require('themeBuilder');
      if (themes && ThemeBuilder) {
        var customTheme = new ThemeBuilder(THEME_NAME, THEME_TYPE, THEME_VERSION);
        registeredThemeId = String(customTheme.id || THEME_NAME).toLowerCase();

        customTheme.autoDarkened = false;
        Object.keys(THEME_COLORS).forEach(function (key) {
          customTheme[key] = THEME_COLORS[key];
        });
        customTheme.preferredEditorTheme = EDITOR_THEME_ID;
        customTheme.preferredTerminalTheme = TERMINAL_THEME_ID;

        if (typeof themes.get === 'function' && themes.get(THEME_NAME)) {
          if (typeof themes.update === 'function') {
            themes.update(customTheme);
          }
        } else if (typeof themes.add === 'function') {
          themes.add(customTheme);
          if (typeof themes.update === 'function') {
            themes.update(customTheme);
          }
        }

        if (typeof themes.get === 'function') {
          var registered = themes.get(THEME_NAME);
          if (registered) {
            registered.autoDarkened = false;
            registered.darkenedPrimaryColor = THEME_COLORS.darkenedPrimaryColor;
            registered.preferredEditorTheme = EDITOR_THEME_ID;
            registered.preferredTerminalTheme = TERMINAL_THEME_ID;
          }
        }
      }
    } catch (err) {
      console.warn('[' + THEME_NAME + '] ThemeBuilder fallback:', err);
    }
  }

  if (typeof acode !== 'undefined' && typeof acode.setPluginInit === 'function') {
    acode.setPluginInit(PLUGIN_ID, function (baseUrl) {
      activeBaseUrl = typeof baseUrl === 'string' ? baseUrl : '';
      registerCodeMirrorTheme();
      registerTerminalTheme();
      registerAcodeTheme();
      syncThemeStyles();
      attachThemeListener();
    });

    if (typeof acode.setPluginUnmount === 'function') {
      acode.setPluginUnmount(PLUGIN_ID, function () {
        detachThemeListener();
        unregisterTerminalTheme();
        unregisterCodeMirrorTheme();
        removeStyles();
      });
    }
  }
})();
