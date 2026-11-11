# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: playmain.spec.js >> modals
- Location: tests\playmain.spec.js:209:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//button[@id=\'modal-close-btn\']')
    - locator resolved to <button id="modal-close-btn" aria-label="Close modal" data-testid="modal-close-btn" class="btn-secondary practice-btn mt-4">Close</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not stable
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is not stable
  - retrying click action
    - waiting 100ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="hidden lg:flex items-center gap-4 xl:gap-5">…</div> from <header class="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur print:hidden">…</header> subtree intercepts pointer events
  - retrying click action
    - waiting 100ms
    45 × waiting for element to be visible, enabled and stable
       - element is not stable
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - link "⚡ Sitewide 50% off on every kit · never before pricesShop now →" [ref=e2] [cursor=pointer]:
    - /url: /products
    - text: ⚡ Sitewide 50% off on every kit · never before pricesShop now →
  - banner [ref=e9]:
    - navigation [ref=e10]:
      - link "Sreenidhi Rajakrishnan" [ref=e11] [cursor=pointer]:
        - /url: /
      - generic [ref=e12]:
        - list [ref=e13]:
          - listitem [ref=e14]:
            - link "🔥 Interview Success Kits" [ref=e15] [cursor=pointer]:
              - /url: /products
          - listitem [ref=e16]:
            - button "Roadmaps" [ref=e17] [cursor=pointer]:
              - text: Roadmaps
              - img [ref=e18]
          - listitem [ref=e20]:
            - button "Interview Prep" [ref=e21] [cursor=pointer]:
              - text: Interview Prep
              - img [ref=e22]
          - listitem [ref=e24]:
            - button "AI for QA" [ref=e25] [cursor=pointer]:
              - text: AI for QA
              - img [ref=e26]
          - listitem [ref=e28]:
            - button "Upskill" [ref=e29] [cursor=pointer]:
              - text: Upskill
              - img [ref=e30]
          - listitem [ref=e32]:
            - link "About" [ref=e33] [cursor=pointer]:
              - /url: /about
        - link "Access your purchase" [ref=e34] [cursor=pointer]:
          - /url: /account?tab=purchases
        - link "Your account" [ref=e36] [cursor=pointer]:
          - /url: /account
          - img [ref=e37]
        - button "Open cart" [ref=e40] [cursor=pointer]:
          - img [ref=e41]
  - main [ref=e45]:
    - generic [ref=e47]:
      - generic [ref=e49]:
        - generic [ref=e50]: Free · Automation practice
        - heading "Automation Practice Playground" [level=1] [ref=e52]
        - paragraph [ref=e53]: "30 sections, every element you actually need to practise UI automation: forms, dynamic content, waits, tables, alerts, modals, iframes, shadow DOM, drag & drop, flaky elements and more. Point Selenium, Playwright, Cypress or Robot Framework at it and go."
        - generic [ref=e54]:
          - generic [ref=e55]:
            - strong [ref=e56]: "30"
            - generic [ref=e57]: sections
          - generic [ref=e58]:
            - strong [ref=e59]: 120+
            - generic [ref=e60]: elements
          - generic [ref=e61]:
            - strong [ref=e62]: "5"
            - generic [ref=e63]: frameworks
          - generic [ref=e64]:
            - strong [ref=e65]: 100%
            - generic [ref=e66]: free
        - generic [ref=e67]:
          - generic [ref=e68]: Built for
          - generic [ref=e69]: Selenium
          - generic [ref=e70]: Playwright
          - generic [ref=e71]: Cypress
          - generic [ref=e72]: Robot Framework
        - generic [ref=e73]:
          - link "Start practising ↓" [ref=e74] [cursor=pointer]:
            - /url: "#section-1"
          - link "See the interview Q&A →" [ref=e75] [cursor=pointer]:
            - /url: /interview-questions
        - paragraph [ref=e76]:
          - text: Every element carries an
          - code [ref=e77]: id
          - text: ","
          - code [ref=e78]: class
          - text: ","
          - code [ref=e79]: name
          - text: ","
          - code [ref=e80]: data-testid
          - text: and
          - code [ref=e81]: aria-label
          - text: ", so you can practise every locator strategy on one page."
      - generic [ref=e83]:
        - paragraph [ref=e84]:
          - strong [ref=e85]: Practising for interviews?
          - text: This playground is where you build the muscle. My kits give you the
          - emphasis [ref=e86]: answers
          - text: ": 300+ Q&A with the interview-answer strategy for each, plus solved coding problems."
        - generic [ref=e87]:
          - link "Free Top-25 Q&A" [ref=e88] [cursor=pointer]:
            - /url: /interview-questions
          - link "Browse the kits →" [ref=e89] [cursor=pointer]:
            - /url: /products
      - generic [ref=e90]:
        - navigation "Practice sections" [ref=e91]:
          - heading "Sections" [level=2] [ref=e92]
          - list [ref=e93]:
            - listitem [ref=e94]:
              - link "01 Basic Form Elements" [ref=e95] [cursor=pointer]:
                - /url: "#section-1"
                - generic [ref=e96]: "01"
                - generic [ref=e97]: Basic Form Elements
            - listitem [ref=e98]:
              - link "02 Button Interactions" [ref=e99] [cursor=pointer]:
                - /url: "#section-2"
                - generic [ref=e100]: "02"
                - generic [ref=e101]: Button Interactions
            - listitem [ref=e102]:
              - link "03 Checkboxes & Radio Buttons" [ref=e103] [cursor=pointer]:
                - /url: "#section-3"
                - generic [ref=e104]: "03"
                - generic [ref=e105]: Checkboxes & Radio Buttons
            - listitem [ref=e106]:
              - link "04 Dropdowns" [ref=e107] [cursor=pointer]:
                - /url: "#section-4"
                - generic [ref=e108]: "04"
                - generic [ref=e109]: Dropdowns
            - listitem [ref=e110]:
              - link "05 Locator Practice" [ref=e111] [cursor=pointer]:
                - /url: "#section-5"
                - generic [ref=e112]: "05"
                - generic [ref=e113]: Locator Practice
            - listitem [ref=e114]:
              - link "06 Dynamic Content" [ref=e115] [cursor=pointer]:
                - /url: "#section-6"
                - generic [ref=e116]: "06"
                - generic [ref=e117]: Dynamic Content
            - listitem [ref=e118]:
              - link "07 Waits & Synchronisation" [ref=e119] [cursor=pointer]:
                - /url: "#section-7"
                - generic [ref=e120]: "07"
                - generic [ref=e121]: Waits & Synchronisation
            - listitem [ref=e122]:
              - link "08 Table Automation" [ref=e123] [cursor=pointer]:
                - /url: "#section-8"
                - generic [ref=e124]: "08"
                - generic [ref=e125]: Table Automation
            - listitem [ref=e126]:
              - link "09 Alerts" [ref=e127] [cursor=pointer]:
                - /url: "#section-9"
                - generic [ref=e128]: "09"
                - generic [ref=e129]: Alerts
            - listitem [ref=e130]:
              - link "10 Modals" [ref=e131] [cursor=pointer]:
                - /url: "#section-10"
                - generic [ref=e132]: "10"
                - generic [ref=e133]: Modals
            - listitem [ref=e134]:
              - link "11 iFrame" [ref=e135] [cursor=pointer]:
                - /url: "#section-11"
                - generic [ref=e136]: "11"
                - generic [ref=e137]: iFrame
            - listitem [ref=e138]:
              - link "12 Shadow DOM" [ref=e139] [cursor=pointer]:
                - /url: "#section-12"
                - generic [ref=e140]: "12"
                - generic [ref=e141]: Shadow DOM
            - listitem [ref=e142]:
              - link "13 Drag & Drop" [ref=e143] [cursor=pointer]:
                - /url: "#section-13"
                - generic [ref=e144]: "13"
                - generic [ref=e145]: Drag & Drop
            - listitem [ref=e146]:
              - link "14 Hover Menu" [ref=e147] [cursor=pointer]:
                - /url: "#section-14"
                - generic [ref=e148]: "14"
                - generic [ref=e149]: Hover Menu
            - listitem [ref=e150]:
              - link "15 Tooltip" [ref=e151] [cursor=pointer]:
                - /url: "#section-15"
                - generic [ref=e152]: "15"
                - generic [ref=e153]: Tooltip
            - listitem [ref=e154]:
              - link "16 File Upload" [ref=e155] [cursor=pointer]:
                - /url: "#section-16"
                - generic [ref=e156]: "16"
                - generic [ref=e157]: File Upload
            - listitem [ref=e158]:
              - link "17 Download" [ref=e159] [cursor=pointer]:
                - /url: "#section-17"
                - generic [ref=e160]: "17"
                - generic [ref=e161]: Download
            - listitem [ref=e162]:
              - link "18 Hidden Elements" [ref=e163] [cursor=pointer]:
                - /url: "#section-18"
                - generic [ref=e164]: "18"
                - generic [ref=e165]: Hidden Elements
            - listitem [ref=e166]:
              - link "19 Scroll Testing" [ref=e167] [cursor=pointer]:
                - /url: "#section-19"
                - generic [ref=e168]: "19"
                - generic [ref=e169]: Scroll Testing
            - listitem [ref=e170]:
              - link "20 Multiple Windows" [ref=e171] [cursor=pointer]:
                - /url: "#section-20"
                - generic [ref=e172]: "20"
                - generic [ref=e173]: Multiple Windows
            - listitem [ref=e174]:
              - link "21 Authentication Simulation" [ref=e175] [cursor=pointer]:
                - /url: "#section-21"
                - generic [ref=e176]: "21"
                - generic [ref=e177]: Authentication Simulation
            - listitem [ref=e178]:
              - link "22 Stale Element Simulation" [ref=e179] [cursor=pointer]:
                - /url: "#section-22"
                - generic [ref=e180]: "22"
                - generic [ref=e181]: Stale Element Simulation
            - listitem [ref=e182]:
              - link "23 Dynamic List" [ref=e183] [cursor=pointer]:
                - /url: "#section-23"
                - generic [ref=e184]: "23"
                - generic [ref=e185]: Dynamic List
            - listitem [ref=e186]:
              - link "24 Network Delay Simulation" [ref=e187] [cursor=pointer]:
                - /url: "#section-24"
                - generic [ref=e188]: "24"
                - generic [ref=e189]: Network Delay Simulation
            - listitem [ref=e190]:
              - link "25 Random Fail (Flaky) Elements" [ref=e191] [cursor=pointer]:
                - /url: "#section-25"
                - generic [ref=e192]: "25"
                - generic [ref=e193]: Random Fail (Flaky) Elements
            - listitem [ref=e194]:
              - link "26 Keyboard Actions" [ref=e195] [cursor=pointer]:
                - /url: "#section-26"
                - generic [ref=e196]: "26"
                - generic [ref=e197]: Keyboard Actions
            - listitem [ref=e198]:
              - link "27 Slider" [ref=e199] [cursor=pointer]:
                - /url: "#section-27"
                - generic [ref=e200]: "27"
                - generic [ref=e201]: Slider
            - listitem [ref=e202]:
              - link "28 Date Picker" [ref=e203] [cursor=pointer]:
                - /url: "#section-28"
                - generic [ref=e204]: "28"
                - generic [ref=e205]: Date Picker
            - listitem [ref=e206]:
              - link "29 Resizable Element" [ref=e207] [cursor=pointer]:
                - /url: "#section-29"
                - generic [ref=e208]: "29"
                - generic [ref=e209]: Resizable Element
            - listitem [ref=e210]:
              - link "30 Complex DOM Structure" [ref=e211] [cursor=pointer]:
                - /url: "#section-30"
                - generic [ref=e212]: "30"
                - generic [ref=e213]: Complex DOM Structure
        - generic [ref=e215]:
          - generic [ref=e216]:
            - 'heading "Section 1: Basic Form Elements" [level=2] [ref=e217]'
            - paragraph [ref=e218]: Practise filling text, password, email, phone inputs and a textarea, then submitting and resetting a real form.
            - generic [ref=e219]:
              - form "Basic practice form" [ref=e220]:
                - textbox "Text input" [ref=e221]:
                  - /placeholder: Enter your name
                - textbox "Password input" [ref=e222]:
                  - /placeholder: Enter password
                - textbox "Email input" [ref=e223]:
                  - /placeholder: Enter email
                - textbox "Phone input" [ref=e224]:
                  - /placeholder: Enter phone
                - textbox "Bio textarea" [ref=e225]:
                  - /placeholder: Tell us about yourself
                - generic [ref=e226]:
                  - button "Submit form" [ref=e227] [cursor=pointer]: Submit
                  - button "Reset form" [ref=e228] [cursor=pointer]: Reset
              - paragraph [ref=e229]: Not submitted
          - generic [ref=e230]:
            - 'heading "Section 2: Button Interactions" [level=2] [ref=e231]'
            - paragraph [ref=e232]: Practise single click, double click, right click, disabled buttons, a button that enables after 3s, and a self-relabelling button.
            - generic [ref=e233]:
              - generic [ref=e234]:
                - button "Single click button" [ref=e235] [cursor=pointer]: Single Click
                - button "Double click button" [ref=e236] [cursor=pointer]: Double Click
                - button "Right click button" [ref=e237] [cursor=pointer]: Right Click Me
                - button "Disabled button" [disabled] [ref=e238]: Always Disabled
              - paragraph [ref=e239]: No click yet
              - paragraph [ref=e240]: Not double-clicked
              - paragraph [ref=e241]: Not right-clicked
              - generic [ref=e242]:
                - button "Start delay" [ref=e243] [cursor=pointer]: Start 3s Timer
                - button "Delayed enable button" [disabled] [ref=e244]: Enables in 3s
              - button "Relabel button" [ref=e245] [cursor=pointer]: Original Label
          - generic [ref=e246]:
            - 'heading "Section 3: Checkboxes & Radio Buttons" [level=2] [ref=e247]'
            - paragraph [ref=e248]: Practise toggling checkboxes, a select-all that controls them, radio groups, and a checkbox that reveals hidden text.
            - generic [ref=e249]:
              - generic [ref=e250]:
                - checkbox "Select all checkboxes" [ref=e251]
                - text: Select All
              - generic [ref=e252]:
                - checkbox "Checkbox A" [ref=e253]
                - text: Option A
              - generic [ref=e254]:
                - checkbox "Checkbox B" [ref=e255]
                - text: Option B
              - generic [ref=e256]:
                - checkbox "Checkbox C" [ref=e257]
                - text: Option C
              - generic [ref=e258]:
                - paragraph [ref=e259]: "Radio group:"
                - generic [ref=e260]:
                  - radio "Radio one" [ref=e261]
                  - text: Choice One
                - generic [ref=e262]:
                  - radio "Radio two" [ref=e263]
                  - text: Choice Two
                - paragraph [ref=e264]: "Selected: none"
              - generic [ref=e266]:
                - checkbox "Reveal checkbox" [ref=e267]
                - text: Check to reveal hidden text
          - generic [ref=e268]:
            - 'heading "Section 4: Dropdowns" [level=2] [ref=e269]'
            - paragraph [ref=e270]: Practise standard select, multi-select, a custom div-based dropdown, and a select populated from state.
            - generic [ref=e271]:
              - generic [ref=e272]:
                - paragraph [ref=e273]: "Standard select:"
                - combobox "Standard select" [ref=e274]:
                  - option "choose…" [selected]
                  - option "Red"
                  - option "Green"
                  - option "Blue"
                - paragraph [ref=e275]: "Selected: none"
              - generic [ref=e276]:
                - paragraph [ref=e277]: "Multi-select (Ctrl/Cmd + click):"
                - listbox "Multi select" [ref=e278]:
                  - option "Java" [ref=e279]
                  - option "Python" [ref=e280]
                  - option "JavaScript" [ref=e281]
                  - option "C#" [ref=e282]
                - paragraph [ref=e283]: "Selected: none"
              - generic [ref=e284]:
                - paragraph [ref=e285]: "Custom div dropdown:"
                - button "Custom dropdown toggle" [ref=e287] [cursor=pointer]: Choose...
                - paragraph [ref=e288]: "Selected: Choose..."
              - generic [ref=e289]:
                - paragraph [ref=e290]: "Select populated from state array:"
                - combobox "Dynamic options select" [ref=e291]:
                  - option "choose tool…" [selected]
                  - option "Selenium"
                  - option "Playwright"
                  - option "Cypress"
                  - option "Appium"
                - paragraph [ref=e292]: "Selected: none"
          - generic [ref=e293]:
            - 'heading "Section 5: Locator Practice" [level=2] [ref=e294]'
            - paragraph [ref=e295]: One element per common locator strategy plus a deeply nested tree for XPath axis practice.
            - generic [ref=e296]:
              - generic [ref=e297]:
                - paragraph [ref=e298]: "By id (#locator-by-id):"
                - text: Find me by id
              - generic [ref=e299]:
                - paragraph [ref=e300]: "By class (.locator-by-class):"
                - text: Find me by class
              - generic [ref=e301]:
                - paragraph [ref=e302]: "By name ([name=\"locator-name\"]):"
                - textbox "Locator by name" [ref=e303]:
                  - /placeholder: find by name attribute
              - generic [ref=e304]:
                - paragraph [ref=e305]: "By data-testid:"
                - text: Find me by data-testid
              - generic [ref=e306]:
                - paragraph [ref=e307]: "By aria-label:"
                - text: Find me by aria-label
              - generic [ref=e308]:
                - paragraph [ref=e309]: "By placeholder:"
                - textbox "Locator by placeholder" [ref=e310]:
                  - /placeholder: locator-by-placeholder
              - generic [ref=e311]:
                - paragraph [ref=e312]: "By exact text:"
                - text: ExactTextTarget
              - generic [ref=e313]:
                - paragraph [ref=e314]: "By partial text:"
                - text: This contains PartialMatch inside it
              - generic [ref=e315]:
                - paragraph [ref=e316]: "CSS-only target (data-css attribute):"
                - text: Reachable only via [data-css='css-only-target']
              - generic [ref=e317]:
                - paragraph [ref=e318]: "Deeply nested structure for XPath axes:"
                - generic [ref=e319]:
                  - text: grandparent
                  - generic [ref=e320]:
                    - text: parent
                    - generic [ref=e321]: child 1 (sibling)
                    - generic [ref=e322]: child 2leaf node
          - generic [ref=e323]:
            - 'heading "Section 6: Dynamic Content" [level=2] [ref=e324]'
            - paragraph [ref=e325]: Practise waiting for elements to appear/disappear, text changes, a counter, and dynamically injected content.
            - generic [ref=e326]:
              - paragraph [ref=e327]: I appeared after 2 seconds
              - button "Disappear button" [ref=e328] [cursor=pointer]: Click to make me disappear
              - generic [ref=e329]:
                - button "Change text button" [ref=e330] [cursor=pointer]: Change Text
                - paragraph [ref=e331]: Original text
              - generic [ref=e332]:
                - button "Increment counter" [ref=e333] [cursor=pointer]: Increment
                - paragraph [ref=e334]: "Counter: 0"
              - generic [ref=e335]:
                - button "Load content button" [ref=e336] [cursor=pointer]: Load Content
                - list
          - generic [ref=e337]:
            - 'heading "Section 7: Waits & Synchronisation" [level=2] [ref=e338]'
            - paragraph [ref=e339]: "Practise explicit waits: a spinner that becomes Loaded, delayed text, an animated progress bar, and a delayed AJAX response."
            - generic [ref=e340]:
              - paragraph [ref=e341]: Loaded
              - paragraph [ref=e342]: Delayed text appeared
              - generic [ref=e343]:
                - generic "Progress bar" [ref=e344]
                - paragraph [ref=e346]: 100%
              - generic [ref=e347]:
                - button "AJAX button" [ref=e348] [cursor=pointer]: Send AJAX
                - paragraph [ref=e349]: No request sent
          - generic [ref=e350]:
            - 'heading "Section 8: Table Automation" [level=2] [ref=e351]'
            - paragraph [ref=e352]: Practise reading rows, sorting by name, filtering with search, and paginating (page size 3).
            - generic [ref=e353]:
              - generic [ref=e354]:
                - textbox "Table search" [ref=e355]:
                  - /placeholder: Filter by name
                - button "Sort by name" [ref=e356] [cursor=pointer]: Sort Name (asc)
              - table [ref=e357]:
                - rowgroup [ref=e358]:
                  - row "Name Department Role Salary" [ref=e359]:
                    - columnheader "Name" [ref=e360]
                    - columnheader "Department" [ref=e361]
                    - columnheader "Role" [ref=e362]
                    - columnheader "Salary" [ref=e363]
                - rowgroup [ref=e364]:
                  - row "Anita QA SDET 12,00,000" [ref=e365]:
                    - cell "Anita" [ref=e366]
                    - cell "QA" [ref=e367]
                    - cell "SDET" [ref=e368]
                    - cell "12,00,000" [ref=e369]
                  - row "Bharath Engineering Backend 15,00,000" [ref=e370]:
                    - cell "Bharath" [ref=e371]
                    - cell "Engineering" [ref=e372]
                    - cell "Backend" [ref=e373]
                    - cell "15,00,000" [ref=e374]
                  - row "Chitra QA Lead 18,00,000" [ref=e375]:
                    - cell "Chitra" [ref=e376]
                    - cell "QA" [ref=e377]
                    - cell "Lead" [ref=e378]
                    - cell "18,00,000" [ref=e379]
              - generic [ref=e380]:
                - button "Previous page" [disabled] [ref=e381]: Prev
                - generic [ref=e382]: Page 1 of 3
                - button "Next page" [ref=e383] [cursor=pointer]: Next
          - generic [ref=e384]:
            - 'heading "Section 9: Alerts" [level=2] [ref=e385]'
            - paragraph [ref=e386]: "Practise handling native JS dialogs: alert, confirm and prompt."
            - generic [ref=e387]:
              - generic [ref=e388]:
                - button "Show alert" [ref=e389] [cursor=pointer]: Show Alert
                - button "Show confirm" [ref=e390] [cursor=pointer]: Show Confirm
                - button "Show prompt" [ref=e391] [cursor=pointer]: Show Prompt
              - paragraph [ref=e392]: No interaction yet
          - generic [ref=e393]:
            - 'heading "Section 10: Modals" [level=2] [ref=e394]'
            - paragraph [ref=e395]: Practise opening a modal, closing via the X or close button, and closing by clicking the overlay.
            - generic [ref=e396]:
              - button "Open modal" [active] [ref=e397] [cursor=pointer]: Open Modal
              - generic "Modal overlay" [ref=e398]:
                - dialog "Practice modal" [ref=e399]:
                  - button "Close modal X" [ref=e400] [cursor=pointer]: ×
                  - heading "Practice Modal" [level=3] [ref=e401]
                  - paragraph [ref=e402]: This is a modal dialog. Click the overlay, the X, or Close.
                  - button "Close modal" [ref=e403] [cursor=pointer]: Close
          - generic [ref=e404]:
            - 'heading "Section 11: iFrame" [level=2] [ref=e405]'
            - paragraph [ref=e406]: Practise switching into an iframe context before interacting with the form inside it.
            - iframe [ref=e408]:
              - generic [active] [ref=f1e1]:
                - text: Inside iframe
                - textbox "Inside iframe" [ref=f1e2]:
                  - /placeholder: type in iframe
                - button "Submit" [ref=f1e3]
                - paragraph
          - generic [ref=e409]:
            - 'heading "Section 12: Shadow DOM" [level=2] [ref=e410]'
            - paragraph [ref=e411]: "Practise piercing a shadow root: the input and button live inside a custom element's shadow DOM."
            - generic [ref=e414]:
              - generic [ref=e415]: Shadow DOM input
              - textbox "Shadow DOM input" [ref=e416]:
                - /placeholder: type inside shadow root
              - button "Shadow Submit" [ref=e417] [cursor=pointer]
              - paragraph
          - generic [ref=e418]:
            - 'heading "Section 13: Drag & Drop" [level=2] [ref=e419]'
            - paragraph [ref=e420]: "Practise native HTML5 drag and drop: drag the source onto the drop zone."
            - generic [ref=e421]:
              - generic "Draggable item" [ref=e422]: Drag me
              - generic "Drop zone" [ref=e423]: Drop here
            - paragraph [ref=e424]: Nothing dropped
          - generic [ref=e425]:
            - 'heading "Section 14: Hover Menu" [level=2] [ref=e426]'
            - paragraph [ref=e427]: Practise hovering a menu item to reveal a submenu (Actions class hover/move-to-element).
            - button "Hover menu trigger" [ref=e430] [cursor=pointer]: Hover me
          - generic [ref=e431]:
            - 'heading "Section 15: Tooltip" [level=2] [ref=e432]'
            - paragraph [ref=e433]: Practise triggering and reading a tooltip that appears on hover.
            - generic [ref=e435]: Hover for tooltip
          - generic [ref=e436]:
            - 'heading "Section 16: File Upload" [level=2] [ref=e437]'
            - paragraph [ref=e438]: Practise uploading a file and verifying the selected file name appears.
            - generic [ref=e439]:
              - button "File upload" [ref=e440]
              - paragraph [ref=e441]: No file selected
          - generic [ref=e442]:
            - 'heading "Section 17: Download" [level=2] [ref=e443]'
            - paragraph [ref=e444]: Practise triggering a file download (practice.txt) and asserting on the downloaded file.
            - generic [ref=e445]:
              - button "Download file" [ref=e446] [cursor=pointer]: Download practice.txt
              - paragraph [ref=e447]: Not downloaded
          - generic [ref=e448]:
            - 'heading "Section 18: Hidden Elements" [level=2] [ref=e449]'
            - paragraph [ref=e450]: Practise locating elements that are in the DOM but hidden via CSS, and revealing hidden content.
            - generic [ref=e451]:
              - paragraph [ref=e452]: (There is a button above hidden with display:none, present in the DOM.)
              - button "Reveal hidden element" [ref=e453] [cursor=pointer]: Reveal Hidden Element
          - generic [ref=e454]:
            - 'heading "Section 19: Scroll Testing" [level=2] [ref=e455]'
            - paragraph [ref=e456]: Practise scrolling a far-away element into view before asserting on it.
            - generic [ref=e457]:
              - generic [ref=e458]: Tall spacer. Scroll down to reach the target at the bottom.
              - paragraph [ref=e459]: You scrolled to me
          - generic [ref=e460]:
            - 'heading "Section 20: Multiple Windows" [level=2] [ref=e461]'
            - paragraph [ref=e462]: Practise switching between window/tab handles after opening a new one.
            - generic [ref=e463]:
              - button "Open new window" [ref=e464] [cursor=pointer]: Open New Tab
              - paragraph [ref=e465]: No window opened
          - generic [ref=e466]:
            - 'heading "Section 21: Authentication Simulation" [level=2] [ref=e467]'
            - paragraph [ref=e468]:
              - text: "Practise a login flow. Demo credentials: username"
              - strong [ref=e469]: admin
              - text: ", password"
              - strong [ref=e470]: admin123
              - text: .
            - form "Auth form" [ref=e472]:
              - textbox "Auth username" [ref=e473]:
                - /placeholder: Username
              - textbox "Auth password" [ref=e474]:
                - /placeholder: Password
              - button "Login" [ref=e475] [cursor=pointer]
          - generic [ref=e476]:
            - 'heading "Section 22: Stale Element Simulation" [level=2] [ref=e477]'
            - paragraph [ref=e478]: "Practise StaleElementReferenceException: the target node is replaced (new key), so a previously located reference is no longer attached."
            - generic [ref=e479]:
              - paragraph [ref=e480]: "Stale target instance #0"
              - button "Refresh stale element" [ref=e481] [cursor=pointer]: Replace Element
          - generic [ref=e482]:
            - 'heading "Section 23: Dynamic List" [level=2] [ref=e483]'
            - paragraph [ref=e484]: Practise adding and removing items and asserting on the changing list length.
            - generic [ref=e485]:
              - generic [ref=e486]:
                - textbox "List item input" [ref=e487]:
                  - /placeholder: New item
                - button "Add list item" [ref=e488] [cursor=pointer]: Add
              - list [ref=e489]:
                - listitem [ref=e490]:
                  - generic [ref=e491]: First item
                  - button "Remove First item" [ref=e492] [cursor=pointer]: Remove
                - listitem [ref=e493]:
                  - generic [ref=e494]: Second item
                  - button "Remove Second item" [ref=e495] [cursor=pointer]: Remove
          - generic [ref=e496]:
            - 'heading "Section 24: Network Delay Simulation" [level=2] [ref=e497]'
            - paragraph [ref=e498]: Practise waiting through a simulated network delay before the response text appears.
            - generic [ref=e499]:
              - button "Trigger network call" [ref=e500] [cursor=pointer]: Fetch with Delay
              - paragraph [ref=e501]: Idle
          - generic [ref=e502]:
            - 'heading "Section 25: Random Fail (Flaky) Elements" [level=2] [ref=e503]'
            - paragraph [ref=e504]: "Practise handling flaky outcomes: this button passes or fails roughly 50/50 each run."
            - generic [ref=e505]:
              - button "Flaky button" [ref=e506] [cursor=pointer]: Run Flaky Action
              - paragraph [ref=e507]: Not run yet
          - generic [ref=e508]:
            - 'heading "Section 26: Keyboard Actions" [level=2] [ref=e509]'
            - paragraph [ref=e510]: "Practise sending keys: type here and watch the last key; Arrow Up/Down change the counter. Try Enter, Tab and arrows."
            - generic [ref=e511]:
              - textbox "Keyboard input" [ref=e512]:
                - /placeholder: Press any key
              - paragraph [ref=e513]: "Last key: None"
              - paragraph [ref=e514]: "Arrow counter: 0"
          - generic [ref=e515]:
            - 'heading "Section 27: Slider" [level=2] [ref=e516]'
            - paragraph [ref=e517]: Practise moving a range slider and reading its live value.
            - generic [ref=e518]:
              - slider "Slider" [ref=e519]: "50"
              - paragraph [ref=e520]: "Value: 50"
          - generic [ref=e521]:
            - 'heading "Section 28: Date Picker" [level=2] [ref=e522]'
            - paragraph [ref=e523]: Practise selecting a date and asserting the echoed value.
            - generic [ref=e524]:
              - textbox "Date picker" [ref=e525]
              - paragraph [ref=e526]: "Chosen date: none"
          - generic [ref=e527]:
            - 'heading "Section 29: Resizable Element" [level=2] [ref=e528]'
            - paragraph [ref=e529]: Practise resizing an element by dragging its bottom-right handle.
            - generic "Resizable box" [ref=e531]: Drag my bottom-right corner to resize me.
          - generic [ref=e532]:
            - 'heading "Section 30: Complex DOM Structure" [level=2] [ref=e533]'
            - paragraph [ref=e534]: Practise advanced XPath axes and CSS combinators on a deeply nested, multi-sibling tree.
            - generic [ref=e536]:
              - generic [ref=e537]: grandparent
              - article [ref=e538]:
                - generic [ref=e539]: parent 1
                - generic [ref=e540]: child 1aleaf 1a
                - generic [ref=e541]: child 1bleaf 1b
              - article [ref=e542]:
                - generic [ref=e543]: parent 2 (sibling)
                - list [ref=e544]:
                  - listitem [ref=e545]: list leaf 1
                  - listitem [ref=e546]: list leaf 2
                  - listitem [ref=e547]: list leaf 3
      - generic [ref=e548]:
        - heading "You can automate it. Can you ace the interview about it?" [level=2] [ref=e549]
        - paragraph [ref=e550]: Every element here maps to a question you'll be asked. My kits give you the concept, the exact way to phrase the answer, quizzes and a final mock, for Selenium, Playwright, Python and more.
        - generic [ref=e551]:
          - link "Free interview Q&A" [ref=e552] [cursor=pointer]:
            - /url: /interview-questions
          - link "Get the kits →" [ref=e553] [cursor=pointer]:
            - /url: /products
          - link "Build a bundle & save" [ref=e554] [cursor=pointer]:
            - /url: /build-your-bundle
      - generic [ref=e555]:
        - heading "Want my free interview resources too?" [level=2] [ref=e556]
        - paragraph [ref=e557]: Roadmaps, the XPath/CSS cheat sheet, and new free Q&A drops, straight to your inbox.
        - generic [ref=e559]:
          - textbox "Your name" [ref=e560]
          - textbox "Email address" [ref=e561]
          - button "Send me free prep" [ref=e562] [cursor=pointer]
  - contentinfo [ref=e563]:
    - generic [ref=e566]:
      - paragraph [ref=e567]: Free QA resources, straight to your inbox
      - paragraph [ref=e568]: Cheat sheets, AI prompts, roadmaps & interview tips as they drop. Check all folders so nothing gets missed.
      - generic [ref=e570]:
        - textbox "Your name" [ref=e571]
        - textbox "Email address" [ref=e572]
        - button "Get free resources" [ref=e573] [cursor=pointer]
    - generic [ref=e574]:
      - generic [ref=e575]:
        - generic [ref=e576]:
          - paragraph [ref=e577]: Kits
          - list [ref=e578]:
            - listitem [ref=e579]:
              - link "All kits" [ref=e580] [cursor=pointer]:
                - /url: /products
            - listitem [ref=e581]:
              - link "Robot Framework kit" [ref=e582] [cursor=pointer]:
                - /url: /robot-framework
            - listitem [ref=e583]:
              - link "Coding kits" [ref=e584] [cursor=pointer]:
                - /url: /codingkits
            - listitem [ref=e585]:
              - link "Build a bundle" [ref=e586] [cursor=pointer]:
                - /url: /build-your-bundle
            - listitem [ref=e587]:
              - link "QA Pro" [ref=e588] [cursor=pointer]:
                - /url: /pro
        - generic [ref=e589]:
          - paragraph [ref=e590]: Practice
          - list [ref=e591]:
            - listitem [ref=e592]:
              - link "Interview questions" [ref=e593] [cursor=pointer]:
                - /url: /interview-questions
            - listitem [ref=e594]:
              - link "API testing practice" [ref=e595] [cursor=pointer]:
                - /url: /api-testing-practice
            - listitem [ref=e596]:
              - link "Practice hub" [ref=e597] [cursor=pointer]:
                - /url: /practice
            - listitem [ref=e598]:
              - link "Coding challenge" [ref=e599] [cursor=pointer]:
                - /url: /challenge
            - listitem [ref=e600]:
              - link "Manual testing" [ref=e601] [cursor=pointer]:
                - /url: /manual-testing
        - generic [ref=e602]:
          - paragraph [ref=e603]: Learn free
          - list [ref=e604]:
            - listitem [ref=e605]:
              - link "Roadmaps" [ref=e606] [cursor=pointer]:
                - /url: /roadmaps
            - listitem [ref=e607]:
              - link "AI for QA" [ref=e608] [cursor=pointer]:
                - /url: /ai-for-qa
            - listitem [ref=e609]:
              - link "Free resources" [ref=e610] [cursor=pointer]:
                - /url: /resources
            - listitem [ref=e611]:
              - link "AI prompts" [ref=e612] [cursor=pointer]:
                - /url: /prompts
            - listitem [ref=e613]:
              - link "Upskilling calendar" [ref=e614] [cursor=pointer]:
                - /url: /qa-upskilling-calendar
        - generic [ref=e615]:
          - paragraph [ref=e616]: Tools
          - list [ref=e617]:
            - listitem [ref=e618]:
              - link "Profile optimizer" [ref=e619] [cursor=pointer]:
                - /url: /optimizeprofile
            - listitem [ref=e620]:
              - link "LinkedIn review" [ref=e621] [cursor=pointer]:
                - /url: /linkedin-review
            - listitem [ref=e622]:
              - link "Severity vs Priority" [ref=e623] [cursor=pointer]:
                - /url: /severity-vs-priority
            - listitem [ref=e624]:
              - link "XPath / CSS cheatsheet" [ref=e625] [cursor=pointer]:
                - /url: /xpath-css-cheatsheet
        - generic [ref=e626]:
          - paragraph [ref=e627]: More
          - list [ref=e628]:
            - listitem [ref=e629]:
              - link "Access your purchase" [ref=e630] [cursor=pointer]:
                - /url: /account?tab=purchases
            - listitem [ref=e631]:
              - link "Email me my links" [ref=e632] [cursor=pointer]:
                - /url: /download
            - listitem [ref=e633]:
              - link "About" [ref=e634] [cursor=pointer]:
                - /url: /about
            - listitem [ref=e635]:
              - link "Community" [ref=e636] [cursor=pointer]:
                - /url: /community
            - listitem [ref=e637]:
              - link "YouTube" [ref=e638] [cursor=pointer]:
                - /url: /youtube
            - listitem [ref=e639]:
              - link "Instagram" [ref=e640] [cursor=pointer]:
                - /url: https://instagram.com/sreenidhirajakrishnan
      - paragraph [ref=e641]: Helping QA engineers crack interviews and build careers.
    - generic [ref=e642]:
      - generic [ref=e643]: © 2026 Sreenidhi Rajakrishnan. All rights reserved.
      - generic [ref=e644]:
        - link "Privacy" [ref=e645] [cursor=pointer]:
          - /url: /privacy
        - link "Terms" [ref=e646] [cursor=pointer]:
          - /url: /terms
  - alert [ref=e647]
  - status:
    - link "Shop the interview success kits":
      - /url: /products
      - generic: 🎉
      - generic:
        - paragraph: Prasanna S. purchased ATS Resume - Selenium Java (3 to 8 Years)
        - paragraph: ✅ Verified purchase · 42 minutes ago
        - paragraph: Shop the kits →
      - button "Dismiss":
        - img
```

# Test source

```ts
  119 |     await customDropdown.getByTestId("custom-dropdown-toggle").click()
  120 |     await customDropdown.getByTestId("custom-option-alpha").click()
  121 |     //dynamic
  122 |     await page.locator("//select[@id='dynamic-select']").selectOption("Playwright")
  123 |      
  124 | 
  125 | })
  126 | 
  127 | test("dynamic",async({page})=>{
  128 | 
  129 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  130 |     // dynamic conte
  131 |     await page.locator("//span[normalize-space()='Dynamic Content']").click()
  132 |     await expect(page.locator("//h2[normalize-space()='Section 6: Dynamic Content']")).toBeVisible()
  133 |     //wait ele delay text
  134 |     //await expect.soft(page.locator("//p[normalize-space()='Waiting for delayed element...']")).toBeVisible()
  135 |     //after 2 sec new text appears
  136 |     await expect(page.locator("//*[text()='I appeared after 2 seconds']")).toBeVisible()
  137 |     //disapper button
  138 |     await page.getByRole("button",{name : 'Disappear button'}).click()
  139 |     //expect original text
  140 |     await expect(page.locator("//p[normalize-space()='Original text']")).toHaveText("Original text")
  141 |     //change text button appers
  142 |     await page.locator("//button[@id='change-text-btn']").click()
  143 |     //text changes
  144 |     await expect(page.locator("//*[text()='Text has changed!']")).toBeVisible()
  145 |     //inc button
  146 |     const clickCount = 5 // Set this to 5, 6, or 10 as required
  147 |     const incrementButton = page.getByRole("button", { name: "Increment counter" })
  148 |     for (let i = 0; i < clickCount; i++) {
  149 |         await incrementButton.click()
  150 |     }
  151 |     // counter result
  152 |     await page.locator("p[data-testid='counter-result']").count(5)
  153 |     //load content button
  154 |     await page.locator("//button[@id='load-content-btn']").click()
  155 | })
  156 | 
  157 | test("alerts",async({page})=>{
  158 | 
  159 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  160 |     //select alerts//to handle alert
  161 |     page.on('dialog', async dialog=>{
  162 |         expect(dialog.type()).toContain("alert")
  163 |         expect(dialog.message()).toContain("This is a practice alert")
  164 |         await dialog.accept()
  165 |     })
  166 | 
  167 |     await page.click("a[href='#section-9']")
  168 | 
  169 | })
  170 | 
  171 | test("confirm",async({page})=>{
  172 | 
  173 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  174 |     //select alerts//to handle alert
  175 |     page.on('dialog', async dialog=>{
  176 |         expect(dialog.type()).toContain("confirm")
  177 |         expect(dialog.message()).toContain("Do you confirm this action?")
  178 |         await dialog.accept() // close dialog by pressing OK
  179 |         //await dialog.dismiss()// close dialog by pressing cancle
  180 |     })
  181 | 
  182 |     await page.click("//button[@id='confirm-btn']")
  183 |     //ok expect
  184 |     //await expect(page.locator("//p[normalize-space()='Confirm result: OK']")).toHaveText("Confirm result: OK")
  185 |     //cancle expect
  186 |     await expect(page.locator("//p[normalize-space()='Confirm result: OK']")).toHaveText("Confirm result: OK")
  187 | })
  188 | 
  189 | test("prompt",async({page})=>{
  190 | 
  191 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  192 |     //select alerts//to handle alert
  193 |     page.on('dialog', async dialog=>{
  194 |         expect(dialog.type()).toContain("prompt")
  195 |         expect(dialog.message()).toContain("Enter a value:")
  196 |         //any default valie in text box ,if u need to verify - use below code
  197 |         //expect(dialog.defaultValue()).toContain('enter value which is in placeholder')
  198 |         //await dialog.accept('testing')//enter value in () that need to be entered in text box
  199 |         await dialog.dismiss()
  200 |     })
  201 | 
  202 |     await page.click("//button[@id='prompt-btn']")
  203 |     //ok expect
  204 |     //await expect(page.locator("p[data-testid='alert-result']")).toHaveText("Prompt value: testing")
  205 |     //cancle expect
  206 |     await expect(page.locator("p[data-testid='alert-result']")).toHaveText("Prompt value: (cancelled)")
  207 | })
  208 | 
  209 | test("modals", async ({page})=>{
  210 | 
  211 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  212 |     //section 10
  213 |     await expect(page.locator("//h2[normalize-space()='Section 10: Modals']")).toBeVisible()
  214 |     //click on open module button
  215 |     await page.click("//button[@id='open-modal-btn']")
  216 |     //expect
  217 |     await expect(page.locator("//h3[normalize-space()='Practice Modal']")).toBeVisible()
  218 |     //click on close button
> 219 |     await page.click("//button[@id='modal-close-btn']")
      |                ^ Error: page.click: Test timeout of 30000ms exceeded.
  220 |     //click on open module button again
  221 |     await page.click("//button[@id='open-modal-btn']")
  222 |     //click cross button
  223 |     await page.click("//button[@id='modal-x']")
  224 | 
  225 | })
  226 | 
  227 | test("iframes", async({page})=>{
  228 | 
  229 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  230 |     //section 11
  231 |     await page.click("a[href='#section-11']")
  232 |     await expect(page.locator("//h2[normalize-space()='Section 11: iFrame']")).toBeVisible()
  233 |     const iframe = page.frameLocator("iframe[title='practice-iframe']")
  234 |     await iframe.locator("#iframe-input").fill("testing")
  235 |     await iframe.locator("#iframe-btn").click()
  236 |     await expect(iframe.locator("#iframe-result")).toHaveText("Iframe button clicked: testing")
  237 | 
  238 |     
  239 | 
  240 | })
  241 | test("shadow dom", async({page})=>{
  242 | 
  243 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  244 |     //sec 12
  245 |     await page.click("//span[normalize-space()='Shadow DOM']")
  246 |     //for shadow dom we cannot use xpath so we need to use css to locate element
  247 |     await page.fill("#shadow-input","testing")
  248 |     await page.click("#shadow-btn")
  249 | 
  250 | 
  251 | })
  252 | 
  253 | test("drag and drop",async({page})=>{
  254 | 
  255 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  256 |     await expect(page.locator("//span[normalize-space()='Drag & Drop']")).toBeVisible()
  257 |     const source = page.locator("//div[@id='drag-source']")
  258 |     const des= page.locator("//div[@id='drop-zone']")
  259 |     await source.dragTo(des)
  260 | })
  261 | 
  262 | test("hover and tool tip", async({page})=>{
  263 | 
  264 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  265 |     //hover mr
  266 |     await page.locator("//button[@id='hover-menu-trigger']").hover()
  267 |     //info on mouse tool tip
  268 |     await page.locator("//span[@id='tooltip-trigger']").hover()
  269 | 
  270 | })
  271 | 
  272 | test("file upload",async({page})=>{
  273 | 
  274 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  275 |     //file
  276 |     await page.locator("//span[normalize-space()='File Upload']").click()
  277 |     await page.locator("//input[@id='file-upload']").setInputFiles(
  278 |         path.resolve(process.cwd(), "tests", "Ranjith_QA_latest_v2.pdf")
  279 |     )
  280 |     await expect(page.locator("//*[text()='Ranjith_QA_latest_v2.pdf']")).toHaveText("Ranjith_QA_latest_v2.pdf")
  281 | })
  282 | 
  283 | test("download",async({page})=>{
  284 | 
  285 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  286 |     //click on download 
  287 |     await page.click("//span[normalize-space()='Download']")
  288 |     await page.click("//button[@id='download-btn']")
  289 |     //asert
  290 |     await expect(page.locator("//p[normalize-space()='Download triggered: practice.txt']")).toHaveText("Download triggered: practice.txt")
  291 |     
  292 | })
  293 | 
  294 | test("hidden element",async({page})=>{
  295 | 
  296 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  297 |     //click on download 
  298 |     await page.click("//span[normalize-space()='Hidden Elements']")
  299 |     await page.click("//button[@id='reveal-btn']")
  300 |     //asert
  301 |     await expect(page.locator("//p[normalize-space()='Previously hidden element is now visible!']")).toHaveText("Previously hidden element is now visible!")
  302 |     
  303 |     
  304 | })
  305 | 
  306 | test("tab switch", async ({ page }) => {
  307 | 
  308 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1");
  309 | 
  310 |     // Click Multiple Windows
  311 |     await page.click("//span[normalize-space()='Multiple Windows']");
  312 | 
  313 |     // Open and capture the new tab
  314 |     const [newPage] = await Promise.all([
  315 |         page.waitForEvent('popup'),
  316 |         page.click("//button[@id='open-window-btn']")
  317 |     ]);
  318 | 
  319 |     // Verify the new tab
```