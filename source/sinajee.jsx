// sinajee
// Sinajee dashboard (The Wall): its own file, built to its own JS file (Sinajee-date-vN.js) that the core loads when the Sinajee item of the hamburger menu is opened. Only the developer sees it. It holds its own top bar and its own task cards (Today's Focus and the task card), copied from the core, so nothing here changes any other dashboard and nothing in the core changes this one. The menu bar still comes from the core.
import { useState, useEffect, useRef, Fragment } from "react";
import SJN_CSS from "./Sinajee.css";
import { jsx, jsxs, CID, RSV, lbdTodoNextDue, PREVIEW_BYPASS_AUTH, SIGNED_IN_AS, workerApi, profileApi, todayISO, nowStamp, parseISO, addDays, isoKeyOf, publicHolidayName, nextBusinessDay, fmtDMY, useCheckHold, useLbdUpdateWaiting, useLbdUpdatesOpen, lbdUpdSet, lbdDashVersion, LbdMenuBar, LbdUpdatesSlot, iconLibrary, iconLibraryNames, lbdSubhead, sxIcon, heading, lbdLeftColumn, lbdPage, LbdSignOutButton, lbdDialog, lbdChevron, lbdDateTile, fmtStamp, pickFile, mxLoadImg, getApiToken, polFetch, FLEET_API_URL, APP_VERSION, accessApi, mailApi, leaveApi, timesheetApi, arofloApi, launchStatus, launchLockRequests, useXeroStaff, staffShown, viewAsTierFor, startViewAs } from "./sinajee-Core.jsx";


// =====================================================================
// ICONS: every icon Sinajee uses lives in this one section, nothing else in this file draws or imports an icon.
// =====================================================================
// Library icons: asked for by name from the shared icon library.
const I_Dash = iconLibrary("LayoutDashboard"), I_Reservoir = iconLibrary("Reservoir Business Logo");
const I_Check = iconLibrary("Check"), I_Plus = iconLibrary("Plus"), I_CalendarDays = iconLibrary("CalendarDays"), I_Archive = iconLibrary("Archive"), I_Filter = iconLibrary("Funnel"), I_PencilLine = iconLibrary("PencilLine"), I_Tasks = iconLibrary("Tasks");
const I_SinajeeLogo = iconLibrary("Sinajee");
const I_Refresh = iconLibrary("RefreshCw"), I_Close = iconLibrary("X");

// Custom icons: logos Sinajee draws itself, stored here (not in the shared icon library). Path data first, then one component per logo.
const CLOUDFLARE_DARK = "M25.7 161.2C24.4 154.5 29.0 142.2 35.2 136.3C39.0 132.6 45.8 129.4 51.5 128.5C55.5 127.8 55.5 127.8 55.6 122.2C55.7 113.4 59.9 106.5 67.7 102.6C72.1 100.4 81.6 100.5 86.3 102.9C90.0 104.8 90.0 104.8 92.3 99.6C109.3 62.9 162.7 63.0 179.7 99.7C183.6 108.0 183.6 110.8 180.2 118.6C176.2 127.6 171.8 132.7 165.6 135.6C160.6 137.8 159.4 137.9 121.2 138.6C91.7 139.1 81.7 139.6 80.9 140.6C80.2 141.5 80.3 142.1 81.2 142.6C81.9 143.1 98.9 143.6 119.0 143.8C139.3 143.9 157.1 144.5 159.2 145.0C166.0 146.9 168.6 153.1 165.9 160.9C164.8 164.0 164.8 164.0 95.5 164.0C26.2 164.0 26.2 164.0 25.7 161.2Z";
const CLOUDFLARE_LIGHT = "M171.0 163.0C171.0 159.1 179.1 149.1 184.5 146.2C186.3 145.3 192.5 144.2 199.5 143.6C209.0 142.7 211.5 142.2 211.5 141.0C211.5 139.8 209.4 139.3 201.7 138.7C185.2 137.5 182.4 134.4 185.3 120.7C186.3 116.3 187.2 112.4 187.5 112.1C188.7 111.0 203.4 113.9 208.4 116.4C223.4 123.7 232.9 141.8 230.4 158.0C229.5 163.5 229.5 163.5 200.2 163.8C180.1 163.9 171.0 163.7 171.0 163.0ZM98.2 143.3C102.0 143.1 108.0 143.1 111.8 143.3C115.5 143.5 112.4 143.6 105.0 143.6C97.6 143.6 94.5 143.5 98.2 143.3ZM136.2 138.3C140.0 138.1 146.0 138.1 149.8 138.3C153.5 138.5 150.4 138.6 143.0 138.6C135.6 138.6 132.5 138.5 136.2 138.3Z";
const GITHUB_PATH = "M160.5 455.1C104.5 433.1 61.6 393.7 36.1 340.9C19.9 307.3 13.6 279.4 13.5 241.0C13.5 215.7 14.8 204.5 20.5 182.5C38.9 110.8 92.4 51.5 162.0 25.7C204.4 10.0 255.1 7.7 298.5 19.6C354.3 34.9 401.3 69.9 432.5 119.5C449.2 145.9 460.4 177.8 465.2 212.5C466.8 224.1 466.8 256.7 465.1 269.0C453.9 353.0 400.4 422.4 323.2 453.4C309.2 459.0 304.6 459.4 299.8 455.1C296.5 452.2 296.5 452.2 296.0 409.8C295.5 368.8 295.4 367.3 293.2 361.0C290.8 354.4 286.1 346.2 283.4 344.0C280.9 341.9 281.8 341.4 291.1 340.1C324.8 335.3 352.0 320.9 366.1 300.3C382.4 276.6 389.2 233.8 381.5 203.5C379.3 194.8 372.0 180.4 366.5 173.5C361.7 167.6 361.7 167.6 363.4 161.1C365.8 152.1 366.5 138.9 365.1 129.0C363.7 119.5 360.3 107.8 358.6 106.8C352.6 102.8 323.6 112.8 303.9 125.5C296.8 130.1 296.8 130.1 288.1 128.1C258.0 121.1 219.9 121.3 189.9 128.6C183.3 130.2 183.3 130.2 175.9 125.4C158.4 114.2 139.7 106.9 128.0 106.6C121.5 106.5 121.5 106.5 119.8 110.0C114.2 121.5 112.7 144.9 116.5 160.5C118.2 167.6 118.2 167.6 113.1 174.4C97.4 195.1 92.2 221.0 97.1 254.0C104.3 302.9 132.5 330.6 183.9 339.4C189.1 340.3 194.4 341.0 195.7 341.0C198.7 341.0 198.6 341.5 194.9 345.8C190.8 350.5 187.2 358.3 185.6 366.2C184.4 372.5 184.4 372.5 177.4 375.0C167.8 378.4 150.3 378.6 142.0 375.2C133.2 371.7 122.4 361.5 117.7 352.4C114.8 346.8 104.6 337.4 97.7 334.0C87.2 328.9 74.2 328.9 73.2 334.1C72.8 336.2 77.0 340.4 84.8 345.9C92.8 351.5 99.8 360.8 104.9 372.5C113.6 392.0 124.8 401.5 144.2 405.6C151.3 407.2 168.6 407.0 179.1 405.4C182.7 404.8 182.7 404.8 183.4 426.3C184.2 449.7 183.7 453.0 178.9 456.4C175.5 458.8 168.5 458.3 160.5 455.1Z";
const REDBARK_PATH = "M4.0 153.5L4.0 3.9L106.8 4.3C218.1 4.7 212.4 4.4 230.0 10.2C259.5 19.8 287.1 46.8 297.2 76.0C308.3 108.1 303.5 145.2 284.7 173.0C276.6 185.0 262.7 198.3 251.1 205.1L245.0 208.7L251.6 212.6C263.6 219.6 277.4 232.7 285.7 245.0C295.5 259.4 303.0 282.6 303.0 298.1C303.0 303.1 303.0 303.1 291.2 302.8C279.5 302.5 279.5 302.5 278.8 295.0C275.7 261.1 251.7 233.2 217.0 223.3C212.9 222.1 203.9 221.5 181.0 221.0C149.0 220.2 143.9 219.5 134.5 214.8C113.1 204.0 100.7 184.2 100.9 161.0C101.0 137.2 113.2 117.5 134.6 106.7C143.4 102.2 152.6 101.0 176.7 101.0C196.5 101.0 198.8 101.2 201.7 103.0C207.3 106.4 208.9 113.0 205.5 118.8C202.2 124.3 201.4 124.4 175.0 125.0C155.2 125.5 149.8 125.9 146.8 127.2C123.4 137.6 116.9 166.3 133.7 185.0C143.7 196.2 148.4 197.3 182.1 196.8C205.2 196.4 209.5 196.0 216.5 194.1C257.3 183.0 283.6 145.0 279.0 104.0C275.6 74.1 258.9 50.0 232.5 36.9C214.2 27.8 217.1 28.0 115.8 28.0L28.0 28.0L28.0 165.5L28.0 303.0L16.0 303.0L4.0 303.0L4.0 153.5ZM52.0 231.6C52.0 189.4 52.4 156.1 53.0 150.1C57.7 104.8 89.2 67.7 133.6 55.3C143.4 52.5 143.7 52.5 175.0 52.5C211.7 52.5 215.0 53.1 228.4 62.1C245.7 73.6 255.0 90.8 255.1 111.5C255.2 122.7 253.9 128.2 248.7 139.0C241.3 154.3 226.1 166.6 209.9 170.5C205.1 171.6 197.3 172.0 179.3 172.0C155.1 172.0 155.1 172.0 151.6 168.6C147.5 164.8 146.8 160.2 149.5 155.0C152.4 149.3 153.7 149.0 174.5 149.0C184.9 149.0 196.4 148.5 199.9 148.0C223.6 144.6 237.6 120.9 229.0 98.5C225.8 90.3 216.7 81.1 208.5 77.9C202.8 75.6 201.3 75.5 178.0 75.5C161.9 75.5 151.1 75.9 146.5 76.8C92.5 87.0 62.1 142.0 82.5 192.7C92.5 217.5 113.6 236.1 139.5 243.1C146.5 245.0 151.3 245.4 178.5 246.0C204.4 246.5 210.3 247.0 214.5 248.4C237.2 256.5 252.6 274.7 254.9 296.2C255.6 303.0 255.6 303.0 243.8 303.0C232.0 303.0 232.0 303.0 231.5 300.2C229.1 288.8 224.5 280.8 217.3 275.9C209.6 270.5 206.6 270.0 184.6 270.0C148.6 270.0 133.2 267.5 115.1 258.9C103.0 253.2 93.7 246.7 84.3 237.4L76.0 229.2L76.0 266.1L76.0 303.0L64.0 303.0L52.0 303.0L52.0 231.6Z";
const AROFLO_PATH = "M84.1 425.8C85.3 423.6 105.2 390.7 140.4 332.6C150.7 315.6 169.2 285.4 181.4 265.6C193.7 245.7 211.5 216.2 221.0 200.0C230.6 183.8 245.3 159.0 253.8 145.0C262.3 131.0 274.0 111.6 279.8 102.0C285.6 92.4 290.9 84.2 291.4 83.8C292.0 83.3 302.9 83.1 315.5 83.3L338.5 83.5L341.6 95.5C343.3 102.1 347.3 117.2 350.5 129.0C353.6 140.8 358.4 158.8 361.0 169.0C363.7 179.2 367.7 194.5 370.0 203.0C372.3 211.5 376.5 227.7 379.5 239.0C384.7 258.9 386.8 266.6 400.4 318.0C403.9 331.5 410.8 357.8 415.5 376.5C420.3 395.2 425.2 414.4 426.5 419.3L428.9 428.0L395.8 427.8L362.7 427.5L356.0 401.5C347.1 367.1 343.0 352.6 341.8 351.9C341.2 351.5 328.1 351.3 312.6 351.5C297.2 351.6 266.5 351.8 244.5 351.8L204.5 352.0L188.3 378.8C179.4 393.5 169.1 410.6 165.3 416.7L158.5 428.0L120.7 428.0C82.9 428.0 82.9 428.0 84.1 425.8ZM325.9 292.5C326.1 292.2 325.7 290.1 325.1 287.8C324.5 285.4 323.8 282.8 323.6 282.0C322.7 278.6 307.5 221.4 304.1 208.7L300.4 194.9L289.9 211.9C284.2 221.3 277.2 232.6 274.5 237.0C271.8 241.4 267.0 248.9 264.0 253.7C252.5 272.3 247.8 279.0 246.4 279.0C245.0 279.0 198.2 290.2 193.0 291.7C191.6 292.2 204.2 292.7 221.0 293.0C252.3 293.5 325.2 293.1 325.9 292.5Z";
const XERO_PATH = "M477.3 293.0 L471.3 296.0 L467.0 300.3 L465.0 304.3 L465.0 306.3 L464.0 307.3 L464.0 312.3 L465.0 313.3 L465.0 316.3 L468.0 320.3 L468.0 321.3 L473.3 325.7 L475.3 325.7 L476.3 326.7 L486.3 326.7 L492.3 323.7 L496.7 318.3 L497.7 316.3 L497.7 313.3 L498.7 312.3 L498.7 307.3 L497.7 306.3 L497.7 304.3 L495.7 300.3 L491.3 296.0 L487.3 294.0 L485.3 294.0 L484.3 293.0ZM409.3 242.0 L397.3 242.0 L396.3 243.0 L392.3 243.0 L391.3 244.0 L389.3 244.0 L383.3 247.0 L379.7 250.0 L378.7 249.7 L378.7 247.3 L375.3 244.0 L373.3 243.0 L366.3 243.0 L364.3 244.0 L361.0 248.3 L361.0 372.3 L364.3 376.7 L368.3 378.7 L371.3 378.7 L372.3 377.7 L376.3 376.7 L377.7 375.3 L378.7 371.3 L379.7 370.3 L379.7 281.3 L380.7 280.3 L380.7 276.3 L381.7 275.3 L381.7 273.3 L383.7 269.3 L391.3 262.7 L397.3 261.7 L398.3 260.7 L410.3 259.7 L414.7 256.3 L415.7 254.3 L415.7 248.3 L414.7 246.3ZM471.3 241.0 L470.3 242.0 L466.3 242.0 L465.3 243.0 L458.3 244.0 L455.3 246.0 L453.3 246.0 L447.3 249.0 L445.3 251.0 L438.3 255.0 L426.0 267.3 L426.0 268.3 L422.0 273.3 L421.0 276.3 L419.0 278.3 L417.0 282.3 L415.0 290.3 L414.0 291.3 L414.0 294.3 L413.0 295.3 L413.0 300.3 L412.0 301.3 L412.0 319.3 L413.0 320.3 L413.0 324.3 L414.0 325.3 L414.0 329.3 L415.0 330.3 L416.0 335.3 L421.0 345.3 L423.0 347.3 L425.0 351.3 L428.0 354.3 L428.0 355.3 L440.3 366.7 L454.3 374.7 L456.3 374.7 L457.3 375.7 L459.3 375.7 L463.3 377.7 L473.3 378.7 L474.3 379.7 L488.3 379.7 L489.3 378.7 L495.3 378.7 L496.3 377.7 L499.3 377.7 L500.3 376.7 L508.3 374.7 L522.3 366.7 L534.7 355.3 L534.7 354.3 L537.7 351.3 L537.7 350.3 L541.7 345.3 L546.7 335.3 L547.7 329.3 L548.7 328.3 L548.7 325.3 L549.7 324.3 L549.7 319.3 L550.7 318.3 L550.7 301.3 L549.7 300.3 L549.7 295.3 L548.7 294.3 L548.7 291.3 L547.7 290.3 L545.7 282.3 L543.7 278.3 L541.7 276.3 L540.7 273.3 L538.7 271.3 L536.7 267.3 L524.3 255.0 L523.3 255.0 L515.3 249.0 L507.3 245.0 L504.3 245.0 L500.3 243.0 L492.3 242.0 L491.3 241.0ZM476.3 259.7 L486.3 259.7 L487.3 260.7 L492.3 260.7 L493.3 261.7 L496.3 261.7 L510.3 268.7 L522.0 280.3 L522.0 281.3 L526.0 286.3 L526.0 288.3 L528.0 290.3 L528.0 292.3 L529.0 293.3 L529.0 295.3 L531.0 299.3 L531.0 305.3 L532.0 306.3 L532.0 309.3 L531.0 310.0 L532.0 312.3 L531.0 313.3 L531.0 320.3 L530.0 321.3 L530.0 324.3 L525.0 335.3 L523.0 337.3 L521.0 341.3 L512.3 350.0 L511.3 350.0 L506.3 354.0 L500.3 357.0 L495.3 358.0 L494.3 359.0 L491.3 359.0 L490.3 360.0 L483.3 360.0 L482.7 361.0 L481.3 360.0 L480.3 361.0 L478.3 360.0 L472.3 360.0 L471.3 359.0 L468.3 359.0 L467.3 358.0 L462.3 357.0 L456.3 354.0 L451.3 350.0 L450.3 350.0 L440.7 340.3 L440.7 339.3 L438.7 337.3 L433.7 327.3 L432.7 321.3 L431.7 320.3 L431.7 316.3 L430.7 315.7 L431.7 314.3 L430.7 313.3 L430.7 307.3 L431.7 306.7 L430.7 305.0 L431.7 304.3 L431.7 299.3 L432.7 298.3 L434.7 290.3 L437.7 286.3 L439.7 281.3 L452.3 268.7 L455.3 267.7 L457.3 265.7 L463.3 262.7 L465.3 262.7 L466.3 261.7 L469.3 261.7 L470.3 260.7 L475.3 260.7ZM264.3 241.0 L263.3 242.0 L258.3 242.0 L257.3 243.0 L254.3 243.0 L253.3 244.0 L245.3 246.0 L239.3 249.0 L237.3 251.0 L234.3 252.0 L231.3 255.0 L230.3 255.0 L225.3 260.0 L224.3 260.0 L224.0 261.3 L218.0 267.3 L218.0 268.3 L212.0 276.3 L209.0 282.3 L209.0 284.3 L208.0 285.3 L208.0 287.3 L206.0 291.3 L205.0 299.3 L204.0 300.3 L204.0 321.3 L205.0 322.3 L205.0 326.3 L207.0 330.3 L208.0 336.3 L212.0 344.3 L214.0 346.3 L218.0 353.3 L229.3 364.7 L230.3 364.7 L236.3 369.7 L241.3 371.7 L243.3 373.7 L245.3 373.7 L248.3 375.7 L250.3 375.7 L254.3 377.7 L257.3 377.7 L258.3 378.7 L263.3 378.7 L264.3 379.7 L281.3 379.7 L282.3 378.7 L291.3 377.7 L292.3 376.7 L300.3 374.7 L306.3 371.7 L308.3 369.7 L311.3 368.7 L314.3 365.7 L315.3 365.7 L327.7 353.3 L327.7 352.3 L329.7 350.3 L330.7 348.3 L330.7 341.3 L329.7 339.3 L326.3 336.0 L324.3 336.0 L323.3 335.0 L319.3 335.0 L317.3 336.0 L304.3 350.0 L303.3 350.0 L300.3 353.0 L290.3 358.0 L288.3 358.0 L284.3 360.0 L279.3 360.0 L278.3 361.0 L267.3 361.0 L266.3 360.0 L261.3 360.0 L260.3 359.0 L255.3 358.0 L245.3 353.0 L233.7 342.3 L233.7 341.3 L230.7 338.3 L229.7 335.3 L227.7 333.3 L225.7 329.3 L225.7 327.3 L223.7 324.3 L223.7 320.3 L222.7 318.3 L223.3 317.7 L325.3 317.7 L326.3 316.7 L332.3 315.7 L338.7 310.3 L340.7 306.3 L341.7 298.3 L340.7 297.3 L340.7 293.3 L339.7 292.3 L338.7 286.3 L331.7 272.3 L326.7 266.3 L326.7 265.3 L317.3 256.0 L316.3 256.0 L313.3 253.0 L305.3 249.0 L303.3 247.0 L301.3 247.0 L298.3 245.0 L296.3 245.0 L292.3 243.0 L288.3 243.0 L287.3 242.0 L283.3 242.0 L282.3 241.0ZM223.7 296.3 L231.7 280.3 L242.3 269.7 L243.3 269.7 L248.3 265.7 L254.3 262.7 L256.3 262.7 L260.3 260.7 L264.3 260.7 L265.3 259.7 L279.3 259.7 L280.3 260.7 L285.3 260.7 L286.3 261.7 L291.3 262.7 L297.3 265.7 L302.3 269.7 L303.3 269.7 L314.0 280.3 L314.0 281.3 L316.0 283.3 L321.0 293.3 L322.0 298.3 L321.3 299.0 L224.3 299.0ZM70.3 242.0 L66.0 246.3 L66.0 253.3 L67.0 255.3 L121.0 309.3 L121.0 310.3 L68.0 363.3 L68.0 364.3 L66.0 366.3 L66.0 373.3 L67.0 375.3 L69.3 377.7 L73.3 378.7 L74.3 379.7 L76.3 378.7 L79.3 378.7 L134.3 323.7 L135.3 323.7 L190.3 378.7 L193.3 378.7 L195.3 379.7 L196.3 378.7 L200.3 377.7 L203.7 373.3 L203.7 366.3 L202.7 364.3 L148.7 310.3 L148.7 309.3 L203.7 254.3 L203.7 246.3 L199.3 242.0 L197.3 241.0 L192.3 241.0 L188.3 243.0 L135.3 296.0 L134.3 296.0 L81.3 243.0 L77.3 241.0 L72.3 241.0Z";
const I_Redbark = (props) => jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "3.9 3.9 299.2 299.2", "aria-hidden": "true", className: props && props.className, children: jsx("path", { fill: "#FF5757", fillRule: "evenodd", d: REDBARK_PATH }) });
const I_AroFlo = (props) => jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "83.8 83.1 345.1 345.1", "aria-hidden": "true", className: props && props.className, children: [jsx("defs", { children: jsxs("linearGradient", { id: "sjn-aroflo-grad", gradientUnits: "userSpaceOnUse", x1: "110", y1: "410", x2: "315", y2: "95", children: [jsx("stop", { offset: "0", stopColor: "#E2E417" }), jsx("stop", { offset: "0.23", stopColor: "#D2DF35" }), jsx("stop", { offset: "0.45", stopColor: "#87C875" }), jsx("stop", { offset: "0.6", stopColor: "#57BD8B" }), jsx("stop", { offset: "0.855", stopColor: "#15AEB6" }), jsx("stop", { offset: "1", stopColor: "#09A6D0" })] }) }), jsx("path", { fill: "url(#sjn-aroflo-grad)", fillRule: "evenodd", d: AROFLO_PATH })] });
const I_Xero = (props) => jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 622 622", "aria-hidden": "true", className: props && props.className, children: [jsx("circle", { cx: "311", cy: "311", r: "311", fill: "#00B7E2" }), jsx("path", { fill: "#FFFFFF", fillRule: "evenodd", d: XERO_PATH })] });
const I_Microsoft = (props) => jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "1 1 21 21", "aria-hidden": "true", className: props && props.className, children: [jsx("rect", { x: "1", y: "1", width: "10", height: "10", fill: "#F25022" }), jsx("rect", { x: "12", y: "1", width: "10", height: "10", fill: "#7FBA00" }), jsx("rect", { x: "1", y: "12", width: "10", height: "10", fill: "#00A4EF" }), jsx("rect", { x: "12", y: "12", width: "10", height: "10", fill: "#FFB900" })] });
const I_ElevenLabs = (props) => jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "120 120 960 960", "aria-hidden": "true", className: props && props.className, children: jsx("path", { fill: "#FFFFFF", fillRule: "evenodd", d: "M120 120H1080V1080H120ZM168 168V1032H1032V168ZM480 384H576V816H480ZM624 384H720V816H624Z" }) });
const I_Geoscape = (props) => jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "43.0 50.0 459 459", "aria-hidden": "true", className: props && props.className, children: jsx("path", { fill: "#FFFFFF", fillRule: "evenodd", d: "M375.0 507.9C303.6 507.5 250.3 506.7 242.7 506.1C208.1 503.1 165.2 485.7 133.1 461.7C59.6 406.5 25.9 305.1 51.6 216.2C67.6 161.0 105.2 112.5 155.0 82.9C189.3 62.6 222.0 52.6 258.2 51.3L275.0 50.7L275.1 97.1C275.1 143.5 275.1 143.5 277.6 135.0C287.8 100.0 314.1 71.4 348.4 58.1C372.3 48.8 398.5 48.1 423.1 56.1C502.4 81.8 527.7 183.1 469.5 241.6C454.9 256.3 440.1 265.7 422.6 271.5C412.9 274.6 412.8 274.7 416.6 275.3C418.8 275.7 438.8 276.0 461.2 276.0L502.0 276.0L502.0 392.5C502.0 509.0 502.0 509.0 498.2 508.8C496.2 508.7 440.7 508.3 375.0 507.9ZM495.8 393.3L496.0 283.0L385.5 282.8L275.0 282.5L275.0 393.3L275.0 504.0L385.2 503.8L495.5 503.5L495.8 393.3ZM270.0 371.7C270.0 323.1 269.8 283.1 269.6 282.9C269.4 282.7 229.2 282.6 180.4 282.8L91.7 283.0L92.3 293.8C96.9 381.1 175.8 456.8 265.2 459.8C270.0 460.0 270.0 460.0 270.0 371.7ZM270.0 166.1C270.0 105.6 269.7 55.9 269.2 55.7C268.8 55.5 263.1 55.7 256.6 56.1C189.6 60.7 126.3 97.4 86.8 154.5C69.0 180.3 56.0 212.0 51.1 242.0C49.6 251.4 47.8 273.9 48.5 275.0C48.9 275.6 89.3 276.0 159.6 276.0L270.0 276.0L270.0 166.1ZM401.5 226.5C424.7 221.6 444.0 202.9 450.0 179.4C458.5 146.2 437.9 111.1 404.6 102.0C394.4 99.2 378.0 99.5 368.0 102.8C349.2 109.0 334.2 123.7 327.2 143.2C323.4 153.6 323.3 172.8 326.9 183.9C337.1 214.6 369.6 233.2 401.5 226.5Z" }) });
const I_OpenMeteo = (props) => jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "156 157 220 220", "aria-hidden": "true", className: props && props.className, children: [jsx("rect", { x: "156", y: "157", width: "220", height: "220", rx: "40", fill: "#FF8800" }), jsx("path", { fill: "#441111", fillRule: "evenodd", d: "M197.3 306.0C180.3 302.4 170.1 288.1 169.8 267.5C169.5 243.9 183.4 228.0 204.4 228.0C213.4 228.0 218.2 229.3 224.5 233.6C239.6 243.7 244.7 269.5 235.3 288.3C228.6 301.7 212.5 309.2 197.3 306.0ZM260.0 268.1L260.0 231.2L266.2 230.0C269.7 229.4 277.3 228.6 283.2 228.3C295.4 227.6 301.8 228.8 306.8 232.7C310.2 235.2 310.2 235.2 317.3 231.9C324.0 228.7 325.2 228.5 335.0 228.5C344.7 228.5 345.9 228.7 350.3 231.3C360.7 237.4 362.0 242.5 362.7 277.8L363.2 305.0L356.7 305.0L350.2 305.0L349.8 278.8C349.5 254.6 349.2 252.1 347.3 247.8C344.3 241.1 341.2 239.5 332.0 239.6C322.0 239.6 315.4 242.7 316.5 246.8C316.9 248.3 317.4 262.0 317.7 277.2L318.2 305.0L311.7 305.0L305.2 305.0L304.8 278.8C304.3 242.2 303.0 239.4 285.4 239.6C280.4 239.7 275.5 240.0 274.6 240.3C273.2 240.9 273.0 244.4 273.0 273.0L273.0 305.0L266.5 305.0L260.0 305.0L260.0 268.1ZM213.3 293.6C223.2 289.4 228.8 274.4 226.0 259.4C223.0 243.3 209.5 234.9 196.5 240.9C179.6 248.7 178.2 281.9 194.4 292.4C199.0 295.4 207.8 296.0 213.3 293.6Z" })] });
const I_Cloudflare = (props) => jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "3.15 -6.95 250 250", "aria-hidden": "true", className: props && props.className, children: [jsx("circle", { cx: "128.15", cy: "118.05", r: "125", fill: "#FFFFFF", fillOpacity: "0.12" }), jsx("path", { fill: "#F38020", fillRule: "evenodd", d: CLOUDFLARE_DARK }), jsx("path", { fill: "#FAAE40", fillRule: "evenodd", d: CLOUDFLARE_LIGHT })] });
const I_GitHub = (props) => jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "13.5 8.6 452.9 452.9", "aria-hidden": "true", className: props && props.className, children: jsx("path", { fill: "#FFFFFF", fillRule: "evenodd", d: GITHUB_PATH }) });
const I_Traccar = (props) => jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "18 18 220 220", "aria-hidden": "true", className: props && props.className, children: [jsx("path", { fill: "#2067E6", d: "M111.0 237.3C74.2 230.1 45.4 208.8 29.5 177.1C-0.4 117.6 29.8 44.6 93.0 23.6C156.0 2.7 222.8 41.1 236.2 106.0C238.9 119.0 238.3 143.5 235.1 155.5C224.3 194.8 194.5 224.6 155.4 235.1C147.6 237.2 117.9 238.7 111.0 237.3Z" }), jsx("path", { fill: "#FFFFFF", fillRule: "evenodd", d: "M108.3 184.2C110.9 183.0 113.0 181.9 113.0 181.6C113.0 181.3 75.3 115.3 74.4 114.1C72.9 112.2 62.0 123.7 58.4 130.8C54.4 138.6 54.1 155.5 57.8 163.4C66.6 182.7 90.1 192.3 108.3 184.2ZM122.9 141.9C130.9 139.1 131.0 127.3 123.1 124.0C111.8 119.4 104.2 136.7 115.3 141.5C119.2 143.2 119.0 143.2 122.9 141.9ZM160.9 127.0C164.4 126.5 167.5 125.9 167.7 125.6C168.7 124.6 164.0 111.4 161.2 107.0C158.2 102.4 151.3 95.0 149.9 95.0C149.2 95.0 140.3 105.9 138.7 108.6C138.3 109.2 139.6 111.4 141.4 113.3C144.3 116.4 146.8 121.4 148.6 127.7C148.8 128.5 150.0 128.8 151.7 128.5C153.2 128.2 157.4 127.6 160.9 127.0ZM198.6 122.4C207.8 121.4 207.7 121.6 205.2 111.4C202.8 101.9 198.0 90.8 192.9 83.3C189.5 78.3 175.2 63.0 173.9 63.0C173.5 63.0 170.6 66.4 167.5 70.5L161.7 78.0 L168.3 84.5C178.2 94.3 184.3 106.0 187.5 121.3C188.0 123.7 188.5 124.1 190.3 123.7C191.5 123.4 195.3 122.8 198.6 122.4Z" })] });
// Weir's own logo: the envelope with the W fold, orange outline with a white fill (the same shape the Weir app uses).
const I_Weir = (props) => jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "none", stroke: "#E5734D", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", className: props && props.className, children: [jsx("rect", { x: 1.5, y: 4, width: 21, height: 16, rx: 3.5, fill: "#FFFFFF" }), jsx("path", { d: "M2.5 8.5 L8 13.5 L12 9.5 L16 13.5 L21.5 8.5" })] });
// ===================================================================== end of ICONS

// The name of this dashboard, shown in its header bar. The task workspace and the Updates screen know it as Sinajee.
const COMPONENT = "The Wall";
const WORKSPACE = "Sinajee";
const DASH_KEY = "sinajee";
// Every Reservoir component a scribble can be for.
const COMPONENTS = ["Core", "Finance", "Workplace Culture", "The Boardroom", "Operations", "Support", "Quality", "Dashboard Template", "Weir", "Tracking", "Home", "Personal"];
// The component dropdown lists them A to Z.
const COMPONENTS_AZ = [...COMPONENTS].sort((x, y) => x.localeCompare(y, "en-AU", { sensitivity: "base" }));
// The icon of every component, shown on its tile under Reservoir Components.
const COMPONENT_ICON = {
  "Core": iconLibrary("HeartPulse"), "Finance": iconLibrary("finance"), "Workplace Culture": iconLibrary("Users"), "The Boardroom": iconLibrary("briefcase"),
  "Operations": iconLibrary("DoubleCog"), "Support": iconLibrary("UserStar"), "Quality": iconLibrary("ShieldTick"),
  "Weir": I_Weir, "Tracking": iconLibrary("GeoAlt"), "Home": iconLibrary("Reservoir Business Logo"), "Personal": iconLibrary("User")
};


// ##################################################################################################
// # TOP BAR: Sinajee's own copy. The Sinajee logo and name, then Updates, the bell and the hamburger.#
// ##################################################################################################
function SinajeeTopBar({ nav, bell }) {
  const [more, setMore] = useState(false);
  const updOpen = useLbdUpdatesOpen();
  const updWaiting = useLbdUpdateWaiting(DASH_KEY, lbdDashVersion(DASH_KEY));
  const unread = bell && bell.unreadCount || 0;
  const pick = (id) => { setMore(false); if (id !== CID.sinajee) nav.onPick(id); };
  const moreRow = (it) => jsxs("div", { className: "sjn-top-row", children: [jsx("span", { className: "sjn-top-rowname", children: it.label }), jsx("button", { type: "button", className: "sjn-top-rowicon", disabled: !!it.noClick, "aria-label": it.label, onClick: () => pick(it.id), children: it.icon(false) })] }, it.id);
  return jsxs("header", { className: "sjn-topbar", children: [
    jsx("div", { className: "sjn-top-logo", children: jsx(I_SinajeeLogo, { size: 34 }) }),
    jsx("p", { className: "sjn-top-brand", children: "Sinajee" }),
    jsxs("div", { className: "sjn-top-actions", children: [
      jsxs("button", { type: "button", className: "sjn-top-btn sjn-top-updates" + (updWaiting ? " wait" : ""), onClick: () => lbdUpdSet(true), "aria-label": updWaiting ? "Updates, update waiting" : "Updates", "aria-pressed": updOpen, children: sxIcon("updates") }),
      jsx(LbdSignOutButton, { cls: "sjn-top-btn sjn-top-signout" }),
      jsxs("button", { type: "button", className: "sjn-top-btn", onClick: () => bell && bell.onBell && bell.onBell(), "aria-label": unread > 0 ? `Notifications, ${unread} waiting` : "Notifications", children: [sxIcon("bell"), unread > 0 ? jsx("span", { className: "sjn-top-badge", children: unread > 9 ? "9+" : unread }) : null] }),
      jsx("button", { type: "button", className: "sjn-top-btn sjn-top-more", onClick: () => setMore(!more), "aria-expanded": more, "aria-label": "More", title: "More", children: sxIcon("more") })
    ] }),
    jsxs("div", { className: "sjn-top-alerts", "aria-hidden": "true", children: [
      jsx("div", { className: "btn", children: updWaiting ? jsx("span", { className: "upd blink" }) : null }, "u"),
      jsx("div", { className: "btn" }, "o"),
      jsx("div", { className: "btn", children: unread > 0 ? jsx("span", { className: "bell" }) : null }, "b"),
      jsx("div", { className: "btn more" }, "m")
    ] }),
    more ? [jsx("div", { className: "sjn-top-shield", onClick: () => setMore(false) }, "s"), jsx("div", { className: "sjn-top-panel", role: "menu", children: nav.more.map(moreRow) }, "p")] : null
  ] });
}

// ##################################################################################################
// # TASKS: Sinajee's own copy of the task functions and the two cards (Today's Focus and the task   #
// # card), copied from the core. Sinajee tasks are the rows named Sinajee in the task table.        #
// ##################################################################################################
// TASK DURATION: a task can stay due for a number of business days before it is overdue. Business days skip weekends, public holidays and the trade break.
var TASK_BREAK = { from: "", to: "" };
var taskBreakLoaded = false;
function taskBizDay(iso) {
  const g = parseISO(iso).getDay();
  return g !== 0 && g !== 6 && !publicHolidayName(iso) && !(TASK_BREAK.from && iso >= TASK_BREAK.from && iso <= TASK_BREAK.to);
}
// The last day of the task's window: its date plus the duration in business days. A duration of 0 is the date itself.
function taskDeadline(due, duration) {
  const n = Math.floor(Number(duration) || 0);
  if (!due || n <= 0) return due || "";
  let d = parseISO(due), left = n;
  for (let i = 0; i < 1500 && left > 0; i++) {
    d = addDays(d, 1);
    if (taskBizDay(isoKeyOf(d))) left--;
  }
  return isoKeyOf(d);
}
// Business days still left in the window after today, 0 on its last day.
function taskDaysLeft(due, duration, today) {
  const end = taskDeadline(due, duration);
  let d = parseISO(today), left = 0;
  for (let i = 0; i < 1500 && isoKeyOf(d) < end; i++) {
    d = addDays(d, 1);
    if (taskBizDay(isoKeyOf(d))) left++;
  }
  return left;
}
function useComponentTasks(component) {
  const [tasks, setTasks] = useState([]);
  const ref = useRef([]);
  ref.current = tasks;
  const sig = useRef("");
  const lastWrite = useRef(0);
  const base = `/api/dept-tasks/${encodeURIComponent(component)}`;
  const itemPath = (id) => `${base}/items/${encodeURIComponent(id)}`;
  const load = (live) => {
    if (PREVIEW_BYPASS_AUTH) return Promise.resolve();
    return workerApi(base).then((r) => {
      const next = JSON.stringify((r && r.items) || []);
      if (live && next === sig.current) return;
      sig.current = next;
      setTasks((r && r.items) || []);
    }).catch((e) => console.error(`${component} tasks load failed`, e));
  };
  useEffect(() => {
    load();
    const bump = () => { if (!document.hidden && Date.now() - lastWrite.current > 2000) load(true); };
    const t = setInterval(bump, 30000);
    document.addEventListener("visibilitychange", bump);
    window.addEventListener("focus", bump);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", bump); window.removeEventListener("focus", bump); };
  }, [component]);
  const put = (id, body) => PREVIEW_BYPASS_AUTH ? Promise.resolve() : (lastWrite.current = Date.now(), workerApi(itemPath(id), { method: "PUT", body: JSON.stringify(body) }).catch((e) => { console.error(`${component} task save failed`, e); load(); }));
  const bodyOf = (it) => ({ title: it.title, note: it.note || "", assignedTo: it.assignedTo || "", due: it.due || "", forComponent: it.forComponent || "", repeat: it.repeat || null, ord: Number(it.ord) || 0, created: it.created || "" });
  const newId = () => `t${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const nextDue = (r, d) => lbdTodoNextDue(r, d);
  const add = (data) => {
    const made = { id: newId(), ...data, group: component, done: false, by: SIGNED_IN_AS, created: todayISO() };
    setTasks((list) => [made, ...list]);
    put(made.id, bodyOf(made));
  };
  const edit = (id, data) => {
    const old = ref.current.find((x) => x.id === id);
    setTasks((list) => list.map((x) => x.id === id ? { ...x, ...data } : x));
    if (old) put(id, bodyOf({ ...old, ...data }));
  };
  const toggle = (id) => {
    const old = ref.current.find((x) => x.id === id);
    if (old && old.done && old.repeat && old.repeat.type) return;
    let next = null;
    if (old && !old.done && old.repeat && old.repeat.type) {
      const nd = nextDue(old.repeat, old.due);
      if (!ref.current.some((x) => !x.done && x.id !== id && x.title === old.title && x.assignedTo === old.assignedTo && x.due === nd)) next = { ...old, id: newId(), due: nd, done: false, by: SIGNED_IN_AS, created: todayISO() };
    }
    setTasks((list) => { const l = list.map((x) => x.id === id ? { ...x, done: !x.done, doneBy: x.done ? "" : SIGNED_IN_AS, doneOn: x.done ? "" : nowStamp() } : x); return next ? [next, ...l] : l; });
    if (next) put(next.id, bodyOf(next));
    if (old) put(id, { done: !old.done });
  };
  const untick = (id) => {
    const old = ref.current.find((x) => x.id === id);
    if (!old || !old.done) return;
    let drop = null;
    if (old.repeat && old.repeat.type) {
      const nd = nextDue(old.repeat, old.due);
      drop = ref.current.find((x) => !x.done && x.id !== id && x.title === old.title && x.due === nd) || null;
    }
    setTasks((list) => list.filter((x) => !drop || x.id !== drop.id).map((x) => x.id === id ? { ...x, done: false, doneBy: "", doneOn: "" } : x));
    put(id, { done: false });
    if (drop && !PREVIEW_BYPASS_AUTH) workerApi(itemPath(drop.id), { method: "DELETE" }).catch((e) => { console.error(`${component} task save failed`, e); load(); });
  };
  const archive = (id) => {
    setTasks((list) => list.filter((x) => x.id !== id));
    put(id, { archive: true });
  };
  return { tasks, add, edit, toggle, untick, archive, reload: load };
}

const TL_I = {};


// The state and logic both cards share (the selected list, the add and edit form, ticking, the order). A dashboard calls this once with its own component name and the people a task can be given to, then hands the result to both cards.
function useLbdTaskLists(component, decorate) {
  // Who a task can be given to: the people whose status is Active in the Xero staff table, names only. Read here once for every dashboard, never kept in a dashboard and never a fixed list.
  const [people, setPeople] = useState([]);
  useEffect(() => {
    if (PREVIEW_BYPASS_AUTH) return void 0;
    let live = true;
    profileApi("/api/team/names").then((j) => { if (live && j && Array.isArray(j.names)) setPeople(j.names); }).catch((e) => console.error("Team names load failed", e));
    return () => { live = false; };
  }, []);
  const [focus, setFocus] = useState("all");
  const [taskAdd, setTaskAdd] = useState(false);
  const [compFilter, setCompFilter] = useState("");
  const [nt, setNt] = useState({ title: "", due: "", comp: "", note: "", rep: "", who: "" });
  const [, setBreakTick] = useState(0);
  useEffect(() => {
    if (taskBreakLoaded || PREVIEW_BYPASS_AUTH) return void 0;
    taskBreakLoaded = true;
    profileApi("/api/push/trade-break").then((b) => { if (b && b.from && b.to) { TASK_BREAK = { from: b.from, to: b.to }; setBreakTick((n) => n + 1); } }).catch(() => { taskBreakLoaded = false; });
    return void 0;
  }, []);
  const [editOrig, setEditOrig] = useState(null);
  const [editId, setEditId] = useState(null);
  const [delAsk, setDelAsk] = useState(false);
  const tickHoldFn = useCheckHold();
  const tickHold = tickHoldFn.held;
  const [detId, setDetId] = useState(null);
  const store = useComponentTasks(component);
  const fApi = { people, tasks: decorate ? decorate(store.tasks) : store.tasks, group: String(component).replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase()), onToggle: store.toggle, onUntick: store.untick, onEdit: store.edit, onArchive: store.archive, onAdd: store.add };
  const fTasks = fApi.tasks;
  useEffect(() => { setDetId(null); }, [focus]);
  const tdy = todayISO();
  const fOpen = fTasks ? fTasks.filter((t) => !t.done) : [];
  const byTitle = (x, y) => String(x.title).localeCompare(String(y.title), void 0, { sensitivity: "base", numeric: true });
  const fTotal = (fTasks ? fTasks.filter((t) => (!t.done || tickHold.includes(t.id)) && (!compFilter || t.forComponent === compFilter)) : fOpen).slice().sort(byTitle);
  const tickTask = (t) => { setDetId(null); tickHoldFn.hold(t.id); fApi.onToggle(t.id); };
  const untickTask = (t) => { fApi.onUntick(t.id); };
  const fDoneToday = (fTasks || []).filter((t) => t.done && !tickHold.includes(t.id));
  const startEdit = (t) => { setTaskAdd(false); setEditId(t.id); setEditOrig(t.repeat || null); setNt({ title: t.title, due: t.due || "", comp: t.forComponent || "", note: t.note || "", rep: t.repeat && t.repeat.type ? t.repeat.type : "", who: t.assignedTo || "" }); };
  const closeForm = () => { setTaskAdd(false); setEditId(null); setEditOrig(null); setNt({ title: "", due: "", comp: "", note: "", rep: "", who: "" }); };
  const addTask = () => {
    const title = nt.title.trim();
    if (!title) return;
    const dd = nt.due ? parseISO(nt.due) : null;
    const o = (editId ? editOrig : null) || {};
    const repeat = nt.rep === "daily" ? { type: "daily" } : nt.rep === "weekly" ? { type: "weekly", dow: o.type === "weekly" ? o.dow : dd ? (dd.getDay() + 6) % 7 : 0 } : ["monthly", "quarterly", "yearly"].includes(nt.rep) ? { type: nt.rep, dom: o.type === nt.rep ? o.dom : dd ? dd.getDate() : 1 } : null;
    const data = { title, note: nt.note.trim(), due: ["monthly", "quarterly", "yearly"].includes(nt.rep) && nt.due ? nextBusinessDay(nt.due) : nt.due || "", forComponent: nt.comp || "", repeat, assignedTo: nt.who || "" };
    if (editId) fApi.onEdit(editId, data); else fApi.onAdd(data);
    closeForm();
  };
  const focusList = fTasks ? (focus === "done" ? fDoneToday : fTotal) : [];
  return { focus, setFocus, taskAdd, setTaskAdd, compFilter, setCompFilter, nt, setNt, editId, setEditId, delAsk, setDelAsk, detId, setDetId, tickHold, fApi, fOpen, fDoneToday, focusList, tdy, tickTask, untickTask, startEdit, closeForm, addTask };
}

// SECTION 1, TODAY'S FOCUS: the ring, the three counts, and which list the card below shows.
function LbdTodaysFocus({ tl }) {
  const { focus, setFocus, fOpen, fDoneToday } = tl;
  // The counts hold still while tasks are ticked: Due Today is what was due today (still open plus already completed), Workspace Tasks is every task in the workspace (open plus completed today). Only Completed Today moves. The ring fills with Completed Today out of Due Today, and the number in the ring is how many are still due today, counting down as each is ticked.
  const ringBg = (() => {
    const colorOf = { "Core": "var(--lbd-driftwood)", "Finance": "var(--lbd-accent-finance)", "Workplace Culture": "var(--lbd-accent-workplace-culture)", "The Boardroom": "var(--lbd-accent-boardroom)", "Operations": "var(--lbd-accent-operations)", "Support": "var(--lbd-accent-support)", "Quality": "var(--lbd-accent-quality)", "Dashboard Template": "var(--lbd-accent-dashboard-template)" };
    const track = "var(--lbd-grey-d13)";
    const counts = [...COMPONENTS, ""].map((c) => ({ c, n: fOpen.filter((t) => (t.forComponent || "") === c).length })).filter((x) => x.n > 0);
    if (!counts.length) return track;
    const gap = counts.length > 1 ? 0.8 : 0;
    let at = 0;
    const stops = counts.map(({ c, n }) => { const from = at, to = at + n / fOpen.length * 100; at = to; return `${colorOf[c] || "var(--muted)"} ${from}% ${to - gap}%, ${track} ${to - gap}% ${to}%`; });
    return `conic-gradient(${stops.join(", ")})`;
  })();
  const wsTotal = fOpen.length;
  return jsxs("section", { className: "tasks surface lbd-blank-card", "aria-label": "Scribble List", children: [
      jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [sxIcon("LineSquiggle"), jsx("div", { children: jsx("h2", { children: "Scribble List" }) })] }) }),
      jsxs("div", { className: "task-content", children: [
        jsx("div", { className: "task-ring", style: { background: ringBg }, "aria-label": `${fOpen.length} scribbles still to do`, children: jsx("div", { children: jsx("strong", { children: fOpen.length }) }) }),
        jsx("div", { className: "task-list", children: [["all", wsTotal, "Workspace Scribbles"], ["done", fDoneToday.length, "Completed Scribbles"]].map(([k, n, l]) => jsxs("button", { type: "button", key: k, className: "task-item xfocus" + (focus === k ? " on" : ""), "aria-pressed": focus === k, onClick: () => setFocus(k), children: [jsx("span", { className: "task-num", children: n }), jsx("span", { children: l }), sxIcon("arrow")] })) })
      ] })
    ] });
}

// SECTION 2, COMPONENT TASKS: the task card itself: the three lists, ticking and unticking, the add and edit form, archive, the daily, weekly and monthly order with drag to reorder.
function LbdComponentTasks({ tl }) {
  const { focus, taskAdd, setTaskAdd, compFilter, setCompFilter, nt, setNt, editId, setEditId, delAsk, setDelAsk, detId, setDetId, tickHold, fApi, focusList, tdy, tickTask, untickTask, startEdit, closeForm, addTask } = tl;
  const enterConfirm = (e) => { if (e.key === "Enter" && nt.title.trim()) { e.preventDefault(); addTask(); } };
  const editForm = (isNew) => jsxs(Fragment, { children: [
    jsx("div", { className: "card-heading", children: jsxs("div", { className: "heading-label", children: [jsx(isNew ? I_Plus : I_PencilLine, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: isNew ? "Add Scribble" : "Edit Scribble" }) })] }) }),
    jsxs("label", { className: "input-field-label", children: ["Scribble Name", jsx("input", { className: "xin", autoFocus: true, value: nt.title, onKeyDown: enterConfirm, onChange: (e) => setNt({ ...nt, title: e.target.value }) })] }),
    jsxs("label", { className: "input-field-label", children: ["Details", jsx("textarea", { className: "xin xtxt", value: nt.note, onChange: (e) => setNt({ ...nt, note: e.target.value }) })] }),
    jsxs("div", { className: "xtwo", children: [
      jsxs("div", { className: "input-field-label", children: [isNew ? "Start Date" : "Date", jsxs("div", { className: "xdate", children: [
        jsx("input", { className: "xin", "aria-label": "Due date", type: "date", value: nt.due, onKeyDown: enterConfirm, onClick: (e) => { try { e.currentTarget.showPicker && e.currentTarget.showPicker(); } catch (_) {} }, onChange: (e) => setNt({ ...nt, due: e.target.value }) }),
        jsx("span", { className: "xdtxt" + (nt.due ? "" : " ph"), children: nt.due ? fmtDMY(parseISO(nt.due)) : "Select Date" }),
        jsx(I_CalendarDays, { className: "xdico", strokeWidth: 1.4 })
      ] })] }),
      jsxs("label", { className: "input-field-label", children: ["Component", jsxs("select", { className: "xin", value: nt.comp || "", onChange: (e) => setNt({ ...nt, comp: e.target.value }), children: [
        jsx("option", { value: "", children: "Select Component" }),
        ...COMPONENTS_AZ.map((n) => jsx("option", { value: n, children: n }, n))
      ] })] })
    ] }),
    jsxs("div", { className: "xtwo", children: [
      jsxs("label", { className: "input-field-label", children: ["Frequency", jsxs("select", { className: "xin", value: nt.rep, onChange: (e) => setNt({ ...nt, rep: e.target.value }), children: [
        jsx("option", { value: "", children: "Does Not Repeat" }), jsx("option", { value: "daily", children: "Daily" }), jsx("option", { value: "weekly", children: "Weekly" }), jsx("option", { value: "monthly", children: "Monthly" }), jsx("option", { value: "quarterly", children: "Quarterly" }), jsx("option", { value: "yearly", children: "Yearly" })
      ] })] }),
      jsxs("label", { className: "input-field-label", children: ["Assigned To", jsxs("select", { className: "xin", value: nt.who || "", onChange: (e) => setNt({ ...nt, who: e.target.value }), children: [
        jsx("option", { value: "Tayler", children: "Tayler" }), jsx("option", { value: "Andrey", children: "Andrey" }), jsx("option", { value: "", children: "Not Assigned" })
      ] })] })
    ] }),
    jsxs("div", { className: "xrow", children: [
      isNew ? null : jsx("button", { type: "button", className: "abtn archive", "aria-label": "Archive scribble", onClick: () => setDelAsk(true), children: jsx(I_Archive, { className: "sx-icon", strokeWidth: 1.4 }) }),
      jsx("button", { type: "button", className: "abtn cancel", onClick: closeForm, children: "Cancel" }),
      jsx("button", { type: "button", className: "abtn main-action", disabled: !nt.title.trim(), onClick: addTask, children: isNew ? "Confirm Add" : "Confirm Edit" })
    ] }),
    delAsk ? jsx("div", { className: "xdlg", children: jsxs("div", { className: "xdlgbox surface lbd-blank-card", role: "dialog", "aria-label": "Archive Scribble", children: [
      jsxs("div", { className: "heading-label", children: [jsx(I_Archive, { className: "sx-icon", strokeWidth: 1.2 }), jsx("h2", { children: "Archive Scribble" })] }),
      jsx("p", { children: "This scribble will stop and move to history." }),
      jsxs("div", { className: "xtiles", children: [
        jsx("button", { type: "button", className: "abtn cancel", onClick: () => setDelAsk(false), children: "Cancel" }),
        jsx("button", { type: "button", className: "abtn main-action", onClick: () => { const id = editId; setDelAsk(false); closeForm(); if (fApi && fApi.onArchive) fApi.onArchive(id); }, children: "Confirm Archive" })
      ] })
    ] }) }) : null
  ] });
  return jsxs("section", { className: "surface lbd-blank-card" + (editId || taskAdd ? " xtedit" : ""), "aria-label": focus === "done" ? "Completed scribbles" : "Workspace scribbles", children: [
      editId || taskAdd ? editForm(!editId) : null,
      editId || taskAdd ? null : jsxs("div", { className: "card-heading", children: [
        jsxs("div", { className: "heading-label", children: [jsx(I_Tasks, { className: "sx-icon" }), jsx("div", { children: jsx("h2", { children: focus === "done" ? "Completed Scribbles" : "Scribbles" }) })] }),
        focus === "all" && !fApi.none ? jsxs("span", { className: "xhb", children: [jsx("button", { type: "button", className: "ibtn", "aria-label": "Add scribble", "aria-expanded": taskAdd, onClick: () => { setEditId(null); setNt({ title: "", due: "", comp: "", note: "", rep: "", who: "" }); setTaskAdd((v) => !v); }, children: jsx(I_Plus, { strokeWidth: 1.4 }) }), compFilter ? jsx("button", { type: "button", className: "ibtn on", "aria-label": "Clear the component filter", onClick: () => setCompFilter(""), children: jsx(I_Filter, { strokeWidth: 1.4 }) }) : jsxs("span", { className: "xfsel", children: [jsx("span", { className: "ibtn", "aria-hidden": "true", children: jsx(I_Filter, { strokeWidth: 1.4 }) }), jsxs("select", { className: "xfsel-pick", "aria-label": "Filter scribbles by component", ref: (el) => { if (el) el.selectedIndex = -1; }, onChange: (e) => { setCompFilter(e.target.value); }, children: COMPONENTS.slice().sort((x, y) => x.localeCompare(y)).map((c) => jsx("option", { value: c, children: c }, c)) })] })] }) : null
      ] }),
      editId || taskAdd ? null : focusList.length ? jsx("div", { className: "lbd-rows card-rows xtasklist", children: (focus === "all" && focusList.some((x) => x.id === detId) ? focusList.filter((x) => x.id === detId) : focusList).flatMap((t, ti) => [jsxs("div", { className: "lbd-row xtask", children: [
        focus === "all" ? (tickHold.includes(t.id) ? jsx("button", { type: "button", className: "xchk on", role: "checkbox", "aria-checked": true, "aria-label": `${t.title} done`, children: jsx(I_Check, {}) }) : jsx("button", { type: "button", className: "xchk", role: "checkbox", "aria-checked": false, "aria-label": `Mark ${t.title} done`, onClick: () => tickTask(t) })) : focus === "done" ? jsx("button", { type: "button", className: "xchk on", role: "checkbox", "aria-checked": true, "aria-label": `Mark ${t.title} not done`, onClick: () => untickTask(t), children: jsx(I_Check, {}) }) : null,
        focus === "all" ? [jsx("span", { className: "lbd-row-text xdnm", children: jsx("strong", { children: t.title }) }, "n"), jsx("small", { className: "lbd-row-note xtdue", children: t.forComponent || "" }, "d")] : focus === "done" ? [jsx("span", { className: "lbd-row-text xdnm", children: jsx("strong", { children: t.title }) }, "n"), t.doneBy ? jsx("small", { className: "lbd-row-note xdby", children: String(t.doneBy).split(" ")[0] }, "m") : null] : [jsx("span", { className: "xon", children: String(ti + 1).padStart(2, "0") }, "o"), jsx("span", { className: "lbd-row-text xdnm", children: jsx("strong", { children: t.title }) }, "n"), jsx("small", { className: "lbd-row-note xtdue xhd", children: t.forComponent || "" }, "d")],
        focus === "all" ? jsx("button", { type: "button", className: "xedt xdet", "aria-label": detId === t.id ? `Hide details of ${t.title}` : `Show details of ${t.title}`, "aria-expanded": detId === t.id, onClick: () => setDetId(detId === t.id ? null : t.id), style: { transform: detId === t.id ? "rotate(-90deg)" : "rotate(90deg)" }, children: sxIcon("arrow") }) : null
      ] }, t.id), ...(focus === "all" && detId === t.id ? [jsxs("div", { className: "xnote", children: [jsxs("div", { className: "xnhrow", children: [jsx("small", { className: "xnh", children: "Details" }), jsx("button", { type: "button", className: "xedt", "aria-label": `Edit ${t.title}`, onClick: () => startEdit(t), children: jsx(I_PencilLine, { className: "sx-icon" }) })] }), String(t.note || "").trim() ? jsx("p", { children: t.note }) : null] }, t.id + "n")] : [])]) }) : taskAdd ? null : jsx("h2", { className: "xempty", children: focus === "done" ? "Nothing completed yet" : "No scribbles yet" })
    ] });
}

function SinajeeTasks() {
  const tl = useLbdTaskLists(WORKSPACE);
  return jsxs(Fragment, { children: [jsx(LbdTodaysFocus, { tl }), jsx(LbdComponentTasks, { tl })] });
}


// ##################################################################################################
// # SANDBOX AND DEVELOPMENT: the two tool tiles on the Wall, moved here from the old Reservoir.      #
// # Sandbox lists the developer tools. Development holds the cards that read from and write to      #
// # Xero, AroFlo and the Worker. Both are drawn in the Little Black Dress style.                    #
// ##################################################################################################

// The developer tools on the Sandbox card. Each opens its own screen in the old Reservoir and comes back to the Wall; Login As and Logo Maker open as popups here. Only the developer's own people see the full list.
const SANDBOX_TOOLS = [
  ["iconlibrary", "Icon Library"], ["appdetails", "App Details"], ["nominate", "Nominate"], ["aroflo", "AroFlo"], ["arostatus", "AroFlo Status"], ["arotimesheets", "AroFlo Timesheets"], ["arobills", "AroFlo Bills"], ["linktest", "Link Test"], ["loginas", "Login As"], ["logomaker", "Logo Maker"], ["xeroprobe", "Xero Probe"], ["aroflopush", "AroFlo Push"], ["aroflojob", "AroFlo Job"], ["arobulk", "AroFlo Maintenance"], ["aroclose", "AroFlo Close"], ["aroclosecctv", "AroFlo Close CCTV"]
];
// ICON LIBRARY SECTIONS: the icons that sit under their own subheader in the Icon Library screen. Every other icon sits under LBD Icons. A name here is the icon file name without .svg.
const ICON_SECTIONS = [
  ["Avatars", ["Andrew", "Andrey", "Chad", "Hamish", "Mark", "Mitch", "Tayler", "Tyler", "Zac"]],
  ["Safety", ["FireSafety", "FirstAid", "Hazard", "PPEBag1", "PPEBag2", "PPEBag3", "PPEBag4", "TestTag"]],
  ["Logos", ["Burnetts", "DFP", "Microsoft", "NAB", "OneDrive", "Reece", "Reservoir Business Logo", "Reservoir On-Site Logo", "Samios", "Sinajee logo", "Teleca", "Tradelink", "VBA", "WorkSafe"]]
];

const SIPHON_TOOLS = [["aroprojects", "AroFlo Projects"], ["siphon3", "Siphon Stage 3"]];

// One card: the heading with its icon, each row as a small accent label over its text (and a note under it), whatever extra the card needs, then its buttons.
const devCard = (title, icon, rows, buttons, extra) => jsxs("section", { className: "surface lbd-blank-card", "aria-label": title, children: [
  jsx("div", { className: "card-heading", children: heading(title, icon) }),
  ...rows.filter(Boolean).map(([label, value, note], i) => jsxs("div", { className: "xnote", children: [jsx("small", { className: "xnh", children: label }), jsx("p", { children: value }), note ? jsx("p", { children: note }) : null] }, i)),
  extra || null,
  buttons.length ? jsx("div", { className: "xtiles", children: buttons.map((b, i) => jsx("button", { type: "button", className: "abtn main-action", "aria-label": b.aria || b.label, disabled: b.disabled, onClick: b.onClick, children: b.label }, i)) }) : null
] });

function XeroCard({ onOpenStaff }) {
  const live = !PREVIEW_BYPASS_AUTH;
  const [status, setStatus] = useState(live ? "Checking" : "Not available in preview");
  const [connected, setConnected] = useState(false);
  const [usage, setUsage] = useState(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState(() => {
    try {
      const m = /[?&]xero=([a-z_]+)/.exec(window.location.search);
      if (!m) return "";
      window.history.replaceState(null, "", window.location.pathname);
      return { connected: "Xero is now connected.", failed: "Xero did not connect. Please try again.", not_set_up: "The Xero secret is not set on the Worker yet.", no_org: "No Xero organisation was shared. Please try again." }[m[1]] || "";
    } catch (e) {
      return "";
    }
  });
  const call = async (path) => {
    const token = await getApiToken();
    const res = await fetch(`${FLEET_API_URL}${path}`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error(String(res.status));
    return res.json();
  };
  const refresh = async () => {
    try {
      const s = await call("/api/xero/status");
      setConnected(!!s.connected);
      setStatus(s.connected ? `Connected to ${s.organisation || "Xero"}` : "Not connected");
      setUsage(s.calls || null);
    } catch (e) {
      setStatus("Could not check the connection");
    }
  };
  useEffect(() => {
    if (live) refresh();
  }, []);
  const populate = async () => {
    setBusy(true);
    setNote("");
    try {
      const token = await getApiToken();
      const res = await fetch(`${FLEET_API_URL}/api/dfp/populate`, { method: "POST", headers: { Authorization: `Bearer ${token}` } });
      const r = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(r.detail || r.error || String(res.status));
      const gaps = (r.people || []).filter((x) => x.missing && x.missing.length).length;
      setNote(`Read ${r.employeesRead} employees from Xero in ${r.xeroCalls} calls. DFP Xero: ${r.dfpXeroAdded} added, ${r.dfpXeroAlreadyThere} already there. Reservoir: ${r.dfpReservoirAdded} added, ${r.dfpReservoirAlreadyThere} already there. Xero Payroll: ${r.xeroPayrollSaved} saved.${r.noWorkEmail && r.noWorkEmail.length ? " No work email in Xero for " + r.noWorkEmail.join(", ") + "." : ""}${gaps ? " " + gaps + " people have empty fields." : ""}`);
    } catch (e) {
      setNote(`The population did not run. ${String(e && e.message || e).slice(0, 200)}`);
    }
    refresh();
    setBusy(false);
  };
  const connect = async () => {
    setBusy(true);
    try {
      const r = await call("/api/xero/connect");
      window.location.href = r.url;
    } catch (e) {
      setNote("Could not start the Xero sign in.");
      setBusy(false);
    }
  };
  const test = async () => {
    setBusy(true);
    try {
      const r = await call("/api/xero/test");
      setNote(`Accounting ${r.accounting === 200 ? "ok" : "failed (" + r.accounting + ")"}${r.organisation ? ", " + r.organisation : ""}. Payroll ${r.payroll === 200 ? "ok, " + r.employees + " employees" : "failed (" + r.payroll + ")"}.${r.fields ? " Employee fields: " + r.fields.join(", ") + "." : ""}${r.emergencyShape ? (r.emergencyShape.length ? " Emergency fields: " + r.emergencyShape.join("; ") + "." : " Xero returns no emergency contact field.") : ""}`);
    } catch (e) {
      setNote("The test could not run.");
    }
    refresh();
    setBusy(false);
  };
  return devCard("Xero", jsx(I_Xero, { className: "sx-icon" }), [
    ["Connection", status, note],
    live && usage ? ["Xero Calls Today", `Reservoir made ${usage.today} ${usage.today === 1 ? "call" : "calls"} today. ${typeof usage.dayRemaining === "number" ? `Xero says ${usage.dayRemaining.toLocaleString("en-AU")} left.` : "Xero's own figure shows after the next call."}`] : null
  ], [
    { label: connected ? "Reconnect Xero" : "Connect to Xero", onClick: connect, disabled: !live || busy },
    { label: "Test Xero", onClick: test, disabled: !live || !connected || busy },
    { label: "Compare Team", onClick: onOpenStaff, disabled: live && (!connected || busy) },
    { label: "Populate DFP Internal", onClick: populate, disabled: !live || !connected || busy }
  ]);
}

function FilesCard() {
  const live = !PREVIEW_BYPASS_AUTH;
  const [slots, setSlots] = useState(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const pick = useRef(null);
  const call = async (path, init) => {
    const token = await getApiToken();
    const res = await fetch(`${FLEET_API_URL}${path}`, { ...init, headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(j.error || String(res.status));
    return j;
  };
  const refresh = async () => {
    if (!live) { setSlots([{ slot: "payslip-logo", label: "Payslip Logo", stored: false }]); return; }
    try { setSlots((await call("/api/dfp/files")).slots); } catch (e) { setNote(`Could not read the files. ${String(e && e.message || e).slice(0, 140)}`); }
  };
  useEffect(() => { refresh(); }, []);
  const upload = async (file) => {
    if (!file) return;
    setBusy(true);
    setNote("");
    try {
      const data = await resizeLogo(file);
      await call("/api/dfp/files/payslip-logo", { method: "PUT", body: JSON.stringify({ name: file.name, data }) });
      setNote("Saved. New payslips use it straight away.");
    } catch (e) {
      setNote(`Could not save it. ${String(e && e.message || e).slice(0, 160)}`);
    }
    await refresh();
    setBusy(false);
  };
  const remove = async () => {
    setBusy(true);
    setNote("");
    try { await call("/api/dfp/files/payslip-logo", { method: "DELETE" }); setNote("Removed. Payslips use the built in logo."); } catch (e) { setNote(`Could not remove it. ${String(e && e.message || e).slice(0, 160)}`); }
    await refresh();
    setBusy(false);
  };
  const s = slots && slots[0];
  const value = !live ? "Not available in preview" : !s ? "Checking" : s.stored ? `${s.name || "Uploaded"}, ${fmtDMY(parseISO(String(s.updatedAt).slice(0, 10)))}` : "Built in logo";
  return devCard("Files", sxIcon("FileText"), [["Payslip Logo", value, note]], [
    { label: "Upload Logo", onClick: () => pick.current && pick.current.click(), disabled: !live || busy },
    ...(s && s.stored ? [{ label: "Remove", onClick: remove, disabled: busy }] : [])
  ], jsx("input", { ref: pick, type: "file", accept: "image/png,image/jpeg", style: { display: "none" }, onChange: (e) => { const f = e.target.files && e.target.files[0]; e.target.value = ""; upload(f); } }));
}

function LaunchCard() {
  const [state, setState] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  useEffect(() => {
    let alive = true;
    launchStatus().then((l) => { if (alive) setState(l); }, () => { if (alive) setNote("Could not read the go live setting."); });
    return () => { alive = false; };
  }, []);
  const lock = async () => {
    setBusy(true);
    setNote("");
    try {
      setState(await launchLockRequests());
      setConfirming(false);
    } catch (e) {
      setNote(`Could not lock it. ${String(e && e.message || e).slice(0, 160)}`);
    }
    setBusy(false);
  };
  const locked = !!(state && state.requestsLocked);
  const since = locked && state.lockedAt ? ` since ${fmtDMY(parseISO(String(state.lockedAt).slice(0, 10)))}` : "";
  return devCard("Go Live", sxIcon("Play"), [
    ["Remove Closed Requests", state === null ? "Checking" : locked ? `Locked${since}. Nobody can remove a request.` : "Allowed for directors while testing", note],
    state && !locked && confirming ? ["Lock For Go Live", "This cannot be undone in the app. After this nobody can remove a closed request, so every request stays on record. Lock it now?"] : null
  ], !state || locked ? [] : confirming ? [
    { label: "Cancel", onClick: () => setConfirming(false), disabled: busy },
    { label: "Lock Now", onClick: lock, disabled: busy }
  ] : [{ label: "Lock Request Removal", aria: "Lock request removal for go live", onClick: () => setConfirming(true) }]);
}

function NamesSyncCard() {
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const run = async () => {
    setBusy(true);
    setNote("");
    try {
      const r = await (await polFetch("/api/dfp/names", { method: "POST" })).json();
      const miss = r.notInReservoir && r.notInReservoir.length ? ` Not found in Reservoir: ${r.notInReservoir.join(", ")}.` : "";
      setNote((r.changed && r.changed.length ? `Updated ${r.changed.length}: ${r.changed.map((c) => `${c.from} to ${c.to}`).join(", ")}.` : `Checked ${r.checked} people. Every name Reservoir holds already matches Xero.`) + (r.middleSet && r.middleSet.length ? ` Middle names read for ${r.middleSet.map((m) => m.name).join(", ")}.` : "") + miss);
    } catch (e) {
      setNote(`Could not refresh names. ${String(e && e.message || e).slice(0, 200)}`);
    }
    setBusy(false);
  };
  return devCard("Names", sxIcon("Users"), [["Xero Names", note || "Legal names read from Xero into Reservoir for people already here. Nobody is added."]], [{ label: busy ? "Reading" : "Refresh Names", aria: "Refresh names from Xero", onClick: run, disabled: busy }]);
}

function LeaveSyncCard() {
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const run = async () => {
    setBusy(true);
    setNote("");
    try {
      const r = await leaveApi.sync();
      setNote(`Read ${r.balances} leave balances. Found ${r.leaveSeen} leave records, ${r.added} new.${Array.isArray(r.recent) && r.recent.length ? " " + r.recent.join(". ") + "." : ""}`);
    } catch (e) {
      setNote(`Could not sync leave. ${String(e && e.message || e).slice(0, 200)}`);
    }
    setBusy(false);
  };
  return devCard("Leave Sync", sxIcon("Leave"), [["Xero Leave", note || "Balances and 12 months of leave, read from Xero into Reservoir"]], [{ label: busy ? "Syncing" : "Sync Leave", aria: "Sync leave from Xero", onClick: run, disabled: busy }]);
}

function NeuronCard() {
  const [d, setD] = useState(null);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let live = true;
    if (PREVIEW_BYPASS_AUTH) return void 0;
    mailApi.act("aiusage", { id: "jobs", t: Date.now() }).then((r) => { if (live && r && r.ok) setD(r); }).catch(() => {});
    return () => { live = false; };
  }, [tick]);
  const n = (x) => Math.round(Number(x) || 0).toLocaleString("en-AU");
  const week = d ? (d.week || []).reduce((t, r) => ({ calls: t.calls + (r.calls || 0), neurons: t.neurons + (r.neurons || 0) }), { calls: 0, neurons: 0 }) : { calls: 0, neurons: 0 };
  return devCard("Neuron Counter", sxIcon("Gauge"), [
    ["Today", d ? `${n(d.today.neurons)} of ${n(d.free)} Neurons, ${n(d.today.calls)} checks` : "Reading"],
    ["Last 7 Days", d ? `${n(week.neurons)} Neurons, ${n(week.calls)} checks` : "Reading"],
    ["Tokens Today", d ? `${n(d.today.tin)} in, ${n(d.today.tout)} out` : "Reading"]
  ], [{ label: "Refresh", aria: "Refresh neuron counter", onClick: () => { setD(null); setTick((x) => x + 1); } }]);
}

function TimesheetSyncCard() {
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState("");
  const dmy = (iso) => iso ? iso.split("-").reverse().join(".") : "";
  const describe = (r) => r && r.count ? `${r.count} timesheets for ${r.people} people saved, ${dmy(r.earliest)} to ${dmy(r.latest)}` : "";
  useEffect(() => {
    let live = true;
    timesheetApi.status().then((r) => { if (live) setSaved(describe(r)); }).catch(() => {});
    return () => { live = false; };
  }, []);
  const check = async () => {
    setBusy(true);
    setNote("");
    try {
      const r = await timesheetApi.probe();
      setNote((r.lines || []).join(" ") || "Xero sent nothing back.");
    } catch (e) {
      setNote(`Could not check drafts. ${String(e && e.message || e).slice(0, 200)}`);
    }
    setBusy(false);
  };
  const auto = async () => {
    setBusy(true);
    setNote("");
    try {
      const r = await timesheetApi.autoRun();
      setNote((r.actions || []).join(" ") || "Nothing to do.");
    } catch (e) {
      setNote(`Could not run the automatic timesheets. ${String(e && e.message || e).slice(0, 200)}`);
    }
    setBusy(false);
  };
  const run = async () => {
    setBusy(true);
    setNote("");
    try {
      const r = await timesheetApi.sync();
      if (r.ok === false) throw new Error(r.error || "Xero did not answer");
      const kinds = Object.entries(r.byStatus || {}).map(([k, v]) => `${k.charAt(0)}${k.slice(1).toLowerCase()} ${v}`).join(", ");
      const held = r.rawCount ? ` Xero holds ${r.rawCount} timesheets in all for ${r.rawPeople} people, the earliest starting ${dmy(r.rawEarliest)}.` : "";
      setNote(r.saved ? `Saved ${r.saved} timesheets for ${r.people} people, ${dmy(r.earliest)} to ${dmy(r.latest)}.${kinds ? ` ${kinds}.` : ""}${held}` : `Xero has no timesheets from 1 January 2026 for the people in Reservoir.${held}`);
      setSaved("");
    } catch (e) {
      setNote(`Could not sync timesheets. ${String(e && e.message || e).slice(0, 300)}`);
    }
    setBusy(false);
  };
  return devCard("Timesheet Sync", sxIcon("Clock"), [["Xero Timesheets", note || saved || "Every timesheet since 1 January 2026, read from Xero into Reservoir"]], [
    { label: busy ? "Working" : "Sync Timesheets", aria: "Sync timesheets from Xero", onClick: run, disabled: busy },
    { label: "Check Drafts", aria: "Check which timesheets Xero sends, drafts included", onClick: check, disabled: busy },
    { label: busy ? "Working" : "Auto Run", aria: "Run the automatic timesheets now", onClick: auto, disabled: busy }
  ]);
}

function AroFloTestCard() {
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [jobNo, setJobNo] = useState("");
  const push = async () => {
    if (busy || !jobNo.trim()) return;
    setBusy(true);
    setNote("");
    try {
      const r = await arofloApi.pushTest(jobNo.trim());
      if (r.error) throw new Error(r.error);
      const lines = [...(r.log || []), ...(r.attempts || []).map((a) => `${a.label}, ${a.method} ${a.path}, answered ${a.status}${a.allow ? `, allows ${a.allow}` : ""}${a.body ? `: ${String(a.body).slice(0, 120)}` : ""}`), r.ok ? `Something was accepted (note ${r.noteOk ? "yes" : "no"}, document ${r.docOk ? "yes" : "no"}).` : "Nothing was accepted."];
      setNote(lines.join("\n"));
    } catch (e) {
      setNote(`Push test failed. ${String(e && e.message || e).slice(0, 300)}`);
    }
    setBusy(false);
  };
  const leaveTest = async () => {
    if (busy) return;
    setBusy(true);
    setNote("");
    try {
      const r = await arofloApi.overheadTest("2027-01-22", "2027-01-28");
      if (r.error) throw new Error(r.error);
      setNote([...(r.log || []), r.ok ? "Done. AroFlo accepted it." : "AroFlo did not accept it."].join("\n"));
    } catch (e) {
      setNote(`Leave test failed. ${String(e && e.message || e).slice(0, 300)}`);
    }
    setBusy(false);
  };
  const taskEntry = async () => {
    if (busy || !jobNo.trim()) return;
    setBusy(true);
    setNote("");
    try {
      const r = await arofloApi.taskEntryTest(jobNo.trim(), "2026-12-10", "07:30", "11:00");
      if (r.error) throw new Error(r.error);
      setNote([...(r.log || []), r.ok ? "Done. AroFlo accepted it." : "AroFlo did not accept it."].join("\n"));
    } catch (e) {
      setNote(`Task entry test failed. ${String(e && e.message || e).slice(0, 300)}`);
    }
    setBusy(false);
  };
  const run = async () => {
    setBusy(true);
    setNote("");
    try {
      const r = await arofloApi.test();
      if (r.error) throw new Error(r.error);
      setNote(`AroFlo answered ${r.status}${r.ok ? ", connected" : ", not connected"}. ${String(r.body || "").slice(0, 400)}`);
    } catch (e) {
      setNote(`Could not reach AroFlo. ${String(e && e.message || e).slice(0, 300)}`);
    }
    setBusy(false);
  };
  return devCard("AroFlo", jsx(I_AroFlo, { className: "sx-icon" }), [["Connection Test", note || "Test AroFlo reads only. Push Test tries to add a note and a small test PDF to the job number below."]], [
    { label: busy ? "Working" : "Test AroFlo", aria: "Test the AroFlo connection", onClick: run, disabled: busy },
    { label: busy ? "Working" : "Push Test", aria: "Push a test note and document to the job", onClick: push, disabled: busy || !jobNo.trim() },
    { label: busy ? "Working" : "Leave Test", aria: "Try to put annual leave on my AroFlo calendar for 09.12.2026", onClick: leaveTest, disabled: busy },
    { label: busy ? "Working" : "Task Entry", aria: "Put a calendar entry on the job number above for 10.12.2026, 7:30am to 11am", onClick: taskEntry, disabled: busy || !jobNo.trim() }
  ], jsxs("label", { className: "input-field-label", children: ["Job Number", jsx("input", { className: "xin", "aria-label": "Job number to push the test to", value: jobNo, onChange: (e) => setJobNo(e.target.value) })] }));
}

// Reduces a chosen logo to at most 1200 pixels wide and returns it as a PNG data URL, keeping transparency.
function resizeLogo(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1200 / img.width);
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(img.width * k));
      c.height = Math.max(1, Math.round(img.height * k));
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/png"));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("That file could not be read as a picture.")); };
    img.src = url;
  });
}

// Logo Maker. Drop a logo picture, the plain background is removed, it is squared to 224px and filed in Client Logos Avatars.
function mxCutBackground(im) {
  const w0 = im.naturalWidth, h0 = im.naturalHeight;
  const sc = Math.min(1, 900 / Math.max(w0, h0)), W = Math.max(1, Math.round(w0 * sc)), H = Math.max(1, Math.round(h0 * sc));
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(im, 0, 0, W, H);
  const img = g.getImageData(0, 0, W, H), d = img.data;
  const r = [], gg = [], b = [];
  const take = (x, y) => { const i = (y * W + x) * 4; if (d[i + 3] > 40) { r.push(d[i]); gg.push(d[i + 1]); b.push(d[i + 2]); } };
  for (let x = 0; x < W; x++) { take(x, 0); take(x, H - 1); }
  for (let y = 0; y < H; y++) { take(0, y); take(W - 1, y); }
  const med = (a) => a.length ? a.sort((m, n) => m - n)[a.length >> 1] : 255;
  const bg = [med(r), med(gg), med(b)];
  const near = (i) => d[i + 3] < 20 || Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]) < 60;
  const seen = new Uint8Array(W * H), stack = [];
  const push = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= H) return; const k = y * W + x; if (seen[k]) return; if (!near(k * 4)) return; seen[k] = 1; stack.push(k); };
  for (let x = 0; x < W; x++) { push(x, 0); push(x, H - 1); }
  for (let y = 0; y < H; y++) { push(0, y); push(W - 1, y); }
  while (stack.length) { const k = stack.pop(), x = k % W, y = (k - x) / W; push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1); }
  let l = W, t = H, rr = -1, bb = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = y * W + x; if (seen[k]) d[k * 4 + 3] = 0; else { if (x < l) l = x; if (x > rr) rr = x; if (y < t) t = y; if (y > bb) bb = y; } }
  if (rr < l || bb < t) return "";
  g.putImageData(img, 0, 0);
  const N = 224, pad = Math.round(N * 0.1), o = document.createElement("canvas");
  o.width = N; o.height = N;
  const og = o.getContext("2d");
  og.imageSmoothingQuality = "high";
  const sw = rr - l + 1, sh = bb - t + 1, k = Math.min((N - 2 * pad) / sw, (N - 2 * pad) / sh);
  og.drawImage(c, l, t, sw, sh, (N - sw * k) / 2, (N - sh * k) / 2, sw * k, sh * k);
  return o.toDataURL("image/png");
}

function LogoMakerDialog({ onClose }) {
  const [over, setOver] = useState(false);
  const [made, setMade] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const take = async (file) => {
    if (!file) return;
    setMsg(""); setMade("");
    if (!/^image\//.test(file.type || "")) { setMsg("That is not a picture."); return; }
    let url = "";
    try {
      url = URL.createObjectURL(file);
      const im = await mxLoadImg(url);
      const out = mxCutBackground(im);
      if (!out) { setMsg("Nothing was left after the background came off."); return; }
      setMade(out);
      setName(String(file.name || "").replace(/\.[^.]*$/, "").replace(/[^A-Za-z0-9 &._-]/g, " ").replace(/\s+/g, " ").trim().slice(0, 40));
    } catch (e) { setMsg("That picture could not be opened here."); }
    finally { if (url) URL.revokeObjectURL(url); }
  };
  const save = async () => {
    if (!made || !name.trim() || busy) return;
    setBusy(true); setMsg("");
    try {
      const r = PREVIEW_BYPASS_AUTH ? { ok: true } : await mailApi.act("avatarsave", { id: "tayler", name: name.trim(), data: made });
      if (r && r.ok) { setMsg("Saved as " + name.trim() + ".png"); setMade(""); setName(""); } else setMsg((r && r.error) || "It did not save.");
    } catch (e) { setMsg("It did not save."); }
    setBusy(false);
  };
  return lbdDialog({ title: "Logo Maker", icon: iconLibrary("Upload"), body: [
    jsxs("div", { className: "lbd-drop" + (over ? " over" : ""), role: "button", tabIndex: 0, "aria-label": "Choose a logo", onClick: () => pickFile(take, "image/*"), onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pickFile(take, "image/*"); } }, onDragOver: (e) => { e.preventDefault(); setOver(true); }, onDragLeave: () => setOver(false), onDrop: (e) => { e.preventDefault(); setOver(false); take(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]); }, children: [
      jsxs("div", { children: [jsx("span", { children: made ? "Logo ready" : "Drop a logo here, or tap to choose one" }), jsx("small", { children: "The plain background comes off and it is squared to 224 pixels" })] }),
      made ? jsx("img", { src: made, alt: "Logo", width: 56, height: 56 }) : null,
      jsx(iconLibrary("Upload"), { strokeWidth: 1.2, absoluteStrokeWidth: true })
    ] }, "drop"),
    made ? jsxs("label", { className: "input-field-label", children: ["File name", jsx("input", { className: "xin", "aria-label": "File name", value: name, onChange: (e) => setName(e.target.value) })] }, "name") : null,
    msg ? jsx("p", { children: msg }, "msg") : null
  ], onCancel: onClose, okLabel: "Save", onOk: save, okOff: busy || !made || !name.trim() });
}

// Login As. Lists the current team, and choosing a person starts View As for them straight away, at the access level last used for that person.
function LoginAsDialog({ onClose }) {
  const { rows, error } = useXeroStaff();
  const [picking, setPicking] = useState(false);
  const [key, setKey] = useState("");
  const current = (rows || []).filter((x) => (x.status === "ACTIVE" || !x.status) && x.name).sort((a, b) => staffShown(a).localeCompare(staffShown(b)));
  // The list never waits on access levels. The person's level is looked up only when they are chosen, and if Entra cannot answer, the level last used for that person (Access3 if none) is used so Login As still opens.
  const choose = async () => {
    const person = current.find((e) => (e.id || e.name) === key);
    if (!person || !person.email || picking) return;
    const email = String(person.email).toLowerCase();
    let tier = viewAsTierFor(person.name);
    if (!PREVIEW_BYPASS_AUTH) {
      setPicking(true);
      try {
        const r = await profileApi("/api/access/tiers");
        if (r && r.ok && r.tiers && r.tiers[email]) tier = r.tiers[email];
      } catch (e) { /* keep the remembered level */ }
    }
    onClose();
    startViewAs({ name: person.name, display: staffShown(person), email, tier });
  };
  const status = error || (rows === null ? "Reading team" : picking ? "Opening" : "");
  return lbdDialog({ title: "Login As", icon: iconLibrary("Users"), lines: status || void 0, body: rows && !picking ? jsxs("label", { className: "input-field-label", children: ["Team Member", jsxs("select", { className: "xin", "aria-label": "Login as", value: key, onChange: (e) => setKey(e.target.value), children: [
    jsx("option", { value: "", children: "Select Team Member" }),
    ...current.map((e) => jsx("option", { value: e.id || e.name, disabled: !e.email, children: staffShown(e) }, e.id || e.name))
  ] })] }) : [], onCancel: onClose, okLabel: "Login As", onOk: choose, okOff: !key || picking });
}

// A list card of tools: each row opens one tool.
const toolList = (title, icon, tools, onOpen) => jsxs("section", { className: "surface lbd-blank-card", "aria-label": title, children: [
  jsx("div", { className: "card-heading", children: heading(title, jsx(icon, { className: "sx-icon" })) }),
  jsx("div", { className: "lbd-rows card-rows", children: tools.map(([id, label]) => jsxs("button", { type: "button", className: "lbd-row", "aria-label": label, onClick: () => onOpen(id), children: [jsx("span", { className: "lbd-row-text", children: jsx("span", { children: label }) }), lbdChevron()] }, id)) })
] });

// The calls behind Project Siphon.
const siphonPost = (path, body) => profileApi(path, { method: "POST", body: JSON.stringify(body || {}) });
const siphonApi = {
  sweeps: () => profileApi("/api/aroflo/siphon-sweeps"),
  read: () => profileApi("/api/aroflo/tasks-read"),
  count: () => profileApi("/api/aroflo/tasks-count"),
  list: (status, page) => siphonPost("/api/aroflo/tasks-list", { status, page }),
  detail: () => siphonPost("/api/aroflo/tasks-detail")
};
const SIPHON_STATUSES = [-1, 0, 1, 2, 3, 4];
const siphonRow = (label, value) => jsxs("div", { className: "xnote", children: [jsx("small", { className: "xnh", children: label }), jsx("p", { children: value })] }, label);
// The first rows of the tasks table, every column, scrolling sideways.
const siphonGrid = (stat) => !stat.rows.length ? null : jsx("div", { className: "sj-grid", children: jsxs("table", { children: [
  jsx("thead", { children: jsx("tr", { children: stat.names.map((n) => jsx("th", { children: n }, n)) }) }),
  jsx("tbody", { children: stat.rows.map((r, i) => jsx("tr", { children: r.map((v, j) => jsx("td", { title: v, children: v }, j)) }, i)) })
] }) });

// Siphon Stage 3, the AroFlo tasks table. Read Table shows the tasks in the table, its columns and the first 20 rows. Count shows AroFlo's total beside the table's. Populate Table reads AroFlo's task list one status and page at a time, then reads each task not yet read in full, 8 at a time, waiting a minute and carrying on when AroFlo says slow down.
function SiphonStageCard({ onClose }) {
  const [phase, setPhase] = useState("");
  const [err, setErr] = useState("");
  const [stat, setStat] = useState(null);
  const [count, setCount] = useState(null);
  const [prog, setProg] = useState(null);
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));
  const answered = (r) => { if (!r || r.ok === false) throw new Error((r && r.error) || "AroFlo did not answer."); return r; };
  const run = async (label, work) => {
    if (phase) return;
    setErr("");
    setPhase(label);
    try { await work(); } catch (e) { setErr(String(e && e.message || e).slice(0, 300)); }
    setPhase("");
  };
  const readTable = async () => { const r = answered(await siphonApi.read()); setStat({ projects: r.projects, columns: r.columns, filled: r.filled, names: r.names || [], rows: r.rows || [] }); };
  const countTasks = async () => { setCount(null); const r = answered(await siphonApi.count()); setCount({ aroflo: r.aroflo, table: r.table }); };
  const wait = async () => { setPhase("AroFlo is limiting how fast it can be asked, waiting a minute"); await pause(60000); };
  const populate = async () => {
    setProg(null);
    setCount(null);
    let found = 0, problems = [], done = 0;
    for (const st of SIPHON_STATUSES) {
      let pg = 1, more = true;
      while (more) {
        setPhase(`Reading the AroFlo task list, group ${SIPHON_STATUSES.indexOf(st) + 1} of 6, page ${pg}`);
        const r = await siphonApi.list(st, pg);
        if (r && r.limited) { await wait(); continue; }
        answered(r);
        found += r.found || 0;
        more = !!r.more;
        pg++;
      }
    }
    let left = 1;
    while (left > 0) {
      setPhase(`Reading each task in full, ${done} done`);
      const r = await siphonApi.detail();
      if (!r || r.ok === false && !r.limited) answered(r);
      problems = problems.concat(r.problems || []);
      done += r.did || 0;
      left = r.left;
      setProg({ found, total: r.total, left, problems });
      if (r.limited) await wait();
      else if (!r.did && left > 0) throw new Error("AroFlo did not answer.");
    }
    await readTable();
    await countTasks();
  };
  const verdict = (c) => c.table === c.aroflo ? "The two counts match" : c.table < c.aroflo ? `${c.aroflo - c.table} missing from the table` : `The table holds ${c.table - c.aroflo} more than AroFlo`;
  const button = (label, aria, onClick) => jsx("button", { type: "button", className: "abtn main-action", "aria-label": aria, disabled: !!phase || PREVIEW_BYPASS_AUTH, onClick, children: label });
  return jsxs("section", { className: "surface lbd-blank-card", "aria-label": "Siphon Stage 3", children: [
    jsxs("div", { className: "card-heading", children: [
      heading("Siphon Stage 3", jsx(I_Refresh, { className: "sx-icon" })),
      jsx("span", { className: "xhb", children: jsx("button", { type: "button", className: "ibtn", "aria-label": "Close Siphon Stage 3", onClick: onClose, children: jsx(I_Close, { strokeWidth: 1.4 }) }) })
    ] }),
    phase ? siphonRow("Working", phase) : null,
    err ? siphonRow("Stopped", err) : null,
    count ? jsxs(Fragment, { children: [siphonRow("Tasks In AroFlo", String(count.aroflo)), siphonRow("Tasks In The Table", String(count.table)), siphonRow("Result", verdict(count))] }) : null,
    stat ? jsxs(Fragment, { children: [count ? null : siphonRow("Tasks In The Table", String(stat.projects)), siphonRow("Total Columns", String(stat.columns)), siphonRow("Columns With A Value", String(stat.filled))] }) : null,
    stat ? siphonGrid(stat) : null,
    prog ? jsxs(Fragment, { children: [siphonRow("Tasks Found In AroFlo", String(prog.found)), siphonRow("Tasks Read In Full", `${prog.total - prog.left} of ${prog.total}`), siphonRow("Not Read", prog.problems.length ? prog.problems.join("\n") : "0")] }) : null,
    jsxs("div", { className: "xtiles", children: [
      button("Read Table", "Read the AroFlo tasks table", () => run("Reading the table", readTable)),
      button("Count", "Count the tasks in AroFlo and in the table", () => run("Counting", countTasks)),
      button("Populate Table", "Fill the tasks table from AroFlo", () => run("Starting", populate))
    ] })
  ] });
}

// AROFLO PROJECTS: what each 1am and 1pm sweep did, newest first. The sweep adds new AroFlo projects to the table and rewrites the cells of the projects AroFlo says changed; a sweep that was cut short says why.
function AroFloProjectsCard({ onClose }) {
  const live = !PREVIEW_BYPASS_AUTH;
  const [sweeps, setSweeps] = useState(null);
  const [error, setError] = useState(live ? "" : "Not available in preview");
  useEffect(() => {
    if (!live) return void 0;
    let on = true;
    siphonApi.sweeps().then((r) => {
      if (!on) return;
      if (!r || r.ok === false) setError((r && r.error) || "The sweep results did not load.");
      else setSweeps(r.sweeps || []);
    }).catch(() => { if (on) setError("The sweep results did not load."); });
    return () => { on = false; };
  }, [live]);
  const part = (added, changed, synced, cells) => [`${added} added`, `${changed} changed in AroFlo`, `${synced} read`, `${cells} cells rewritten`].join(", ");
  const summary = (w) => ["Projects: " + part(w.added, w.changed, w.synced, w.cells), w.task_added === null || w.task_added === undefined ? "" : "Tasks: " + part(w.task_added, w.task_changed, w.task_synced, w.task_cells), w.error || "", w.problems ? "Left alone: " + w.problems : ""].filter(Boolean).join("\n");
  const rows = (sweeps || []).flatMap((w) => [
    jsxs("div", { className: "lbd-row", children: [
      lbdDateTile(w.slot.slice(0, 10)),
      jsx("span", { className: "lbd-row-text", children: jsx("span", { children: w.slot.endsWith(" 01") ? "1am sweep" : "1pm sweep" }) }),
      jsx("small", { className: "lbd-row-note", children: w.ok ? "Finished" : "Cut short" })
    ] }, "r" + w.id),
    jsxs("div", { className: "xnote", children: [jsx("small", { className: "xnh", children: fmtStamp(new Date(w.at)) }), jsx("p", { children: summary(w) })] }, "n" + w.id)
  ]);
  return jsxs("section", { className: "surface lbd-blank-card", "aria-label": "AroFlo Projects", children: [
    jsxs("div", { className: "card-heading", children: [
      heading("AroFlo Projects", jsx(I_Refresh, { className: "sx-icon" })),
      jsx("span", { className: "xhb", children: jsx("button", { type: "button", className: "ibtn", "aria-label": "Close AroFlo Projects", onClick: onClose, children: jsx(I_Close, { strokeWidth: 1.4 }) }) })
    ] }),
    error ? jsx("div", { className: "xempty", children: error }) : sweeps === null ? jsx("div", { className: "xempty", children: "Loading" }) : rows.length ? jsx("div", { className: "lbd-rows card-rows", children: rows }) : jsx("div", { className: "xempty", children: "No sweep has run yet. The first runs at 1am or 1pm." })
  ] });
}

// SANDBOX: the tool list, the two tools that open as popups and the two Project Siphon cards that take the list's place.
function SandboxView({ onTool }) {
  const [popup, setPopup] = useState("");
  const [card, setCard] = useState("");
  const open = (id) => { if (id === "loginas" || id === "logomaker") setPopup(id); else if (id === "aroprojects" || id === "siphon3") setCard(id); else onTool(id); };
  return jsxs("div", { className: "xcompcol xscroll", children: [
    card === "aroprojects" ? jsx(AroFloProjectsCard, { onClose: () => setCard("") }) : card === "siphon3" ? jsx(SiphonStageCard, { onClose: () => setCard("") }) : jsxs(Fragment, { children: [
      toolList("Sandbox", iconLibrary("TestTag"), SANDBOX_TOOLS, open),
      toolList("Project Siphon", iconLibrary("Download"), SIPHON_TOOLS, open)
    ] }),
    popup === "loginas" ? jsx(LoginAsDialog, { onClose: () => setPopup("") }) : null,
    popup === "logomaker" ? jsx(LogoMakerDialog, { onClose: () => setPopup("") }) : null
  ] });
}

// DEVELOPMENT: the cards, headed by the app and Worker version.
function DevelopmentView({ onTool }) {
  const ver = String(APP_VERSION).replace(/^Reservoir-/, "");
  const [workerNo, setWorkerNo] = useState("");
  useEffect(() => {
    let live = true;
    accessApi.mine().then((d) => { if (live && d && d.worker) setWorkerNo(String(d.worker).split("-").pop()); }).catch(() => {});
    return () => { live = false; };
  }, []);
  return jsxs("div", { className: "xcompcol xscroll", children: [
    jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Development", children: jsx("div", { className: "card-heading", children: heading(`Development ${ver}${workerNo ? " Worker " + workerNo : ""}`, sxIcon("cogs")) }) }),
    jsx(XeroCard, { onOpenStaff: () => onTool("xerostaff") }),
    jsx(FilesCard, {}),
    jsx(LeaveSyncCard, {}),
    jsx(NamesSyncCard, {}),
    jsx(TimesheetSyncCard, {}),
    jsx(NeuronCard, {}),
    jsx(AroFloTestCard, {}),
    jsx(LaunchCard, {})
  ] });
}

// The sixteen function tiles: Dashboard, Icons, Components and Weir first, then the rest in their old order.
const TILES_TOP = [["Dashboard", I_Dash, "dashboard"], ["Icons", iconLibrary("grid"), "icons"], ["Reservoir", I_Reservoir, "components"], ["Weir", I_Weir]];
const TILES_REST = [["Cloudflare", I_Cloudflare], ["GitHub", I_GitHub], ["Redbark", I_Redbark], ["Microsoft", I_Microsoft], ["Xero", I_Xero], ["AroFlo", I_AroFlo], ["ElevenLabs", I_ElevenLabs], ["Geoscape", I_Geoscape], ["Open-Meteo", I_OpenMeteo], ["Traccar", I_Traccar], ["Sandbox", iconLibrary("TestTag"), "sandbox"], ["Development", iconLibrary("cogs"), "development"]];
const TILES = [...TILES_TOP, ...TILES_REST];

// Which tile the Wall had open. Kept here so coming back from a tool screen opens the same tile, and the Xero sign in return (the address carries xero=) opens Development.
let WALL_VIEW = "dashboard";

function SinajeeDashboard({ nav, bell, onTool }) {
  const title = COMPONENT;

  const header = jsx(SinajeeTopBar, { nav, bell });
  const navBar = jsx(LbdMenuBar, { nav, self: CID.sinajee });
  const [view, setView0] = useState(() => {
    try { if (/[?&]xero=/.test(window.location.search)) WALL_VIEW = "development"; } catch (e) { /* no address to read */ }
    return WALL_VIEW;
  });
  const setView = (v) => { WALL_VIEW = v; setView0(v); };
  const [pick, setPick] = useState("");
  const tileGrid = (list, label) => jsx("section", { className: "shortcuts", "aria-label": label, children: list.map(([label, Icon, key], i) => jsxs("button", { type: "button", className: key && key === view ? "tile on" : "tile", "aria-current": key && key === view ? "page" : void 0, "aria-label": label || "Blank tile", onClick: key ? () => setView(key) : void 0, children: [jsx("span", { className: "sjbox", children: Icon ? jsx(Icon, { strokeWidth: 1.2, absoluteStrokeWidth: true }) : null }), jsx("span", { children: label })] }, i)) });
  const leftColumn = lbdLeftColumn({ title, row: tileGrid(TILES, title) });
  const rightHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Stuff 'n' Things", children: jsx("div", { className: "card-heading", children: heading("Stuff 'n' Things", sxIcon("calendar")) }) });
  const rightBody = jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": "Stuff 'n' Things" });
  const help = jsx("section", { className: "rc-help surface lbd-blank-card xf", "aria-label": "Blank card" });
  const compHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Reservoir Components", children: jsx("div", { className: "card-heading", children: heading("Reservoir Components", jsx(I_Reservoir, { className: "sx-icon" })) }) });
  const compTiles = jsx("section", { className: "shortcuts xcomp", "aria-label": "Components", children: Object.keys(COMPONENT_ICON).map((n) => jsx("button", { type: "button", className: pick === n ? "tile on" : "tile", "aria-label": n, "aria-pressed": pick === n, title: n, onClick: () => setPick(n), children: jsx("span", { className: "sjbox", children: jsx(COMPONENT_ICON[n], { strokeWidth: 1.2, absoluteStrokeWidth: true }) }) }, n)) });
  const compBody = jsx("section", { className: "rc-body surface lbd-blank-card", "aria-label": pick || "Component" });
  const compCol = jsxs("div", { className: "xcompcol", children: [compHead, compTiles, compBody] });
  // ICON LIBRARY: three cards like every right hand screen. The header card and the LBD Icons subheader stay put; only the icons scroll, inside the body card. Every icon in the Little Black Dress library, A to Z, six to a row, each with the file name it is saved under (name.svg). The icons in ICON_SECTIONS sit under their own subheader after the general icons.
  const sectioned = ICON_SECTIONS.flatMap(([, names]) => names), allIcons = iconLibraryNames();
  const iconGrid = (names) => jsx("div", { className: "shortcuts xicons", children: names.map((n) => jsxs("div", { className: "tile", title: n + ".svg", children: [jsx(iconLibrary(n), {}), jsx("span", { children: n + ".svg" })] }, n)) });
  const iconsHead = jsx("section", { className: "surface lbd-blank-card lbd-rhead", "aria-label": "Icon Library", children: jsx("div", { className: "card-heading", children: heading("Icon Library", jsx(iconLibrary("grid"), { className: "sx-icon" })) }) });
  const iconsBody = jsxs("section", { className: "rc-body xicbody surface lbd-blank-card", "aria-label": "LBD Icons", children: [
    lbdSubhead(iconLibrary("grid"), "LBD Icons"),
    jsxs("div", { className: "xiconscroll", children: [iconGrid(allIcons.filter((n) => !sectioned.includes(n))), ICON_SECTIONS.map(([title, names]) => jsxs(Fragment, { children: [lbdSubhead(iconLibrary("grid"), title), iconGrid(allIcons.filter((n) => names.includes(n)))] }, title))] })
  ] });
  const rightCards = view === "components" ? [compCol] : view === "icons" ? [iconsHead, iconsBody, help] : view === "sandbox" ? [jsx(SandboxView, { onTool }, "sandbox")] : view === "development" ? [jsx(DevelopmentView, { onTool }, "development")] : [rightHead, rightBody, help];
  return jsxs("div", { className: "sx sjn lbd-screen-background", children: [
    jsx("style", { children: SJN_CSS }),
    lbdPage(header, [
      navBar,
      leftColumn,
      jsxs("div", { className: "column xf", children: [jsx(SinajeeTasks, {})] }),
      jsx(LbdUpdatesSlot, { children: rightCards })
    ])
  ] });
}

Object.assign(RSV, { SinajeeDashboard });
