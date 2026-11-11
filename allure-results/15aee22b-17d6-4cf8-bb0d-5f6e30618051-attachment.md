# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: playmain.spec.js >> dropdowns
- Location: tests\playmain.spec.js:102:6

# Error details

```
TypeError: page.locator(...).click(...).selectOption is not a function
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
                  - option "choose…"
                  - option "Red" [selected]
                  - option "Green"
                  - option "Blue"
                - paragraph [ref=e275]: "Selected: red"
              - generic [ref=e276]:
                - paragraph [ref=e277]: "Multi-select (Ctrl/Cmd + click):"
                - listbox "Multi select" [ref=e278]:
                  - option "Java" [selected] [ref=e279]
                  - option "Python" [selected] [ref=e280]
                  - option "JavaScript" [ref=e281]
                  - option "C#" [ref=e282]
                - paragraph [ref=e283]: "Selected: java, python"
              - generic [ref=e284]:
                - paragraph [ref=e285]: "Custom div dropdown:"
                - generic [ref=e286]:
                  - button "Custom dropdown toggle" [active] [ref=e287] [cursor=pointer]: Choose...
                  - list "Custom dropdown menu" [ref=e288]:
                    - listitem [ref=e289] [cursor=pointer]: Alpha
                    - listitem [ref=e290] [cursor=pointer]: Beta
                    - listitem [ref=e291] [cursor=pointer]: Gamma
                - paragraph [ref=e292]: "Selected: Choose..."
              - generic [ref=e293]:
                - paragraph [ref=e294]: "Select populated from state array:"
                - combobox "Dynamic options select" [ref=e295]:
                  - option "choose tool…" [selected]
                  - option "Selenium"
                  - option "Playwright"
                  - option "Cypress"
                  - option "Appium"
                - paragraph [ref=e296]: "Selected: none"
          - generic [ref=e297]:
            - 'heading "Section 5: Locator Practice" [level=2] [ref=e298]'
            - paragraph [ref=e299]: One element per common locator strategy plus a deeply nested tree for XPath axis practice.
            - generic [ref=e300]:
              - generic [ref=e301]:
                - paragraph [ref=e302]: "By id (#locator-by-id):"
                - text: Find me by id
              - generic [ref=e303]:
                - paragraph [ref=e304]: "By class (.locator-by-class):"
                - text: Find me by class
              - generic [ref=e305]:
                - paragraph [ref=e306]: "By name ([name=\"locator-name\"]):"
                - textbox "Locator by name" [ref=e307]:
                  - /placeholder: find by name attribute
              - generic [ref=e308]:
                - paragraph [ref=e309]: "By data-testid:"
                - text: Find me by data-testid
              - generic [ref=e310]:
                - paragraph [ref=e311]: "By aria-label:"
                - text: Find me by aria-label
              - generic [ref=e312]:
                - paragraph [ref=e313]: "By placeholder:"
                - textbox "Locator by placeholder" [ref=e314]:
                  - /placeholder: locator-by-placeholder
              - generic [ref=e315]:
                - paragraph [ref=e316]: "By exact text:"
                - text: ExactTextTarget
              - generic [ref=e317]:
                - paragraph [ref=e318]: "By partial text:"
                - text: This contains PartialMatch inside it
              - generic [ref=e319]:
                - paragraph [ref=e320]: "CSS-only target (data-css attribute):"
                - text: Reachable only via [data-css='css-only-target']
              - generic [ref=e321]:
                - paragraph [ref=e322]: "Deeply nested structure for XPath axes:"
                - generic [ref=e323]:
                  - text: grandparent
                  - generic [ref=e324]:
                    - text: parent
                    - generic [ref=e325]: child 1 (sibling)
                    - generic [ref=e326]: child 2leaf node
          - generic [ref=e327]:
            - 'heading "Section 6: Dynamic Content" [level=2] [ref=e328]'
            - paragraph [ref=e329]: Practise waiting for elements to appear/disappear, text changes, a counter, and dynamically injected content.
            - generic [ref=e330]:
              - paragraph [ref=e331]: I appeared after 2 seconds
              - button "Disappear button" [ref=e332] [cursor=pointer]: Click to make me disappear
              - generic [ref=e333]:
                - button "Change text button" [ref=e334] [cursor=pointer]: Change Text
                - paragraph [ref=e335]: Original text
              - generic [ref=e336]:
                - button "Increment counter" [ref=e337] [cursor=pointer]: Increment
                - paragraph [ref=e338]: "Counter: 0"
              - generic [ref=e339]:
                - button "Load content button" [ref=e340] [cursor=pointer]: Load Content
                - list
          - generic [ref=e341]:
            - 'heading "Section 7: Waits & Synchronisation" [level=2] [ref=e342]'
            - paragraph [ref=e343]: "Practise explicit waits: a spinner that becomes Loaded, delayed text, an animated progress bar, and a delayed AJAX response."
            - generic [ref=e344]:
              - paragraph [ref=e345]: Loaded
              - paragraph [ref=e346]: Delayed text appeared
              - generic [ref=e347]:
                - generic "Progress bar" [ref=e348]
                - paragraph [ref=e350]: 100%
              - generic [ref=e351]:
                - button "AJAX button" [ref=e352] [cursor=pointer]: Send AJAX
                - paragraph [ref=e353]: No request sent
          - generic [ref=e354]:
            - 'heading "Section 8: Table Automation" [level=2] [ref=e355]'
            - paragraph [ref=e356]: Practise reading rows, sorting by name, filtering with search, and paginating (page size 3).
            - generic [ref=e357]:
              - generic [ref=e358]:
                - textbox "Table search" [ref=e359]:
                  - /placeholder: Filter by name
                - button "Sort by name" [ref=e360] [cursor=pointer]: Sort Name (asc)
              - table [ref=e361]:
                - rowgroup [ref=e362]:
                  - row "Name Department Role Salary" [ref=e363]:
                    - columnheader "Name" [ref=e364]
                    - columnheader "Department" [ref=e365]
                    - columnheader "Role" [ref=e366]
                    - columnheader "Salary" [ref=e367]
                - rowgroup [ref=e368]:
                  - row "Anita QA SDET 12,00,000" [ref=e369]:
                    - cell "Anita" [ref=e370]
                    - cell "QA" [ref=e371]
                    - cell "SDET" [ref=e372]
                    - cell "12,00,000" [ref=e373]
                  - row "Bharath Engineering Backend 15,00,000" [ref=e374]:
                    - cell "Bharath" [ref=e375]
                    - cell "Engineering" [ref=e376]
                    - cell "Backend" [ref=e377]
                    - cell "15,00,000" [ref=e378]
                  - row "Chitra QA Lead 18,00,000" [ref=e379]:
                    - cell "Chitra" [ref=e380]
                    - cell "QA" [ref=e381]
                    - cell "Lead" [ref=e382]
                    - cell "18,00,000" [ref=e383]
              - generic [ref=e384]:
                - button "Previous page" [disabled] [ref=e385]: Prev
                - generic [ref=e386]: Page 1 of 3
                - button "Next page" [ref=e387] [cursor=pointer]: Next
          - generic [ref=e388]:
            - 'heading "Section 9: Alerts" [level=2] [ref=e389]'
            - paragraph [ref=e390]: "Practise handling native JS dialogs: alert, confirm and prompt."
            - generic [ref=e391]:
              - generic [ref=e392]:
                - button "Show alert" [ref=e393] [cursor=pointer]: Show Alert
                - button "Show confirm" [ref=e394] [cursor=pointer]: Show Confirm
                - button "Show prompt" [ref=e395] [cursor=pointer]: Show Prompt
              - paragraph [ref=e396]: No interaction yet
          - generic [ref=e397]:
            - 'heading "Section 10: Modals" [level=2] [ref=e398]'
            - paragraph [ref=e399]: Practise opening a modal, closing via the X or close button, and closing by clicking the overlay.
            - button "Open modal" [ref=e401] [cursor=pointer]: Open Modal
          - generic [ref=e402]:
            - 'heading "Section 11: iFrame" [level=2] [ref=e403]'
            - paragraph [ref=e404]: Practise switching into an iframe context before interacting with the form inside it.
            - iframe [ref=e406]:
              - generic [active] [ref=f1e1]:
                - text: Inside iframe
                - textbox "Inside iframe" [ref=f1e2]:
                  - /placeholder: type in iframe
                - button "Submit" [ref=f1e3]
                - paragraph
          - generic [ref=e407]:
            - 'heading "Section 12: Shadow DOM" [level=2] [ref=e408]'
            - paragraph [ref=e409]: "Practise piercing a shadow root: the input and button live inside a custom element's shadow DOM."
            - generic [ref=e412]:
              - generic [ref=e413]: Shadow DOM input
              - textbox "Shadow DOM input" [ref=e414]:
                - /placeholder: type inside shadow root
              - button "Shadow Submit" [ref=e415] [cursor=pointer]
              - paragraph
          - generic [ref=e416]:
            - 'heading "Section 13: Drag & Drop" [level=2] [ref=e417]'
            - paragraph [ref=e418]: "Practise native HTML5 drag and drop: drag the source onto the drop zone."
            - generic [ref=e419]:
              - generic "Draggable item" [ref=e420]: Drag me
              - generic "Drop zone" [ref=e421]: Drop here
            - paragraph [ref=e422]: Nothing dropped
          - generic [ref=e423]:
            - 'heading "Section 14: Hover Menu" [level=2] [ref=e424]'
            - paragraph [ref=e425]: Practise hovering a menu item to reveal a submenu (Actions class hover/move-to-element).
            - button "Hover menu trigger" [ref=e428] [cursor=pointer]: Hover me
          - generic [ref=e429]:
            - 'heading "Section 15: Tooltip" [level=2] [ref=e430]'
            - paragraph [ref=e431]: Practise triggering and reading a tooltip that appears on hover.
            - generic [ref=e433]: Hover for tooltip
          - generic [ref=e434]:
            - 'heading "Section 16: File Upload" [level=2] [ref=e435]'
            - paragraph [ref=e436]: Practise uploading a file and verifying the selected file name appears.
            - generic [ref=e437]:
              - button "File upload" [ref=e438]
              - paragraph [ref=e439]: No file selected
          - generic [ref=e440]:
            - 'heading "Section 17: Download" [level=2] [ref=e441]'
            - paragraph [ref=e442]: Practise triggering a file download (practice.txt) and asserting on the downloaded file.
            - generic [ref=e443]:
              - button "Download file" [ref=e444] [cursor=pointer]: Download practice.txt
              - paragraph [ref=e445]: Not downloaded
          - generic [ref=e446]:
            - 'heading "Section 18: Hidden Elements" [level=2] [ref=e447]'
            - paragraph [ref=e448]: Practise locating elements that are in the DOM but hidden via CSS, and revealing hidden content.
            - generic [ref=e449]:
              - paragraph [ref=e450]: (There is a button above hidden with display:none, present in the DOM.)
              - button "Reveal hidden element" [ref=e451] [cursor=pointer]: Reveal Hidden Element
          - generic [ref=e452]:
            - 'heading "Section 19: Scroll Testing" [level=2] [ref=e453]'
            - paragraph [ref=e454]: Practise scrolling a far-away element into view before asserting on it.
            - generic [ref=e455]:
              - generic [ref=e456]: Tall spacer. Scroll down to reach the target at the bottom.
              - paragraph [ref=e457]: You scrolled to me
          - generic [ref=e458]:
            - 'heading "Section 20: Multiple Windows" [level=2] [ref=e459]'
            - paragraph [ref=e460]: Practise switching between window/tab handles after opening a new one.
            - generic [ref=e461]:
              - button "Open new window" [ref=e462] [cursor=pointer]: Open New Tab
              - paragraph [ref=e463]: No window opened
          - generic [ref=e464]:
            - 'heading "Section 21: Authentication Simulation" [level=2] [ref=e465]'
            - paragraph [ref=e466]:
              - text: "Practise a login flow. Demo credentials: username"
              - strong [ref=e467]: admin
              - text: ", password"
              - strong [ref=e468]: admin123
              - text: .
            - form "Auth form" [ref=e470]:
              - textbox "Auth username" [ref=e471]:
                - /placeholder: Username
              - textbox "Auth password" [ref=e472]:
                - /placeholder: Password
              - button "Login" [ref=e473] [cursor=pointer]
          - generic [ref=e474]:
            - 'heading "Section 22: Stale Element Simulation" [level=2] [ref=e475]'
            - paragraph [ref=e476]: "Practise StaleElementReferenceException: the target node is replaced (new key), so a previously located reference is no longer attached."
            - generic [ref=e477]:
              - paragraph [ref=e478]: "Stale target instance #0"
              - button "Refresh stale element" [ref=e479] [cursor=pointer]: Replace Element
          - generic [ref=e480]:
            - 'heading "Section 23: Dynamic List" [level=2] [ref=e481]'
            - paragraph [ref=e482]: Practise adding and removing items and asserting on the changing list length.
            - generic [ref=e483]:
              - generic [ref=e484]:
                - textbox "List item input" [ref=e485]:
                  - /placeholder: New item
                - button "Add list item" [ref=e486] [cursor=pointer]: Add
              - list [ref=e487]:
                - listitem [ref=e488]:
                  - generic [ref=e489]: First item
                  - button "Remove First item" [ref=e490] [cursor=pointer]: Remove
                - listitem [ref=e491]:
                  - generic [ref=e492]: Second item
                  - button "Remove Second item" [ref=e493] [cursor=pointer]: Remove
          - generic [ref=e494]:
            - 'heading "Section 24: Network Delay Simulation" [level=2] [ref=e495]'
            - paragraph [ref=e496]: Practise waiting through a simulated network delay before the response text appears.
            - generic [ref=e497]:
              - button "Trigger network call" [ref=e498] [cursor=pointer]: Fetch with Delay
              - paragraph [ref=e499]: Idle
          - generic [ref=e500]:
            - 'heading "Section 25: Random Fail (Flaky) Elements" [level=2] [ref=e501]'
            - paragraph [ref=e502]: "Practise handling flaky outcomes: this button passes or fails roughly 50/50 each run."
            - generic [ref=e503]:
              - button "Flaky button" [ref=e504] [cursor=pointer]: Run Flaky Action
              - paragraph [ref=e505]: Not run yet
          - generic [ref=e506]:
            - 'heading "Section 26: Keyboard Actions" [level=2] [ref=e507]'
            - paragraph [ref=e508]: "Practise sending keys: type here and watch the last key; Arrow Up/Down change the counter. Try Enter, Tab and arrows."
            - generic [ref=e509]:
              - textbox "Keyboard input" [ref=e510]:
                - /placeholder: Press any key
              - paragraph [ref=e511]: "Last key: None"
              - paragraph [ref=e512]: "Arrow counter: 0"
          - generic [ref=e513]:
            - 'heading "Section 27: Slider" [level=2] [ref=e514]'
            - paragraph [ref=e515]: Practise moving a range slider and reading its live value.
            - generic [ref=e516]:
              - slider "Slider" [ref=e517]: "50"
              - paragraph [ref=e518]: "Value: 50"
          - generic [ref=e519]:
            - 'heading "Section 28: Date Picker" [level=2] [ref=e520]'
            - paragraph [ref=e521]: Practise selecting a date and asserting the echoed value.
            - generic [ref=e522]:
              - textbox "Date picker" [ref=e523]
              - paragraph [ref=e524]: "Chosen date: none"
          - generic [ref=e525]:
            - 'heading "Section 29: Resizable Element" [level=2] [ref=e526]'
            - paragraph [ref=e527]: Practise resizing an element by dragging its bottom-right handle.
            - generic "Resizable box" [ref=e529]: Drag my bottom-right corner to resize me.
          - generic [ref=e530]:
            - 'heading "Section 30: Complex DOM Structure" [level=2] [ref=e531]'
            - paragraph [ref=e532]: Practise advanced XPath axes and CSS combinators on a deeply nested, multi-sibling tree.
            - generic [ref=e534]:
              - generic [ref=e535]: grandparent
              - article [ref=e536]:
                - generic [ref=e537]: parent 1
                - generic [ref=e538]: child 1aleaf 1a
                - generic [ref=e539]: child 1bleaf 1b
              - article [ref=e540]:
                - generic [ref=e541]: parent 2 (sibling)
                - list [ref=e542]:
                  - listitem [ref=e543]: list leaf 1
                  - listitem [ref=e544]: list leaf 2
                  - listitem [ref=e545]: list leaf 3
      - generic [ref=e546]:
        - heading "You can automate it. Can you ace the interview about it?" [level=2] [ref=e547]
        - paragraph [ref=e548]: Every element here maps to a question you'll be asked. My kits give you the concept, the exact way to phrase the answer, quizzes and a final mock, for Selenium, Playwright, Python and more.
        - generic [ref=e549]:
          - link "Free interview Q&A" [ref=e550] [cursor=pointer]:
            - /url: /interview-questions
          - link "Get the kits →" [ref=e551] [cursor=pointer]:
            - /url: /products
          - link "Build a bundle & save" [ref=e552] [cursor=pointer]:
            - /url: /build-your-bundle
      - generic [ref=e553]:
        - heading "Want my free interview resources too?" [level=2] [ref=e554]
        - paragraph [ref=e555]: Roadmaps, the XPath/CSS cheat sheet, and new free Q&A drops, straight to your inbox.
        - generic [ref=e557]:
          - textbox "Your name" [ref=e558]
          - textbox "Email address" [ref=e559]
          - button "Send me free prep" [ref=e560] [cursor=pointer]
  - contentinfo [ref=e561]:
    - generic [ref=e564]:
      - paragraph [ref=e565]: Free QA resources, straight to your inbox
      - paragraph [ref=e566]: Cheat sheets, AI prompts, roadmaps & interview tips as they drop. Check all folders so nothing gets missed.
      - generic [ref=e568]:
        - textbox "Your name" [ref=e569]
        - textbox "Email address" [ref=e570]
        - button "Get free resources" [ref=e571] [cursor=pointer]
    - generic [ref=e572]:
      - generic [ref=e573]:
        - generic [ref=e574]:
          - paragraph [ref=e575]: Kits
          - list [ref=e576]:
            - listitem [ref=e577]:
              - link "All kits" [ref=e578] [cursor=pointer]:
                - /url: /products
            - listitem [ref=e579]:
              - link "Robot Framework kit" [ref=e580] [cursor=pointer]:
                - /url: /robot-framework
            - listitem [ref=e581]:
              - link "Coding kits" [ref=e582] [cursor=pointer]:
                - /url: /codingkits
            - listitem [ref=e583]:
              - link "Build a bundle" [ref=e584] [cursor=pointer]:
                - /url: /build-your-bundle
            - listitem [ref=e585]:
              - link "QA Pro" [ref=e586] [cursor=pointer]:
                - /url: /pro
        - generic [ref=e587]:
          - paragraph [ref=e588]: Practice
          - list [ref=e589]:
            - listitem [ref=e590]:
              - link "Interview questions" [ref=e591] [cursor=pointer]:
                - /url: /interview-questions
            - listitem [ref=e592]:
              - link "API testing practice" [ref=e593] [cursor=pointer]:
                - /url: /api-testing-practice
            - listitem [ref=e594]:
              - link "Practice hub" [ref=e595] [cursor=pointer]:
                - /url: /practice
            - listitem [ref=e596]:
              - link "Coding challenge" [ref=e597] [cursor=pointer]:
                - /url: /challenge
            - listitem [ref=e598]:
              - link "Manual testing" [ref=e599] [cursor=pointer]:
                - /url: /manual-testing
        - generic [ref=e600]:
          - paragraph [ref=e601]: Learn free
          - list [ref=e602]:
            - listitem [ref=e603]:
              - link "Roadmaps" [ref=e604] [cursor=pointer]:
                - /url: /roadmaps
            - listitem [ref=e605]:
              - link "AI for QA" [ref=e606] [cursor=pointer]:
                - /url: /ai-for-qa
            - listitem [ref=e607]:
              - link "Free resources" [ref=e608] [cursor=pointer]:
                - /url: /resources
            - listitem [ref=e609]:
              - link "AI prompts" [ref=e610] [cursor=pointer]:
                - /url: /prompts
            - listitem [ref=e611]:
              - link "Upskilling calendar" [ref=e612] [cursor=pointer]:
                - /url: /qa-upskilling-calendar
        - generic [ref=e613]:
          - paragraph [ref=e614]: Tools
          - list [ref=e615]:
            - listitem [ref=e616]:
              - link "Profile optimizer" [ref=e617] [cursor=pointer]:
                - /url: /optimizeprofile
            - listitem [ref=e618]:
              - link "LinkedIn review" [ref=e619] [cursor=pointer]:
                - /url: /linkedin-review
            - listitem [ref=e620]:
              - link "Severity vs Priority" [ref=e621] [cursor=pointer]:
                - /url: /severity-vs-priority
            - listitem [ref=e622]:
              - link "XPath / CSS cheatsheet" [ref=e623] [cursor=pointer]:
                - /url: /xpath-css-cheatsheet
        - generic [ref=e624]:
          - paragraph [ref=e625]: More
          - list [ref=e626]:
            - listitem [ref=e627]:
              - link "Access your purchase" [ref=e628] [cursor=pointer]:
                - /url: /account?tab=purchases
            - listitem [ref=e629]:
              - link "Email me my links" [ref=e630] [cursor=pointer]:
                - /url: /download
            - listitem [ref=e631]:
              - link "About" [ref=e632] [cursor=pointer]:
                - /url: /about
            - listitem [ref=e633]:
              - link "Community" [ref=e634] [cursor=pointer]:
                - /url: /community
            - listitem [ref=e635]:
              - link "YouTube" [ref=e636] [cursor=pointer]:
                - /url: /youtube
            - listitem [ref=e637]:
              - link "Instagram" [ref=e638] [cursor=pointer]:
                - /url: https://instagram.com/sreenidhirajakrishnan
      - paragraph [ref=e639]: Helping QA engineers crack interviews and build careers.
    - generic [ref=e640]:
      - generic [ref=e641]: © 2026 Sreenidhi Rajakrishnan. All rights reserved.
      - generic [ref=e642]:
        - link "Privacy" [ref=e643] [cursor=pointer]:
          - /url: /privacy
        - link "Terms" [ref=e644] [cursor=pointer]:
          - /url: /terms
  - alert [ref=e645]
  - status:
    - link "Shop the interview success kits":
      - /url: /products
      - generic: 🎉
      - generic:
        - paragraph: Saipradeep K. purchased Start Here Guide, Playwright JavaScript + 15 other kits
        - paragraph: ✅ Verified purchase · 40 minutes ago
        - paragraph: Shop the kits →
      - button "Dismiss":
        - img
```

# Test source

```ts
  17  |     await page.getByPlaceholder("Enter phone").fill("7854961235")
  18  |     //text area
  19  |     await page.fill("//textarea[@id='textarea-input']","testing playwright")
  20  |     //not submited text is visible
  21  |     await expect(page.locator("//p[normalize-space()='Not submitted']")).toBeVisible()
  22  |     //submit button
  23  |     await page.getByRole("button", { name: "Submit form", exact: true }).click()
  24  |     //after submit 
  25  |     await expect(page.locator("//p[normalize-space()='Form submitted successfully']")).toBeVisible()
  26  |     //reset
  27  |     await page.locator("//button[@id='form-reset']").click()
  28  |     //reset text
  29  |     await expect(page.locator("//p[normalize-space()='Form was reset']")).toBeVisible()
  30  | 
  31  | })
  32  | 
  33  | test("button", async({page})=>{
  34  | 
  35  |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  36  |     //section 2
  37  |     await expect(page.locator("//h2[normalize-space()='Section 2: Button Interactions']")).toBeVisible()
  38  |     //no click
  39  |     await expect(page.locator("//p[normalize-space()='No click yet']")).toBeVisible()
  40  |     //single click
  41  |     await page.locator("//button[@id='single-click-btn']").click()
  42  |     //singlr clicked text
  43  |     await expect(page.locator("//p[normalize-space()='Single clicked!']")).toBeVisible()
  44  |     //no db click
  45  |     await expect(page.locator("//p[normalize-space()='Not double-clicked']")).toBeVisible()
  46  |     //db click
  47  |     await page.locator("//button[@id='double-click-btn']").dblclick()
  48  |     //db clicked text
  49  |     await expect(page.locator("//p[normalize-space()='Double clicked!']")).toBeVisible()
  50  |     //no right click
  51  |     await expect(page.locator("//p[normalize-space()='Not right-clicked']")).toBeVisible()
  52  |     //right click
  53  |     await page.locator("//button[@id='right-click-btn']").click({button:'right'})
  54  |     //right clicked text
  55  |     await expect(page.locator("//p[normalize-space()='Right click captured (context menu blocked)']")).toBeVisible()
  56  |     //always btn visible
  57  |     await expect(page.locator("//button[@id='disabled-btn']")).toBeVisible()
  58  |     //start 3 sec btn
  59  |     await page.locator("//button[@id='start-delay-btn']").click()
  60  |     //enable after 3 sec
  61  |     await expect(page.locator("//button[@id='delayed-enable-btn']")).toBeVisible()
  62  |     // now enabled vis
  63  |     await expect(page.locator("//*[text()='Now Enabled']")).toBeVisible()
  64  |     //click on now
  65  |     await page.locator("//*[text()='Now Enabled']").click()
  66  |     //org lable
  67  |     await page.locator("//button[@id='relabel-btn']").click()
  68  |     //org lable to clicked lable
  69  |     await page.locator("//*[text()='Clicked Label']").click()
  70  |     //back to org
  71  |     await expect(page.locator("//button[@id='relabel-btn']")).toBeVisible()
  72  | })
  73  | 
  74  | test("checkbox/radio", async({page})=>{
  75  | 
  76  |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  77  |     //start parc button
  78  |     await page.locator("//a[contains(text(),'Start practising ↓')]").click()
  79  |     //section 3
  80  |     await expect(page.locator("//h2[normalize-space()='Section 3: Checkboxes & Radio Buttons']")).toBeVisible()
  81  |     //if checked , uncheck all the options
  82  |     await page.locator("//input[@id='select-all']").uncheck()
  83  |     //check option a
  84  |     await page.locator("//input[@id='check-a']").check()
  85  |     //option c
  86  |     await page.locator("//input[@id='check-c']").check()
  87  |     // select all
  88  |     await page.locator("//input[@id='select-all']").check()
  89  |     //uncheck all
  90  |     await page.locator("//input[@id='select-all']").uncheck()
  91  | 
  92  |     //radio is not selected
  93  |     await expect(page.locator("//p[@data-testid='radio-result']")).toBeVisible()
  94  |     //choce 1
  95  |     await page.locator("//input[@id='radio-1']").check()
  96  |     // check to see hidden text
  97  |     await page.getByTestId("reveal-checkbox").check()
  98  |     //
  99  |     await expect(page.locator("//p[normalize-space()='Hidden text is now visible!']")).toBeVisible()
  100 | })
  101 | 
  102 | test.only("dropdowns", async({page})=>{
  103 |  
  104 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  105 |     //start parc button
  106 |     await page.locator("//a[contains(text(),'Start practising ↓')]").click()
  107 |     await page.locator("//main//li[4]//a[1]").click()
  108 |     //section 4
  109 |     await expect(page.locator("//h2[normalize-space()='Section 4: Dropdowns']")).toBeVisible()
  110 |     //selected none
  111 |     await expect(page.locator("//p[@data-testid='standard-select-result']")).toHaveText("Selected: none")
  112 |     //standard select
  113 |     await page.locator("//select[@id='standard-select']").selectOption("Red")
  114 |     // multi-select
  115 |     await page.locator("//select[@id='multi-select']").selectOption(["java", "python"])
  116 |     //cust
> 117 |     await page.locator("//button[@id='custom-dropdown-toggle']").click().selectOption("Alpha")
      |                                                                          ^ TypeError: page.locator(...).click(...).selectOption is not a function
  118 |     //await page.getByRole("listitem", { name: "Alpha" }).click()
  119 |     //dynamic
  120 |     await page.locator("//select[@id='dynamic-select']").selectOption("Playwright")
  121 |      
  122 | 
  123 | })
```