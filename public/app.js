(()=>{'use strict';
const ICONS={"grid":{"w":512,"h":512,"d":["M448 96l0 128-160 0 0-128 160 0zm0 192l0 128-160 0 0-128 160 0zM224 224L64 224 64 96l160 0 0 128zM64 288l160 0 0 128L64 416l0-128zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"]},"cells":{"w":512,"h":512,"d":["M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm88 64l0 64-88 0 0-64 88 0zm56 0l88 0 0 64-88 0 0-64zm240 0l0 64-88 0 0-64 88 0zM64 224l88 0 0 64-88 0 0-64zm232 0l0 64-88 0 0-64 88 0zm64 0l88 0 0 64-88 0 0-64zM152 352l0 64-88 0 0-64 88 0zm56 0l88 0 0 64-88 0 0-64zm240 0l0 64-88 0 0-64 88 0z"]},"sync":{"w":512,"h":512,"d":["M105.1 202.6c7.7-21.8 20.2-42.3 37.8-59.8c62.5-62.5 163.8-62.5 226.3 0L386.3 160 352 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l111.5 0c0 0 0 0 0 0l.4 0c17.7 0 32-14.3 32-32l0-112c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 35.2L414.4 97.6c-87.5-87.5-229.3-87.5-316.8 0C73.2 122 55.6 150.7 44.8 181.4c-5.9 16.7 2.9 34.9 19.5 40.8s34.9-2.9 40.8-19.5zM39 289.3c-5 1.5-9.8 4.2-13.7 8.2c-4 4-6.7 8.8-8.1 14c-.3 1.2-.6 2.5-.8 3.8c-.3 1.7-.4 3.4-.4 5.1L16 432c0 17.7 14.3 32 32 32s32-14.3 32-32l0-35.1 17.6 17.5c0 0 0 0 0 0c87.5 87.4 229.3 87.4 316.7 0c24.4-24.4 42.1-53.1 52.9-83.8c5.9-16.7-2.9-34.9-19.5-40.8s-34.9 2.9-40.8 19.5c-7.7 21.8-20.2 42.3-37.8 59.8c-62.5 62.5-163.8 62.5-226.3 0l-.1-.1L125.6 352l34.4 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L48.4 288c-1.6 0-3.2 .1-4.8 .3s-3.1 .5-4.6 1z"]},"user":{"w":448,"h":512,"d":["M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512l388.6 0c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304l-91.4 0z"]},"help":{"w":512,"h":512,"d":["M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM169.8 165.3c7.9-22.3 29.1-37.3 52.8-37.3l58.3 0c34.9 0 63.1 28.3 63.1 63.1c0 22.6-12.1 43.5-31.7 54.8L280 264.4c-.2 13-10.9 23.6-24 23.6c-13.3 0-24-10.7-24-24l0-13.5c0-8.6 4.6-16.5 12.1-20.8l44.3-25.4c4.7-2.7 7.6-7.7 7.6-13.1c0-8.4-6.8-15.1-15.1-15.1l-58.3 0c-3.4 0-6.4 2.1-7.5 5.3l-.4 1.2c-4.4 12.5-18.2 19-30.6 14.6s-19-18.2-14.6-30.6l.4-1.2zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"]},"calc":{"w":384,"h":512,"d":["M64 0C28.7 0 0 28.7 0 64L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-384c0-35.3-28.7-64-64-64L64 0zM96 64l192 0c17.7 0 32 14.3 32 32l0 32c0 17.7-14.3 32-32 32L96 160c-17.7 0-32-14.3-32-32l0-32c0-17.7 14.3-32 32-32zm32 160a32 32 0 1 1 -64 0 32 32 0 1 1 64 0zM96 352a32 32 0 1 1 0-64 32 32 0 1 1 0 64zM64 416c0-17.7 14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32zM192 256a32 32 0 1 1 0-64 32 32 0 1 1 0 64zm32 64a32 32 0 1 1 -64 0 32 32 0 1 1 64 0zm64-64a32 32 0 1 1 0-64 32 32 0 1 1 0 64zm32 64a32 32 0 1 1 -64 0 32 32 0 1 1 64 0zM288 448a32 32 0 1 1 0-64 32 32 0 1 1 0 64z"]},"shield":{"w":512,"h":512,"d":["M256 0c4.6 0 9.2 1 13.4 2.9L457.7 82.8c22 9.3 38.4 31 38.3 57.2c-.5 99.2-41.3 280.7-213.6 363.2c-16.7 8-36.1 8-52.8 0C57.3 420.7 16.5 239.2 16 140c-.1-26.2 16.3-47.9 38.3-57.2L242.7 2.9C246.8 1 251.4 0 256 0zm0 66.8l0 378.1C394 378 431.1 230.1 432 141.4L256 66.8s0 0 0 0z"]},"lock":{"w":448,"h":512,"d":["M144 144l0 48 160 0 0-48c0-44.2-35.8-80-80-80s-80 35.8-80 80zM80 192l0-48C80 64.5 144.5 0 224 0s144 64.5 144 144l0 48 16 0c35.3 0 64 28.7 64 64l0 192c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 256c0-35.3 28.7-64 64-64l16 0z"]},"truck":{"w":640,"h":512,"d":["M112 0C85.5 0 64 21.5 64 48l0 48L16 96c-8.8 0-16 7.2-16 16s7.2 16 16 16l48 0 208 0c8.8 0 16 7.2 16 16s-7.2 16-16 16L64 160l-16 0c-8.8 0-16 7.2-16 16s7.2 16 16 16l16 0 176 0c8.8 0 16 7.2 16 16s-7.2 16-16 16L64 224l-48 0c-8.8 0-16 7.2-16 16s7.2 16 16 16l48 0 144 0c8.8 0 16 7.2 16 16s-7.2 16-16 16L64 288l0 128c0 53 43 96 96 96s96-43 96-96l128 0c0 53 43 96 96 96s96-43 96-96l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-64 0-32 0-18.7c0-17-6.7-33.3-18.7-45.3L512 114.7c-12-12-28.3-18.7-45.3-18.7L416 96l0-48c0-26.5-21.5-48-48-48L112 0zM544 237.3l0 18.7-128 0 0-96 50.7 0L544 237.3zM160 368a48 48 0 1 1 0 96 48 48 0 1 1 0-96zm272 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0z"]},"warehouse":{"w":640,"h":512,"d":["M0 488L0 171.3c0-26.2 15.9-49.7 40.2-59.4L308.1 4.8c7.6-3.1 16.1-3.1 23.8 0L599.8 111.9c24.3 9.7 40.2 33.3 40.2 59.4L640 488c0 13.3-10.7 24-24 24l-48 0c-13.3 0-24-10.7-24-24l0-264c0-17.7-14.3-32-32-32l-384 0c-17.7 0-32 14.3-32 32l0 264c0 13.3-10.7 24-24 24l-48 0c-13.3 0-24-10.7-24-24zm488 24l-336 0c-13.3 0-24-10.7-24-24l0-56 384 0 0 56c0 13.3-10.7 24-24 24zM128 400l0-64 384 0 0 64-384 0zm0-96l0-80 384 0 0 80-384 0z"]},"clock":{"w":512,"h":512,"d":["M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120l0 136c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2 280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"]},"boxes":{"w":576,"h":512,"d":["M248 0L208 0c-26.5 0-48 21.5-48 48l0 112c0 35.3 28.7 64 64 64l128 0c35.3 0 64-28.7 64-64l0-112c0-26.5-21.5-48-48-48L328 0l0 80c0 8.8-7.2 16-16 16l-48 0c-8.8 0-16-7.2-16-16l0-80zM64 256c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-128c0-35.3-28.7-64-64-64l-40 0 0 80c0 8.8-7.2 16-16 16l-48 0c-8.8 0-16-7.2-16-16l0-80-40 0zM352 512l160 0c35.3 0 64-28.7 64-64l0-128c0-35.3-28.7-64-64-64l-40 0 0 80c0 8.8-7.2 16-16 16l-48 0c-8.8 0-16-7.2-16-16l0-80-40 0c-15 0-28.8 5.1-39.7 13.8c4.9 10.4 7.7 22 7.7 34.2l0 160c0 12.2-2.8 23.8-7.7 34.2C323.2 506.9 337 512 352 512z"]},"plus":{"w":448,"h":512,"d":["M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"]},"minus":{"w":448,"h":512,"d":["M432 256c0 17.7-14.3 32-32 32L48 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l352 0c17.7 0 32 14.3 32 32z"]},"x":{"w":384,"h":512,"d":["M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"]},"info":{"w":512,"h":512,"d":["M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"]},"download":{"w":512,"h":512,"d":["M288 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 242.7-73.4-73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0l128-128c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L288 274.7 288 32zM64 352c-35.3 0-64 28.7-64 64l0 32c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-32c0-35.3-28.7-64-64-64l-101.5 0-45.3 45.3c-25 25-65.5 25-90.5 0L165.5 352 64 352zm368 56a24 24 0 1 1 0 48 24 24 0 1 1 0-48z"]},"check":{"w":448,"h":512,"d":["M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"]},"chev":{"w":512,"h":512,"d":["M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"]},"mail":{"w":512,"h":512,"d":["M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48L48 64zM0 176L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-208L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"]},"phone":{"w":512,"h":512,"d":["M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"]},"fire":{"w":448,"h":512,"d":["M159.3 5.4c7.8-7.3 19.9-7.2 27.7 .1c27.6 25.9 53.5 53.8 77.7 84c11-14.4 23.5-30.1 37-42.9c7.9-7.4 20.1-7.4 28 .1c34.6 33 63.9 76.6 84.5 118c20.3 40.8 33.8 82.5 33.8 111.9C448 404.2 348.2 512 224 512C98.4 512 0 404.1 0 276.5c0-38.4 17.8-85.3 45.4-131.7C73.3 97.7 112.7 48.6 159.3 5.4zM225.7 416c25.3 0 47.7-7 68.8-21c42.1-29.4 53.4-88.2 28.1-134.4c-4.5-9-16-9.6-22.5-2l-25.2 29.3c-6.6 7.6-18.5 7.4-24.7-.5c-16.5-21-46-58.5-62.8-79.8c-6.3-8-18.3-8.1-24.7-.1c-33.8 42.5-50.8 69.3-50.8 99.4C112 375.4 162.6 416 225.7 416z"]},"arrow":{"w":448,"h":512,"d":["M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"]},"users":{"w":640,"h":512,"d":["M144 0a80 80 0 1 1 0 160A80 80 0 1 1 144 0zM512 0a80 80 0 1 1 0 160A80 80 0 1 1 512 0zM0 298.7C0 239.8 47.8 192 106.7 192l42.7 0c15.9 0 31 3.5 44.6 9.7c-1.3 7.2-1.9 14.7-1.9 22.3c0 38.2 16.8 72.5 43.3 96c-.2 0-.4 0-.7 0L21.3 320C9.6 320 0 310.4 0 298.7zM405.3 320c-.2 0-.4 0-.7 0c26.6-23.5 43.3-57.8 43.3-96c0-7.6-.7-15-1.9-22.3c13.6-6.3 28.7-9.7 44.6-9.7l42.7 0C592.2 192 640 239.8 640 298.7c0 11.8-9.6 21.3-21.3 21.3l-213.3 0zM224 224a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zM128 485.3C128 411.7 187.7 352 261.3 352l117.3 0C452.3 352 512 411.7 512 485.3c0 14.7-11.9 26.7-26.7 26.7l-330.7 0c-14.7 0-26.7-11.9-26.7-26.7z"]},"bars":{"w":448,"h":512,"d":["M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"]},"coins":{"w":512,"h":512,"d":["M512 80c0 18-14.3 34.6-38.4 48c-29.1 16.1-72.5 27.5-122.3 30.9c-3.7-1.8-7.4-3.5-11.3-5C300.6 137.4 248.2 128 192 128c-8.3 0-16.4 .2-24.5 .6l-1.1-.6C142.3 114.6 128 98 128 80c0-44.2 86-80 192-80S512 35.8 512 80zM160.7 161.1c10.2-.7 20.7-1.1 31.3-1.1c62.2 0 117.4 12.3 152.5 31.4C369.3 204.9 384 221.7 384 240c0 4-.7 7.9-2.1 11.7c-4.6 13.2-17 25.3-35 35.5c0 0 0 0 0 0c-.1 .1-.3 .1-.4 .2c0 0 0 0 0 0s0 0 0 0c-.3 .2-.6 .3-.9 .5c-35 19.4-90.8 32-153.6 32c-59.6 0-112.9-11.3-148.2-29.1c-1.9-.9-3.7-1.9-5.5-2.9C14.3 274.6 0 258 0 240c0-34.8 53.4-64.5 128-75.4c10.5-1.5 21.4-2.7 32.7-3.5zM416 240c0-21.9-10.6-39.9-24.1-53.4c28.3-4.4 54.2-11.4 76.2-20.5c16.3-6.8 31.5-15.2 43.9-25.5l0 35.4c0 19.3-16.5 37.1-43.8 50.9c-14.6 7.4-32.4 13.7-52.4 18.5c.1-1.8 .2-3.5 .2-5.3zm-32 96c0 18-14.3 34.6-38.4 48c-1.8 1-3.6 1.9-5.5 2.9C304.9 404.7 251.6 416 192 416c-62.8 0-118.6-12.6-153.6-32C14.3 370.6 0 354 0 336l0-35.4c12.5 10.3 27.6 18.7 43.9 25.5C83.4 342.6 135.8 352 192 352s108.6-9.4 148.1-25.9c7.8-3.2 15.3-6.9 22.4-10.9c6.1-3.4 11.8-7.2 17.2-11.2c1.5-1.1 2.9-2.3 4.3-3.4l0 3.4 0 5.7 0 26.3zm32 0l0-32 0-25.9c19-4.2 36.5-9.5 52.1-16c16.3-6.8 31.5-15.2 43.9-25.5l0 35.4c0 10.5-5 21-14.9 30.9c-16.3 16.3-45 29.7-81.3 38.4c.1-1.7 .2-3.5 .2-5.3zM192 448c56.2 0 108.6-9.4 148.1-25.9c16.3-6.8 31.5-15.2 43.9-25.5l0 35.4c0 44.2-86 80-192 80S0 476.2 0 432l0-35.4c12.5 10.3 27.6 18.7 43.9 25.5C83.4 438.6 135.8 448 192 448z"]},"hourglass":{"w":384,"h":512,"d":["M32 0C14.3 0 0 14.3 0 32S14.3 64 32 64l0 11c0 42.4 16.9 83.1 46.9 113.1L146.7 256 78.9 323.9C48.9 353.9 32 394.6 32 437l0 11c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0 256 0 32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-11c0-42.4-16.9-83.1-46.9-113.1L237.3 256l67.9-67.9c30-30 46.9-70.7 46.9-113.1l0-11c17.7 0 32-14.3 32-32s-14.3-32-32-32L320 0 64 0 32 0zM96 75l0-11 192 0 0 11c0 19-5.6 37.4-16 53L112 128c-10.3-15.6-16-34-16-53zm16 309c3.5-5.3 7.6-10.3 12.1-14.9L192 301.3l67.9 67.9c4.6 4.6 8.6 9.6 12.1 14.9L112 384z"]},"cart":{"w":576,"h":512,"d":["M0 24C0 10.7 10.7 0 24 0L69.5 0c22 0 41.5 12.8 50.6 32l411 0c26.3 0 45.5 25 38.6 50.4l-41 152.3c-8.5 31.4-37 53.3-69.5 53.3l-288.5 0 5.4 28.5c2.2 11.3 12.1 19.5 23.6 19.5L488 336c13.3 0 24 10.7 24 24s-10.7 24-24 24l-288.3 0c-34.6 0-64.3-24.6-70.7-58.5L77.4 54.5c-.7-3.8-4-6.5-7.9-6.5L24 48C10.7 48 0 37.3 0 24zM128 464a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm336-48a48 48 0 1 1 0 96 48 48 0 1 1 0-96z"]},"eye":{"w":576,"h":512,"d":["M288 32c-80.8 0-145.5 36.8-192.6 80.6C48.6 156 17.3 208 2.5 243.7c-3.3 7.9-3.3 16.7 0 24.6C17.3 304 48.6 356 95.4 399.4C142.5 443.2 207.2 480 288 480s145.5-36.8 192.6-80.6c46.8-43.5 78.1-95.4 93-131.1c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C433.5 68.8 368.8 32 288 32zM144 256a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-64c0 35.3-28.7 64-64 64c-7.1 0-13.9-1.2-20.3-3.3c-5.5-1.8-11.9 1.6-11.7 7.4c.3 6.9 1.3 13.8 3.2 20.7c13.7 51.2 66.4 81.6 117.6 67.9s81.6-66.4 67.9-117.6c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3z"]},"trash":{"w":448,"h":512,"d":["M135.2 17.7L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-7.2-14.3C307.4 6.8 296.3 0 284.2 0L163.8 0c-12.1 0-23.2 6.8-28.6 17.7zM416 128L32 128 53.2 467c1.6 25.3 22.6 45 47.9 45l245.8 0c25.3 0 46.3-19.7 47.9-45L416 128z"]},"cap":{"w":512,"h":512,"d":["M448 256A192 192 0 1 0 64 256a192 192 0 1 0 384 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zm256 80a80 80 0 1 0 0-160 80 80 0 1 0 0 160zm0-224a144 144 0 1 1 0 288 144 144 0 1 1 0-288zM224 256a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"]},"link":{"w":640,"h":512,"d":["M579.8 267.7c56.5-56.5 56.5-148 0-204.5c-50-50-128.8-56.5-186.3-15.4l-1.6 1.1c-14.4 10.3-17.7 30.3-7.4 44.6s30.3 17.7 44.6 7.4l1.6-1.1c32.1-22.9 76-19.3 103.8 8.6c31.5 31.5 31.5 82.5 0 114L422.3 334.8c-31.5 31.5-82.5 31.5-114 0c-27.9-27.9-31.5-71.8-8.6-103.8l1.1-1.6c10.3-14.4 6.9-34.4-7.4-44.6s-34.4-6.9-44.6 7.4l-1.1 1.6C206.5 251.2 213 330 263 380c56.5 56.5 148 56.5 204.5 0L579.8 267.7zM60.2 244.3c-56.5 56.5-56.5 148 0 204.5c50 50 128.8 56.5 186.3 15.4l1.6-1.1c14.4-10.3 17.7-30.3 7.4-44.6s-30.3-17.7-44.6-7.4l-1.6 1.1c-32.1 22.9-76 19.3-103.8-8.6C74 372 74 321 105.5 289.5L217.7 177.2c31.5-31.5 82.5-31.5 114 0c27.9 27.9 31.5 71.8 8.6 103.9l-1.1 1.6c-10.3 14.4-6.9 34.4 7.4 44.6s34.4 6.9 44.6-7.4l1.1-1.6C433.5 260.8 427 182 377 132c-56.5-56.5-148-56.5-204.5 0L60.2 244.3z"]},"copy":{"w":448,"h":512,"d":["M208 0L332.1 0c12.7 0 24.9 5.1 33.9 14.1l67.9 67.9c9 9 14.1 21.2 14.1 33.9L448 336c0 26.5-21.5 48-48 48l-192 0c-26.5 0-48-21.5-48-48l0-288c0-26.5 21.5-48 48-48zM48 128l80 0 0 64-64 0 0 256 192 0 0-32 64 0 0 48c0 26.5-21.5 48-48 48L48 512c-26.5 0-48-21.5-48-48L0 176c0-26.5 21.5-48 48-48z"]},"userplus":{"w":640,"h":512,"d":["M96 128a128 128 0 1 1 256 0A128 128 0 1 1 96 128zM0 482.3C0 383.8 79.8 304 178.3 304l91.4 0C368.2 304 448 383.8 448 482.3c0 16.4-13.3 29.7-29.7 29.7L29.7 512C13.3 512 0 498.7 0 482.3zM504 312l0-64-64 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l64 0 0-64c0-13.3 10.7-24 24-24s24 10.7 24 24l0 64 64 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-64 0 0 64c0 13.3-10.7 24-24 24s-24-10.7-24-24z"]},"map":{"w":576,"h":512,"d":["M408 120c0 54.6-73.1 151.9-105.2 192c-7.7 9.6-22 9.6-29.6 0C241.1 271.9 168 174.6 168 120C168 53.7 221.7 0 288 0s120 53.7 120 120zm8 80.4c3.5-6.9 6.7-13.8 9.6-20.6c.5-1.2 1-2.5 1.5-3.7l116-46.4C558.9 123.4 576 135 576 152l0 270.8c0 9.8-6 18.6-15.1 22.3L416 503l0-302.6zM137.6 138.3c2.4 14.1 7.2 28.3 12.8 41.5c2.9 6.8 6.1 13.7 9.6 20.6l0 251.4L32.9 502.7C17.1 509 0 497.4 0 480.4L0 209.6c0-9.8 6-18.6 15.1-22.3l122.6-49zM327.8 332c13.9-17.4 35.7-45.7 56.2-77l0 249.3L192 449.4 192 255c20.5 31.3 42.3 59.6 56.2 77c20.5 25.6 59.1 25.6 79.6 0zM288 152a40 40 0 1 0 0-80 40 40 0 1 0 0 80z"]},"leaf":{"w":512,"h":512,"d":["M272 96c-78.6 0-145.1 51.5-167.7 122.5c33.6-17 71.5-26.5 111.7-26.5l88 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-16 0-72 0s0 0 0 0c-16.6 0-32.7 1.9-48.3 5.4c-25.9 5.9-49.9 16.4-71.4 30.7c0 0 0 0 0 0C38.3 298.8 0 364.9 0 440l0 16c0 13.3 10.7 24 24 24s24-10.7 24-24l0-16c0-48.7 20.7-92.5 53.8-123.2C121.6 392.3 190.3 448 272 448l1 0c132.1-.7 239-130.9 239-291.4c0-42.6-7.5-83.1-21.1-119.6c-2.6-6.9-12.7-6.6-16.2-.1C455.9 72.1 418.7 96 376 96L272 96z"]},"gear":{"w":512,"h":512,"d":["M495.9 166.6c3.2 8.7 .5 18.4-6.4 24.6l-43.3 39.4c1.1 8.3 1.7 16.8 1.7 25.4s-.6 17.1-1.7 25.4l43.3 39.4c6.9 6.2 9.6 15.9 6.4 24.6c-4.4 11.9-9.7 23.3-15.8 34.3l-4.7 8.1c-6.6 11-14 21.4-22.1 31.2c-5.9 7.2-15.7 9.6-24.5 6.8l-55.7-17.7c-13.4 10.3-28.2 18.9-44 25.4l-12.5 57.1c-2 9.1-9 16.3-18.2 17.8c-13.8 2.3-28 3.5-42.5 3.5s-28.7-1.2-42.5-3.5c-9.2-1.5-16.2-8.7-18.2-17.8l-12.5-57.1c-15.8-6.5-30.6-15.1-44-25.4L83.1 425.9c-8.8 2.8-18.6 .3-24.5-6.8c-8.1-9.8-15.5-20.2-22.1-31.2l-4.7-8.1c-6.1-11-11.4-22.4-15.8-34.3c-3.2-8.7-.5-18.4 6.4-24.6l43.3-39.4C64.6 273.1 64 264.6 64 256s.6-17.1 1.7-25.4L22.4 191.2c-6.9-6.2-9.6-15.9-6.4-24.6c4.4-11.9 9.7-23.3 15.8-34.3l4.7-8.1c6.6-11 14-21.4 22.1-31.2c5.9-7.2 15.7-9.6 24.5-6.8l55.7 17.7c13.4-10.3 28.2-18.9 44-25.4l12.5-57.1c2-9.1 9-16.3 18.2-17.8C227.3 1.2 241.5 0 256 0s28.7 1.2 42.5 3.5c9.2 1.5 16.2 8.7 18.2 17.8l12.5 57.1c15.8 6.5 30.6 15.1 44 25.4l55.7-17.7c8.8-2.8 18.6-.3 24.5 6.8c8.1 9.8 15.5 20.2 22.1 31.2l4.7 8.1c6.1 11 11.4 22.4 15.8 34.3zM256 336a80 80 0 1 0 0-160 80 80 0 1 0 0 160z"]},"sitemap":{"w":576,"h":512,"d":["M208 80c0-26.5 21.5-48 48-48l64 0c26.5 0 48 21.5 48 48l0 64c0 26.5-21.5 48-48 48l-8 0 0 40 152 0c30.9 0 56 25.1 56 56l0 32 8 0c26.5 0 48 21.5 48 48l0 64c0 26.5-21.5 48-48 48l-64 0c-26.5 0-48-21.5-48-48l0-64c0-26.5 21.5-48 48-48l8 0 0-32c0-4.4-3.6-8-8-8l-152 0 0 40 8 0c26.5 0 48 21.5 48 48l0 64c0 26.5-21.5 48-48 48l-64 0c-26.5 0-48-21.5-48-48l0-64c0-26.5 21.5-48 48-48l8 0 0-40-152 0c-4.4 0-8 3.6-8 8l0 32 8 0c26.5 0 48 21.5 48 48l0 64c0 26.5-21.5 48-48 48l-64 0c-26.5 0-48-21.5-48-48l0-64c0-26.5 21.5-48 48-48l8 0 0-32c0-30.9 25.1-56 56-56l152 0 0-40-8 0c-26.5 0-48-21.5-48-48l0-64z"]},"chartpie":{"w":576,"h":512,"d":["M304 240l0-223.4c0-9 7-16.6 16-16.6C443.7 0 544 100.3 544 224c0 9-7.6 16-16.6 16L304 240zM32 272C32 150.7 122.1 50.3 239 34.3c9.2-1.3 17 6.1 17 15.4L256 288 412.5 444.5c6.7 6.7 6.2 17.7-1.5 23.1C371.8 495.6 323.8 512 272 512C139.5 512 32 404.6 32 272zm526.4 16c9.3 0 16.6 7.8 15.4 17c-7.7 55.9-34.6 105.6-73.9 142.3c-6 5.6-15.4 5.2-21.2-.7L320 288l238.4 0z"]},"gauge":{"w":512,"h":512,"d":["M0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zM256 416c35.3 0 64-28.7 64-64c0-17.4-6.9-33.1-18.1-44.6L366 161.7c5.3-12.1-.2-26.3-12.3-31.6s-26.3 .2-31.6 12.3L257.9 288c-.6 0-1.3 0-1.9 0c-35.3 0-64 28.7-64 64s28.7 64 64 64zM176 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zM96 288a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm352-32a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"]},"exchange":{"w":512,"h":512,"d":["M32 96l320 0 0-64c0-12.9 7.8-24.6 19.8-29.6s25.7-2.2 34.9 6.9l96 96c6 6 9.4 14.1 9.4 22.6s-3.4 16.6-9.4 22.6l-96 96c-9.2 9.2-22.9 11.9-34.9 6.9s-19.8-16.6-19.8-29.6l0-64L32 160c-17.7 0-32-14.3-32-32s14.3-32 32-32zM480 352c17.7 0 32 14.3 32 32s-14.3 32-32 32l-320 0 0 64c0 12.9-7.8 24.6-19.8 29.6s-25.7 2.2-34.9-6.9l-96-96c-6-6-9.4-14.1-9.4-22.6s3.4-16.6 9.4-22.6l96-96c9.2-9.2 22.9-11.9 34.9-6.9s19.8 16.6 19.8 29.6l0 64 320 0z"]}};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=(n,sz=20,cls='')=>{const i=ICONS[n];if(!i)return'';const m=Math.max(i.w,i.h);return `<svg class="ic ${cls}" viewBox="0 0 ${i.w} ${i.h}" width="${(sz*i.w/m).toFixed(1)}" height="${(sz*i.h/m).toFixed(1)}" aria-hidden="true">${i.d.map(p=>`<path d="${p}" fill="currentColor"/>`).join('')}</svg>`};
const nf=new Intl.NumberFormat('fr-FR');
const eur=n=>nf.format(Math.round(n))+'\u00a0€';
const eur2=n=>new Intl.NumberFormat('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2}).format(n)+'\u00a0€';
const sgn=n=>(n>0?'+':n<0?'−':'')+eur(Math.abs(n));
const r100=n=>Math.round(n/100)*100,sgnR=n=>sgn(r100(n));
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
function tween(el,to,fmt){if(!el)return;const from=el._v==null?to:el._v;el._v=to;cancelAnimationFrame(el._r);if(reduceMotion||from===to){el.textContent=fmt(to);return}const t0=performance.now(),d=380;const step=t=>{const k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);el.textContent=fmt(from+(to-from)*e);if(k<1)el._r=requestAnimationFrame(step);else el.textContent=fmt(to)};el._r=requestAnimationFrame(step)}
const CONTACT={mail:'perobert@magicpallet.com',tel:'06 62 40 43 40',book:'https://bookings.cloud.microsoft/bookwithme/user/bfd3769a3c684a7eb2f10381f6529de4%40magicpallet.com?anonymous&ismsaljsauthenabled'};

/* ---------- Grille indicative (à valider) ---------- */
const CF_IMG='/carrefour.png';
const CFG={
  reloc:[[5000,1.20],[10000,1.18],[20000,1.16],[35000,1.14],[55000,1.12],[75000,1.10],[150000,1.09],[225000,1.08],[300000,1.07],[400000,1.06],[500000,1.05],[Infinity,1.00]],
  relocL:[[5000,1.20],[10000,1.19],[20000,1.18],[35000,1.17],[55000,1.16],[75000,1.15],[150000,1.14],[225000,1.13],[300000,1.12],[400000,1.11],[500000,1.10],[600000,1.09],[700000,1.08],[800000,1.07],[900000,1.06],[1000000,1.05],[Infinity,1.04]],   // palettes locatives uniquement : -1 ct par palier, jusqu’à 1 M
  logiciel:[[1,200],[3,400],[5,450],[10,500],[20,600],[35,700],[50,800],[75,900],[100,1100],[150,1400],[200,1800],[Infinity,2400]],
  conso:[[55000,200],[75000,220],[150000,300],[225000,550],[300000,800],[400000,1050],[500000,1350],[Infinity,1800]],
  seuil:495,delaiOp:3,plafondFreinte:7,repereLoueur:3.32,logoCarrefour:true,exempleGestion:1.65,kmEvites:443,kgCo2Km:1.06,pallPerPair:247
};
CFG.logicielR=[[1,250],[3,450],[5,500],[10,600],[20,750],[35,950],[50,1150],[75,1400],[100,1800],[150,2400],[200,3300],[Infinity,4800]];   // distributeur : grille propre, par entrepôt réceptionnant des palettes EUR
CFG.relocR=CFG.reloc.map(([b,p])=>[b,Math.round((p+0.01)*100)/100]);   // distributeur : +1 ct par palette sur chaque palier
const relocGrid=s=>{s=s||S;return s.mode==='restitution'?CFG.relocR:(s.supports==='loue')?CFG.relocL:CFG.reloc};
const tier=(t,x)=>t.find(r=>x<=r[0])[1];
function cadence(s){
  const V=Math.max(0,+s.volume||0),N=Math.max(1,+s.sites||1),T=CFG.seuil,perYear=V/T,interval=perYear?365/perYear:Infinity,D=Math.floor(perYear+1e-9);
  const start=new Date(new Date().getFullYear(),new Date().getMonth()+1,1),end=new Date(start.getFullYear()+1,start.getMonth(),1),days=Math.round((end-start)/864e5),months=[];
  for(let m=0;m<12;m++){const a=new Date(start.getFullYear(),start.getMonth()+m,1),b=new Date(start.getFullYear(),start.getMonth()+m+1,1),d0=(a-start)/864e5,d1=(b-start)/864e5;
    months.push({label:a.toLocaleDateString('fr-FR',{month:'short'}),count:Math.floor(V*d1/days/T+1e-9)-Math.floor(V*d0/days/T+1e-9)})}
  const siteCounts=Array.from({length:N},(_,i)=>Math.floor(D/N)+(i<D%N?1:0));
  return{V,N,T,perYear,interval,D,rest:V-D*T,months,siteCounts,siteShip:V/N};
}
const rangeLbl=(t,x,one,many)=>{const i=t.findIndex(r=>x<=r[0]),lo=i>0?t[i-1][0]+1:1;return t[i][0]===Infinity?`plus de ${t[i-1][0]} ${many}`:lo===t[i][0]?`${lo} ${one}`:`${lo} à ${t[i][0]} ${many}`};
const fd=d=>d>=10?String(Math.round(d)):d.toFixed(1).replace('.',',');
const tierLabel=(t,x)=>{const i=t.findIndex(r=>x<=r[0]),lo=i>0?t[i-1][0]:0;return i===0?`jusqu’à ${nf.format(t[0][0])} palettes par an`:t[i][0]===Infinity?`au-delà de ${nf.format(lo)} palettes par an`:`de ${nf.format(lo+1)} à ${nf.format(t[i][0])} palettes par an`};
const DEF={mode:'livraison',supports:'eur',freinte:2.8,volume:120000,sites:2,transporteurs:3,entrepots:5,gestion:null,heures:0,stockAuto:false,stock:0,urgence:0,perdues:0,valPal:9,tauxHoraire:37,taux:8,fraisStock:8};
const FIELDS={preset:['Exemple choisi',v=>v],volume:['Palettes livrées chez Carrefour / an',v=>nf.format(v)],sites:['Sites d’expédition',v=>v],transporteurs:['Transporteurs',v=>v],entrepots:['Entrepôts Carrefour livrés',v=>v],
 gestion:['Coût facturé par les transporteurs (€ HT / palette)',v=>eur2(v)],heures:['Heures de suivi / mois',v=>v+' h'],
 stock:['Palettes immobilisées',v=>nf.format(v)],urgence:['Palettes achetées en urgence / an',v=>nf.format(v)],perdues:['Palettes non récupérées',v=>String(v).replace('.',',')+' %'],
 freinte:['Taux de freinte constatée',v=>String(v).replace('.',',')+' %'],supports:['Palettes',v=>v==='loue'?'Louées':'EUR en échange'],valPal:['Valeur d’une palette EUR 2nd choix',v=>eur2(v)],tauxHoraire:['Coût horaire total employeur',v=>eur2(v)],taux:['Coût du capital',v=>v+' %'],fraisStock:['Frais de stockage',v=>v+' %']};
const FIELDS_R={volume:['Palettes restituées aux fournisseurs / an',FIELDS.volume[1]],sites:['Sites',FIELDS.sites[1]],gestion:['Coût de transport par palette restituée (€ HT)',FIELDS.gestion[1]]};
const estStock=s=>Math.round(Math.min(s.transporteurs*s.entrepots*CFG.pallPerPair,s.volume*0.15));
const LOU=s=>{s=s||S;return s.mode!=='restitution'&&s.supports==='loue'},estStockL=s=>{const V=+s.volume||0,N=Math.max(1,Math.round(+s.sites||1));return Math.round(Math.min(V,CFG.delaiOp*V/365+CFG.seuil*(N+1)/2))},estStk=s=>LOU(s)?estStockL(s):estStock(s);
const REST=()=>S.mode==='restitution',gRange=()=>REST()?[0.5,3.5]:LOU()?[1,5]:[0.5,2.5];
function calc(s){
  const V=Math.max(0,+s.volume||0),hasG=+s.gestion>0,g=hasG?+s.gestion:0,R=s.mode==='restitution',LL=!R&&s.supports==='loue';   // R : le prospect restitue des palettes à ses fournisseurs (distributeur)
  const stock=R?0:(s.stockAuto?(LL?estStockL(s):estStock(s)):(+s.stock||0));
  const it={gestion:V*g,temps:(+s.heures||0)*12*(+s.tauxHoraire||0),stock:(R||LL)?0:stock*(+s.valPal||0)*(((+s.taux||0)+(+s.fraisStock||0))/100),urgence:(R||LL)?0:(+s.urgence||0)*(+s.valPal||0),perdues:(R||LL)?0:V*((+s.perdues||0)/100)*(+s.valPal||0)};
  const total=Object.values(it).reduce((a,b)=>a+b,0);
  const RG=relocGrid(s),unit=tier(RG,V),logM=tier(R?CFG.logicielR:CFG.logiciel,+s.sites||1),conM=R?0:tier(CFG.conso,V),mp={reloc:V*unit,logiciel:12*logM,conso:12*conM,unit,logM,conM,tierLabel:tierLabel(RG,V)};
  mp.ti=Math.max(0,RG.findIndex(x=>V<=x[0]));if(mp.ti<RG.length-1){const lo=RG[mp.ti][0]+1,np=RG[mp.ti+1][1];mp.next={vol:lo,price:np,reloc:lo*np,dv:lo-V}}
  mp.freinte=LL?V*clamp(+s.freinte||0,0,CFG.plafondFreinte)/100*(+s.valPal||0):0;mp.total=mp.reloc+mp.logiciel+mp.conso;   // la freinte est un coût du client, hors facturation MagicPallet
  const other=total-it.gestion,net=hasG?total-mp.total-mp.freinte:null;
  const seuil=V>0?(mp.total+mp.freinte-other)/V:0;
  const capex=LL?stock*(+s.valPal||0):0,net1=net==null?null:net-capex;return{g,hasG,stock,it,total,mp,net,net1,capex,L:LL,perPal:V&&hasG?net/V:0,pct:total?net/total*100:0,seuil,other,V,netAt:x=>V*x+other-mp.total-mp.freinte};
}

/* ---------- état local ---------- */
const LS='mp-simulateur-v3';
let S=Object.assign({},DEF),PROFILE=null,WELCOME_PENDING=false;
try{const r=JSON.parse(localStorage.getItem(LS)||'null');if(r&&r.state)S=Object.assign({},DEF,r.state)}catch(e){}
if([30,35,45].includes(S.tauxHoraire))S.tauxHoraire=DEF.tauxHoraire;if([8,8.5].includes(S.valPal))S.valPal=DEF.valPal;   // anciennes valeurs par défaut → nouvelles
const saveLocal=()=>{try{localStorage.setItem(LS,JSON.stringify({state:S}))}catch(e){}scSave()};

/* ---------- simulations multiples : une par entité, par site ou par hypothèse ---------- */
let SC={list:[],cur:null};
const scSid=()=>(PROFILE&&PROFILE.sid)||'local';
const scKey=()=>'mp-sc-v1:'+scSid();
const scObj=(name,state)=>({id:uuid(),name,state:Object.assign({},DEF,state||{}),ts:Date.now()});
const scCur=()=>SC.list.find(x=>x.id===SC.cur)||SC.list[0];
const scName=()=>{const c=scCur();return c?c.name:''};
const scSlug=()=>(scName()||'magicpallet').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function scUniq(name,except){const used=new Set(SC.list.filter(x=>x.id!==except).map(x=>x.name.toLowerCase()));if(!used.has(name.toLowerCase()))return name;let i=2;while(used.has((name+' ('+i+')').toLowerCase()))i++;return name+' ('+i+')'}
function scNextName(){const used=new Set(SC.list.map(x=>x.name.toLowerCase()));let i=SC.list.length+1;while(used.has('simulation '+i))i++;return 'Simulation '+i}
function scStore(){try{localStorage.setItem(scKey(),JSON.stringify(SC))}catch(e){}}
function scSave(){const c=scCur();if(!c)return;c.state=Object.assign({},S);c.ts=Date.now();scStore();scPush(c)}
const scTimers=new Map();
function scPush(sc,now){
  if(ADMIN||!PROFILE||!PROFILE.sid)return;
  clearTimeout(scTimers.get(sc.id));
  const run=()=>{fetch('/api/scenarios/'+sc.id,{method:'PUT',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({name:sc.name,inputs:sc.state})}).catch(()=>{})};
  if(now)run();else scTimers.set(sc.id,setTimeout(run,1200));
}
function scRemoteDelete(id){if(ADMIN||!PROFILE||!PROFILE.sid)return;fetch('/api/scenarios/'+id,{method:'DELETE',credentials:'same-origin'}).catch(()=>{})}
async function scInit(){
  let local=false;
  try{const r=JSON.parse(localStorage.getItem(scKey())||'null');if(r&&Array.isArray(r.list)&&r.list.length){SC=r;local=true}}catch(e){}
  if(!local)SC={list:[],cur:null};
  if(!ADMIN&&PROFILE&&PROFILE.sid){
    try{const rs=await fetch('/api/scenarios',{credentials:'same-origin'});
      if(rs.ok){const j=await rs.json(),have=new Set();
        for(const sv of j.rows||[]){have.add(sv.id);const l=SC.list.find(x=>x.id===sv.id),t=Date.parse(sv.updated_at)||0;
          if(!l)SC.list.push({id:sv.id,name:sv.name,state:Object.assign({},DEF,sv.inputs),ts:t});
          else if(t>l.ts){l.name=sv.name;l.state=Object.assign({},DEF,sv.inputs);l.ts=t}}
        SC.list.filter(x=>!have.has(x.id)).forEach(x=>scPush(x,true))}}catch(e){}
  }
  if(!SC.list.length){   // première simulation : l'état d'avant n'est repris qu'une seule fois par navigateur, jamais pour une autre identité
    let first=true;try{first=!localStorage.getItem('mp-sc-migrated');localStorage.setItem('mp-sc-migrated','1')}catch(e){}
    const kd=PROFILE&&PROFILE.kind,um=kd==='distributeur'?'restitution':kd==='industriel'?'':(()=>{try{return new URLSearchParams(location.search).get('mode')==='restitution'?'restitution':''}catch(e){return ''}})();
    let hint='';try{hint=localStorage.getItem('mp-supports-hint')||'';localStorage.removeItem('mp-supports-hint')}catch(e){}
    const o=scObj('Ma simulation',Object.assign({},first?S:{},um?{mode:um}:{},(!um&&hint==='loue')?{supports:'loue',stockAuto:true,sites:1}:{}));SC={list:[o],cur:o.id};scPush(o,true)}
  if(!SC.list.some(x=>x.id===SC.cur))SC.cur=SC.list[0].id;
  scApply();
}
function scApply(){
  const c=scCur();if(!c)return;S=Object.assign({},DEF,c.state);
  if([30,35,45].includes(S.tauxHoraire))S.tauxHoraire=DEF.tauxHoraire;if([8,8.5].includes(S.valPal))S.valPal=DEF.valPal;
  for(const k in lastTracked)delete lastTracked[k];clearTimeout(simTimer);userTouched=false;scStore();
  try{localStorage.setItem(LS,JSON.stringify({state:S}))}catch(e){}
}
function scRefresh(){const p=route();if(p==='simuler')viewSim();else if(p==='simulations')viewSims()}
function scSwitch(id){
  if(id!==SC.cur){scSave();SC.cur=id;scApply();Tr.log('scenario_switch',{scid:id,scn:scName()});scStore()}
  renderNav();if(route()==='simuler')viewSim();else go('simuler');
}
function scCreate(name,copy,mode){
  scSave();name=scUniq(name);const curT=S.mode==='restitution'?'restitution':LOU()?'loueur':'livraison';mode=mode==='restitution'?'restitution':mode==='loueur'?'loueur':'livraison';const same=copy&&mode===curT,st=Object.assign({},same?S:{},{mode:mode==='restitution'?'restitution':'livraison',supports:mode==='loueur'?'loue':'eur'});if(mode==='loueur'&&!same){st.stockAuto=true;st.sites=1}const o=scObj(name,st);SC.list.push(o);SC.cur=o.id;scApply();
  Tr.log('scenario_new',{scid:o.id,scn:name,copy:!!copy,mode});scStore();scPush(o,true);renderNav();if(route()==='simuler')viewSim();else go('simuler');
}
function scDup(id){
  const c=SC.list.find(x=>x.id===id);if(!c)return;if(id===SC.cur)scSave();
  const o=scObj(scUniq(c.name+' (copie)'),c.state);SC.list.push(o);Tr.log('scenario_new',{scid:o.id,scn:o.name,copy:true});scStore();scPush(o,true);renderNav();viewSims();toast('Simulation dupliquée');
}
function scRename(id,name){
  const c=SC.list.find(x=>x.id===id);if(!c)return;name=scUniq(name,id);if(c.name===name)return;
  const from=c.name;c.name=name;Tr.log('scenario_rename',{scid:id,from,scn:name});scStore();scPush(c,true);renderNav();
  if(route()==='simulations')viewSims();else scBar();
}
function scDel(id){
  const i=SC.list.findIndex(x=>x.id===id);if(i<0)return;const was=SC.cur===id,name=SC.list[i].name;
  SC.list.splice(i,1);Tr.log('scenario_delete',{scid:id,scn:name});scRemoteDelete(id);
  if(!SC.list.length){const o=scObj('Ma simulation',{});SC.list.push(o);scPush(o,true)}
  if(was){SC.cur=SC.list[Math.max(0,i-1)].id;scApply()}
  scStore();renderNav();if(route()==='simulations')viewSims();else if(was)viewSim();
}
function scNameDialog(o){
  openModal(`<h2>${esc(o.title)}</h2>${o.sub?`<p>${esc(o.sub)}</p>`:''}<form id="f-sc" style="display:flex;flex-direction:column;gap:14px"><label>Nom de la simulation<div class="inp"><input name="nm" maxlength="60" required value="${esc(o.value||'')}" autocomplete="off" placeholder="Ex. Entité Nord, Hypothèse prudente"></div></label>${o.extra||''}<button class="btn primary" type="submit">${esc(o.ok)}</button></form>`);
  const f=$('#f-sc');f.nm.select();
  f.addEventListener('submit',e=>{e.preventDefault();const v=f.nm.value.trim().slice(0,60);if(!v)return;closeModal();o.onOk(v,f)});
}
function scNewDialog(){
  const cur=S.mode==='restitution'?'restitution':LOU()?'loueur':'livraison';
  scNameDialog({title:'Nouvelle simulation',sub:'Une simulation par entité, par site ou par hypothèse : vous pouvez en créer autant que nécessaire.',value:scNextName(),ok:'Créer la simulation',
    extra:`<div class="sc-opts"><b class="sc-t">Type de simulation</b><label><input type="radio" name="mode" value="livraison"${cur==='livraison'?' checked':''}><span><b>Industriel</b> : j’expédie sur palettes EUR</span></label><label><input type="radio" name="mode" value="loueur"${cur==='loueur'?' checked':''}><span><b>Industriel</b> : j’expédie sur palettes locatives (CHEP, LPR…)</span></label><label><input type="radio" name="mode" value="restitution"${cur==='restitution'?' checked':''}><span><b>Distributeur</b> : je restitue des palettes à mes fournisseurs</span></label></div>
    <div class="sc-opts"><b class="sc-t">Valeurs de départ</b><label><input type="radio" name="src" value="new" checked><span>Valeurs vierges</span></label><label><input type="radio" name="src" value="copy" id="sc-copy"><span>Une copie de « ${esc(scName())} »</span></label></div>`,
    onOk:(v,f)=>scCreate(v,f.src.value==='copy',f.mode.value)});
  const f=$('#f-sc'),sync=()=>{const same=f.mode.value===cur,c=$('#sc-copy');c.disabled=!same;if(!same&&c.checked)f.src.value='new';c.closest('label').style.opacity=same?'':'.45'};
  $$('#f-sc input[name=mode]').forEach(r=>r.addEventListener('change',sync));sync();
}
function scRenameDialog(id){const c=SC.list.find(x=>x.id===id);if(c)scNameDialog({title:'Renommer la simulation',value:c.name,ok:'Enregistrer',onOk:v=>scRename(id,v)})}
function scDelDialog(id){
  const c=SC.list.find(x=>x.id===id);if(!c)return;
  openModal(`<h2>Supprimer cette simulation ?</h2><p>« ${esc(c.name)} » sera définitivement supprimée. Vous ne pourrez pas la retrouver.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn ghost" id="sc-no" type="button">Annuler</button><button class="btn danger" id="sc-yes" type="button">${ic('trash',16)}<span>Supprimer</span></button></div>`);
  $('#sc-no').addEventListener('click',closeModal);$('#sc-yes').addEventListener('click',()=>{closeModal();scDel(id)});
}
function scBar(){
  const w=$('#scn-g');if(!w)return;
  if(!SC.list.length){w.hidden=true;return}
  w.hidden=false;$('#scn-n').textContent=scName();
  const it=(a,i,t)=>`<button class="am-i" role="menuitem" type="button" data-a="${a}">${ic(i,14)}<span>${t}</span></button>`;
  $('#scn-m').innerHTML=SC.list.map(x=>`<button class="am-i" role="menuitem" type="button" data-sc="${x.id}">${x.id===SC.cur?ic('check',14):'<i class="ic0"></i>'}<span>${esc(x.name)}</span></button>`).join('')+'<div class="am-sep"></div>'+it('new','plus','Nouvelle simulation')+it('ren','gear','Renommer cette simulation')+it('all','grid','Mes simulations');
}
function bindScBar(){
  const hb=$('#how-b');if(hb)hb.addEventListener('click',()=>{Tr.log('advanced_open',{what:'how'});go('fonctionnement')});
  const b=$('#scn-b'),m=$('#scn-m');if(!b)return;
  b.addEventListener('click',e=>{e.stopPropagation();m.hidden=!m.hidden;b.setAttribute('aria-expanded',String(!m.hidden))});
  m.addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;m.hidden=true;b.setAttribute('aria-expanded','false');
    if(x.dataset.sc)scSwitch(x.dataset.sc);else if(x.dataset.a==='new')scNewDialog();else if(x.dataset.a==='ren')scRenameDialog(SC.cur);else if(x.dataset.a==='all')go('simulations')});
  scBar();
}
document.addEventListener('click',()=>{const m=$('#scn-m');if(m&&!m.hidden){m.hidden=true;const b=$('#scn-b');if(b)b.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const m=$('#scn-m');if(m&&!m.hidden){m.hidden=true;const b=$('#scn-b');if(b){b.setAttribute('aria-expanded','false');b.focus()}}}});
const HOW_IC='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor" opacity=".2"/><path d="M10 8.2v7.6L16 12z" fill="currentColor"/></svg>';
/* ---------- page « Comment ça marche » : schémas, en deux versions (industriel / distributeur) ---------- */
let howMode=null;
const svgIc=(n,x,y,s,col)=>{const i=ICONS[n];if(!i)return'';const m=Math.max(i.w,i.h),w=s*i.w/m,h=s*i.h/m;return `<svg x="${(x+(s-w)/2).toFixed(1)}" y="${(y+(s-h)/2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" viewBox="0 0 ${i.w} ${i.h}" fill="${col}">${i.d.map(p=>`<path d="${p}"/>`).join('')}</svg>`};
const hNode=(x,y,icn,label,o={})=>{const r=o.r||24,is=o.is||Math.round(r*.85);return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${o.fill||'#fff'}" stroke="${o.stroke||'var(--line)'}" stroke-width="${o.sw||1.5}"/>${svgIc(icn,-is/2,-is/2,is,o.col||'var(--ink)')}${label?`<text y="${r+15}" text-anchor="middle">${label}</text>`:''}</g>`};
const hPill=(x,y,w,label,o={})=>{const h=o.h||28;return `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="${h/2}" fill="${o.fill||'#fff'}" stroke="${o.stroke||'var(--line)'}" stroke-width="1.2"/>${o.icon?svgIc(o.icon,8,(h-14)/2,14,o.col||'var(--ink)'):''}<text x="${o.icon?w/2+8:w/2}" y="${h/2+4}" text-anchor="middle" ${o.tc?`style="fill:${o.tc}"`:''}>${label}</text></g>`};
const hFlow=(path,col,dur,delay)=>`<rect x="-6" y="-3.5" width="12" height="7" rx="2" fill="${col}"${delay?' opacity="0"':''}>${delay?`<set attributeName="opacity" to="1" begin="${delay}s"/>`:''}<animateMotion dur="${dur}s" begin="${delay}s" repeatCount="indefinite" path="${path}"/></rect>`;
const hArrow=(x,y,col)=>`<path d="M${x-9} ${y-6} L${x} ${y} L${x-9} ${y+6}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
const HOW_BARS=[['A · Entrepôt 1',132],['A · Entrepôt 2',66],['B · Entrepôt 1',231],['B · Entrepôt 3',99],['C · Entrepôt 2',33]];
function figNetworkToday(mode){   // « aujourd’hui » : un compte par couple
  const R=mode==='restitution',L=R?[['Site 1',50],['Site 2',125],['Site 3',200]]:[['A',64],['B',125],['C',186]],Rt=[50,106,162,218];
  let s=`<svg class="hw" viewBox="0 0 420 296" role="img" aria-label="${R?'Chaque fournisseur a son solde ; vos sites lui restituent des palettes par plusieurs camions, au fil de l’eau':'Vous suivez un solde par transporteur ; chaque transporteur doit cumuler 495 palettes dues par un même entrepôt pour les récupérer'}">`;
  if(R){
    L.forEach(([,y])=>Rt.forEach(ey=>{s+=`<path d="M62 ${y} L316 ${ey}" class="ln bad"/>`}));
    s+=[[0,0],[1,1],[2,2],[0,2],[1,3],[2,0]].map(([a,b],i)=>hFlow(`M62 ${L[a][1]} L316 ${Rt[b]}`,'var(--bad)',5+(i%3),i*.9)).join('');
    L.forEach(([l,y])=>{s+=hNode(40,y,'warehouse','',{r:20})+`<text x="40" y="${y+34}" text-anchor="middle" class="sm">${l}</text>`});
    s+=`<text x="40" y="22" text-anchor="middle">Vos sites</text><text x="356" y="22" text-anchor="middle">Vos fournisseurs</text>`;
    Rt.forEach((y,i)=>{s+=hPill(312,y-14,94,'Fournisseur '+(i+1))});
    s+=`<g transform="translate(35 246)"><rect width="350" height="28" rx="14" fill="var(--bad-soft)"/><text x="175" y="19" text-anchor="middle" style="fill:var(--bad)">Un solde par fournisseur, des camions au fil de l’eau</text></g>`;
  }else{
    s+=hNode(44,125,'warehouse','Votre site');
    L.forEach(([,cy])=>{s+=`<path d="M70 125 L150 ${cy}" class="ln own"/>`});
    L.forEach(([,cy])=>Rt.forEach(ey=>{s+=`<path d="M204 ${cy} L316 ${ey}" class="ln bad faint"/>`}));
    L.forEach(([l,cy])=>{s+=hPill(150,cy-14,54,l,{icon:'truck'})});
    s+=`<text x="177" y="22" text-anchor="middle">Transporteurs</text><text x="356" y="22" text-anchor="middle">Entrepôts Carrefour</text>`;
    Rt.forEach((y,i)=>{s+=hPill(316,y-14,80,'Entrepôt '+(i+1))});
    s+=`<g transform="translate(74 240)"><rect width="272" height="28" rx="14" fill="var(--panel)"/><text x="136" y="19" text-anchor="middle">Vous suivez 3 soldes, un par transporteur</text></g><text x="210" y="288" text-anchor="middle" class="sm" style="fill:var(--bad)">Seuil de 495 palettes par transporteur et par entrepôt</text>`;
  }
  return s+`</svg>`;
}
function figThreshold(){   // chaque couple doit atteindre 495
  return `<div class="hb"><div class="hb-h"><span>Ce que chaque transporteur doit cumuler, entrepôt par entrepôt</span><em>Exemple</em></div>${HOW_BARS.map(([l,v])=>`<div class="hb-r"><span class="hb-l">${l}</span><span class="hb-t"><i style="--w:${(v/495*100).toFixed(1)}%"></i></span><b>${v} / 495</b></div>`).join('')}<p class="hb-n bad">Aucun entrepôt n’atteint 495 : le transporteur ne récupère rien, et vos palettes n’arrivent pas.</p></div>`;
}
function figHub(mode){   // avec MagicPallet : un solde unique
  const R=mode==='restitution',Lf=R?[['Site 1',34],['Site 2',78],['Site 3',122],['Site 4',166]]:[['Entrepôt 1',34],['Entrepôt 2',78],['Entrepôt 3',122],['Entrepôt 4',166]];
  let s=`<svg class="hw" viewBox="0 0 420 215" role="img" aria-label="${R?'MagicPallet récupère les palettes sur vos sites et livre vos fournisseurs, avec un seul solde':'Tous les entrepôts alimentent un seul solde MagicPallet, qui livre votre site'}">`;
  Lf.forEach(([,y])=>{s+=`<path d="M92 ${y} L192 100" class="ln ok"/>`});
  Lf.forEach(([,y],i)=>{s+=hFlow(`M92 ${y} L192 100`,'var(--mint)',3.2,i*.7)});
  Lf.forEach(([l,y])=>{s+=hPill(12,y-14,80,l)});
  s+=`<circle cx="235" cy="100" r="52" fill="var(--mint-soft)" stroke="var(--mint)" stroke-width="2"/><circle cx="235" cy="100" r="38" fill="var(--navy)"/>${svgIc('exchange',221,86,28,'#fff')}<text x="235" y="176" text-anchor="middle" style="fill:var(--mint-deep)">1 solde unique</text>`;
  s+=`<path d="M290 100 L350 100" class="ln ok thick"/>${hArrow(352,100,'var(--mint-deep)')}${hFlow('M290 100 L350 100','var(--mint)',2.4,.4)}`;
  if(R){s+=hNode(378,100,'warehouse','Fournisseurs')}else{s+=hNode(378,100,'warehouse','Votre site')}
  return s+`</svg>`+(R?'':`<div class="hb mini"><div class="hb-h"><span>Les soldes s’additionnent</span><em>Exemple</em></div><div class="hb-sum">${HOW_BARS.map(([,v],i)=>`<i style="--w:${v/561*100}%;--c:${i%2?'var(--mint)':'var(--mint-deep)'}"><b>${v>=60?v:''}</b></i>`).join('')}<span class="hb-k" style="left:${495/561*100}%"><em>495</em></span></div><p class="hb-n ok">561 palettes au solde unique : un complet de 495 est livré sur votre site.</p></div>`);
}
function figBalances(){   // distributeur : un seul solde pour tous les fournisseurs
  const B=[['Fournisseur 1',120],['Fournisseur 2',85],['Fournisseur 3',240],['Fournisseur 4',50]];
  return `<div class="hb"><div class="hb-h"><span>Un entrepôt : ce qu’il doit à ses fournisseurs</span><em>Exemple</em></div><div class="bal"><div class="bal-l">${B.map(([l,v])=>`<span class="bal-c"><small>${l}</small><b>${v}</b></span>`).join('')}</div><span class="bal-a">${ic('arrow',22)}</span><div class="bal-r"><span class="bal-c big"><small>Dans le logiciel</small><b>495</b><em>1 solde par entrepôt</em></span></div></div><p class="hb-n ok">4 soldes fournisseurs deviennent 1 solde MagicPallet pour cet entrepôt.</p></div>`;
}
function figRoute(mode){   // le trajet des palettes
  const R=mode==='restitution',a=R?'Vos sites':'Entrepôt',b=R?'Fournisseurs':'Votre site';
  let s=`<svg class="hw" viewBox="0 0 420 250" role="img" aria-label="Sans MagicPallet, la palette fait le trajet de bout en bout ; avec MagicPallet, elle est échangée localement dans le réseau">`;
  s+=`<text x="8" y="16" class="sm">Sans MagicPallet</text>`+hNode(40,66,'warehouse',a,{r:22})+hNode(380,66,'warehouse',b,{r:22})+`<path d="M64 66 L356 66" class="ln bad thick"/>${hArrow(356,66,'var(--bad)')}${hFlow('M64 66 L356 66','var(--bad)',6,0)}${hFlow('M64 66 L356 66','var(--bad)',6,3)}<g transform="translate(125 38)"><rect width="170" height="26" rx="13" fill="var(--bad-soft)"/><text x="85" y="17" text-anchor="middle" style="fill:var(--bad)">Trajet de bout en bout</text></g>`;
  s+=`<line x1="8" y1="124" x2="412" y2="124" stroke="var(--line)" stroke-dasharray="3 5"/><text x="8" y="148" class="sm">Avec MagicPallet</text>`+hNode(40,190,'warehouse',a,{r:22})+hNode(380,190,'warehouse',b,{r:22});
  s+=`<path d="M64 190 L128 190" class="ln ok thick"/>${hFlow('M64 190 L128 190','var(--mint)',2.4,0)}<path d="M292 190 L356 190" class="ln ok thick"/>${hArrow(356,190,'var(--mint-deep)')}${hFlow('M292 190 L356 190','var(--mint)',2.4,1)}`;
  s+=`<g transform="translate(130 168)"><rect width="160" height="44" rx="22" fill="var(--mint-soft)" stroke="var(--mint)" stroke-width="1.5" stroke-dasharray="4 4"/>${svgIc('exchange',14,13,18,'var(--mint-deep)')}<text x="92" y="27" text-anchor="middle" style="fill:var(--mint-deep)">réseau MagicPallet</text></g>`;
  s+=`<text x="96" y="178" text-anchor="middle" class="sm">collectées</text><text x="324" y="178" text-anchor="middle" class="sm">livrées</text>`;
  return s+`</svg>`;
}
function figSplit(mode){   // distributeur : la collecte puis la livraison
  const Lf=[['Site 1',44],['Site 2',100],['Site 3',156]],Rt=[['Fournisseur 1',28],['Fournisseur 2',70],['Fournisseur 3',112],['Fournisseur 4',154]];
  let s=`<svg class="hw" viewBox="0 0 420 230" role="img" aria-label="MagicPallet récupère les palettes sur vos sites, puis livre vos fournisseurs">`;
  s+=`<text x="46" y="16" text-anchor="middle">Vos sites</text><text x="372" y="16" text-anchor="middle">Vos fournisseurs</text>`;
  Lf.forEach(([,y],i)=>{s+=`<path d="M72 ${y+10} L166 112" class="ln ok"/>`+hFlow(`M72 ${y+10} L166 112`,'var(--mint)',3,i*.8)});
  Rt.forEach(([,y],i)=>{s+=`<path d="M254 112 L324 ${y+14}" class="ln ok"/>`+hFlow(`M254 112 L324 ${y+14}`,'var(--mint)',3,i*.6+.3)});
  Lf.forEach(([l,y])=>{s+=hNode(46,y+10,'warehouse','',{r:20})});
  s+=`<circle cx="210" cy="112" r="44" fill="var(--mint-soft)" stroke="var(--mint)" stroke-width="2"/><circle cx="210" cy="112" r="32" fill="var(--navy)"/>${svgIc('exchange',198,100,24,'#fff')}`;
  Rt.forEach(([l,y])=>{s+=hPill(318,y,98,l)});
  s+=`<g transform="translate(24 202)"><rect width="150" height="24" rx="12" fill="var(--mint-soft)"/><text x="75" y="16" text-anchor="middle" style="fill:var(--mint-deep)">nous récupérons</text></g><g transform="translate(246 202)"><rect width="150" height="24" rx="12" fill="var(--mint-soft)"/><text x="75" y="16" text-anchor="middle" style="fill:var(--mint-deep)">nous livrons</text></g>`;
  return s+`</svg>`;
}
const HOW={
  livraison:{
    sub:'Vos palettes livrées chez Carrefour vous reviennent plus vite, sans que vous ayez à les réclamer.',
    s1:{t:'Aujourd’hui : un solde par transporteur, et des retours qui traînent',p:'Vous suivez un solde de palettes avec chacun de vos transporteurs. Mais pour récupérer vos palettes, un transporteur doit attendre que 495 palettes lui soient dues par un même entrepôt Carrefour : tant que ce seuil n’est pas atteint, rien n’est rendu, et vous relancez vos transporteurs un par un.'},
    s2:{t:'Avec MagicPallet : un seul solde',p:'Tous vos soldes sont additionnés. Dès que ce solde unique atteint 495 palettes, tous entrepôts confondus, un complet est livré sur votre site.'},
    steps:[['truck','Vous livrez et déclarez','Votre transporteur livre et repart, sans attendre de bon palette. Vous déclarez la livraison dans le logiciel, ou elle remonte de votre TMS, WMS ou ERP.'],['check','L’entrepôt valide','Il confirme ou conteste (photo, CMR) dans un délai convenu. Sans réponse, la livraison est validée.'],['boxes','Vous êtes livré','Dès que votre solde unique atteint 495 palettes, un complet est livré sur votre site, à la date convenue avec notre équipe dédiée.']],
    route:{t:'Vos palettes ne refont pas le trajet retour',p:'Les palettes sont échangées localement au sein de notre réseau : récupérées près de l’entrepôt, livrées près de chez vous. Nous évitons ainsi, en moyenne, près de 443 km de camion par complet (moyenne constatée chez nos clients actuels).'},
    tiles:[['cells','Un solde au lieu d’un par transporteur','Un seul suivi, quel que soit le nombre de transporteurs.'],['clock','Du temps libéré','Plus de bons palette, de relances ni de rapprochements.'],['truck','Des palettes plus vite','Un complet dès 495 palettes, tous entrepôts confondus.'],['leaf','Des économies de CO₂ valables officiellement','Les économies constatées sur vos relocalisations sont valables dans vos rapports publics et vos dispositifs de valorisation. Calcul fondé sur la Base Empreinte ADEME.']]},
  restitution:{
    sub:'Vous validez ce que vous devez à vos fournisseurs : MagicPallet reprend cette dette et la leur rembourse.',
    s1:{t:'Aujourd’hui : un solde par fournisseur, et des camions au fil de l’eau',p:'Pour chaque fournisseur, vous suivez un solde de palettes. Dès que la dette monte trop, vous organisez une livraison dédiée, puis une autre : plusieurs camions par fournisseur, au fil de l’eau, et un solde à réconcilier, parfois à justifier, pour chacun d’eux.'},
    s2:{t:'Avec MagicPallet : nous reprenons votre dette et nous la remboursons',p:'Au fil de vos enlèvements, vous validez dans l’outil ce que vous devez à chaque fournisseur.<br><br><b>Pour chaque entrepôt, ce solde validé devient celui de MagicPallet.</b> Ce n’est plus vous qui devez ces palettes, c’est nous. Vos fournisseurs n’ont plus qu’un seul solde, avec nous.<br><br>Nous les livrons, par complet : nous honorons notre propre dette.<br><br>En parallèle, dès qu’un entrepôt atteint un complet, nous planifions l’enlèvement chez vous. Les deux opérations sont indépendantes.'},
    steps:[['map','Vous validez vos soldes','Au fil de vos enlèvements, vous pointez dans l’outil ce que vous devez à chaque fournisseur. Nous suivons le reste.'],['truck','Nous récupérons chez vous','Dès qu’un entrepôt atteint un complet, nous vous contactons pour planifier l’enlèvement sur ce site, par nos soins ou par un membre du réseau.'],['warehouse','Nous remboursons vos fournisseurs','Nous suivons la dette et livrons vos fournisseurs par complet, quand c’est nécessaire : nous honorons notre propre dette.']],
    route:{t:'Entre les deux, vos palettes ne voyagent pas',p:'Grâce à notre réseau de palettes partagées, nous avons en moyenne des palettes disponibles à 40 km de n’importe quel fournisseur en France. La palette récupérée chez vous n’est donc pas celle livrée chez lui : nous livrons depuis le point du réseau le plus proche de lui, et nous récupérons chez vous dès qu’un complet est atteint.'},
    tiles:[['cells','Votre dette est reprise','Le solde que vous validez devient celui de MagicPallet : un seul solde par entrepôt, fini le suivi fournisseur par fournisseur.'],['clock','Beaucoup moins de suivi','Fini les relances, les réconciliations et les justificatifs sur ce que vous avez validé. Vous validez, nous remboursons.'],['truck','Des palettes qui restent près de chez vous','Chaque fournisseur est livré depuis le stock de palettes le plus proche de lui : plus de retour longue distance, moins de kilomètres.'],['leaf','Des économies de CO₂ valables officiellement','Les économies constatées sur vos relocalisations sont valables dans vos rapports publics et vos dispositifs de valorisation. Calcul fondé sur la Base Empreinte ADEME.']]}
};
HOW.loueur=Object.assign({},HOW.livraison,{
  sub:'Vos palettes ne sont plus louées : elles vous appartiennent et vous reviennent, sans facture à chaque palette expédiée.',
  s1:{t:'Aujourd’hui : vous payez le loueur à chaque palette expédiée',p:'Le loueur vous prête des palettes, les reprend chez Carrefour, puis vous facture un prix par palette. Plus vous expédiez, plus la facture monte, et à la fin vous ne possédez aucune palette.'},
  s2:{t:'Avec MagicPallet : des palettes EUR qui vous appartiennent',p:'Vous expédiez sur vos propres palettes EUR. Nous récupérons chez Carrefour le même nombre de palettes, par complet, et vous les livrons : plus de facture par palette. Vous ne supportez que la freinte constatée, sous 7 %.'},
  tiles:[['coins','Plus de facture par palette','Vous ne payez plus la location à chaque palette expédiée.'],['cells','Un seul solde','Un seul suivi, tous entrepôts Carrefour confondus.'],['clock','Du temps libéré','Moins de commandes, de reprises et de factures à rapprocher.'],['leaf','Des économies de CO₂ valables officiellement','Les économies constatées sur vos relocalisations sont valables dans vos rapports publics et vos dispositifs de valorisation. Calcul fondé sur la Base Empreinte ADEME.']]});
function figRent(){
  let s=`<svg class="hw" viewBox="0 0 420 296" role="img" aria-label="Vous payez le loueur à chaque palette livrée chez Carrefour : le loueur reprend les palettes et vous facture un prix par palette">`;
  s+=`<path d="M70 96 L350 96" class="ln bad"/>`+hFlow('M70 96 L350 96','var(--bad)',5,0)+hFlow('M70 96 L350 96','var(--bad)',5,2.5);
  s+=`<path d="M350 120 L240 208" class="ln bad faint"/>`+hFlow('M350 120 L240 208','var(--bad)',4,1);
  s+=`<path d="M180 208 L70 120" class="ln bad"/>`+hFlow('M180 208 L70 120','var(--bad)',4,2);
  s+=hNode(44,96,'warehouse','Votre site')+hNode(376,96,'warehouse','Carrefour')+hPill(150,194,120,'Loueur',{icon:'boxes'});
  s+=`<g transform="translate(26 166)"><rect width="104" height="24" rx="12" fill="var(--bad-soft)"/><text x="52" y="16" text-anchor="middle" style="fill:var(--bad)">€ / palette</text></g>`;
  s+=`<g transform="translate(20 252)"><rect width="380" height="28" rx="14" fill="var(--bad-soft)"/><text x="190" y="19" text-anchor="middle" style="fill:var(--bad)">Une facture à chaque palette expédiée</text></g>`;
  return s+`</svg>`;
}
function howCard(n,t,p,fig,cls){return `<section class="how-s ${cls||''}"><div class="how-c"><span class="how-n">${n}</span><h2>${t}</h2><p>${p}</p></div><div class="how-f">${fig}</div></section>`}
function drawHow(mode){
  howMode=mode;const H=HOW[mode],R=mode==='restitution';
  $$('#view [data-hm]').forEach(b=>{const on=b.dataset.hm===mode;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))});
  $('#how-sub').textContent=H.sub;
  const steps=`<section class="how-s how-steps"><div class="how-c"><span class="how-n">${R?4:3}</span><h2>Pas à pas, en trois étapes</h2><p>${R?'Un seul interlocuteur, et un logiciel pour suivre vos soldes.':'Un seul outil : le logiciel MagicPallet.'}</p></div><div class="how-f"><ol class="how-st">${H.steps.map((s,i)=>`<li><span class="st-i">${ic(s[0],22)}<b>${i+1}</b></span><div><h3>${s[1]}</h3><p>${s[2]}</p></div></li>`).join('')}</ol></div></section>`;
  const body=howCard(1,H.s1.t,H.s1.p,mode==='loueur'?figRent():figNetworkToday(mode)+(R?'':figThreshold()))
   +howCard(2,H.s2.t,H.s2.p,R?figSplit(mode):figHub(mode))
   +(R?howCard(3,'Un seul solde par entrepôt, pour tous vos fournisseurs','Pour chaque entrepôt, ce que vous avez enlevé chez chaque fournisseur est additionné dans un seul solde, repris par MagicPallet : un seul solde à suivre au lieu d’un par fournisseur. Côté fournisseur, un seul solde aussi, avec nous.',figBalances()):'')
   +steps
   +howCard(R?5:4,H.route.t,H.route.p,figRoute(mode))
   +`<section class="how-s end"><h2>Ce que ça change pour vous</h2><div class="how-tl">${H.tiles.map(t=>`<div class="how-t"><span>${ic(t[0],22)}</span><h3>${t[1]}</h3><p>${t[2]}</p></div>`).join('')}</div><div class="how-cta"><button class="btn primary" id="how-go" type="button">${ic('calc',16)}<span>Simuler mes économies</span></button><button class="btn ghost" id="how-talk" type="button">${ic('phone',16)}<span>En discuter ensemble</span></button></div></section>`;
  $('#how-body').innerHTML=body;
  if(reduceMotion)$$('#how-body animateMotion').forEach(a=>a.remove());
  const ss=$$('#how-body .how-s');
  if(window.IntersectionObserver&&!reduceMotion){if(window._hio)window._hio.disconnect();window._hio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');window._hio.unobserve(e.target)}}),{threshold:.12});ss.forEach(x=>window._hio.observe(x))}
  else ss.forEach(x=>x.classList.add('in'));
  $('#how-go').addEventListener('click',()=>go('simuler'));$('#how-talk').addEventListener('click',()=>openContact('simulation'));
}
function viewHow(){
  const mode=howMode||(REST()?'restitution':LOU()?'loueur':'livraison');
  $('#view').innerHTML=`<div class="how js-how"><div class="hero-t how-h"><div class="sc-top"><h1>Comment ça marche</h1><button class="btn ghost sm" type="button" id="how-back">${ic('arrow',14,'bk')}<span>Retour à ma simulation</span></button></div><p class="sc-sub" id="how-sub"></p>
   <div class="how-tg" role="group" aria-label="Vous êtes"><button type="button" data-hm="livraison"><b>Industriel · palettes EUR</b><small>Je livre la distribution, en échange EUR</small></button><button type="button" data-hm="loueur"><b>Industriel · palettes locatives</b><small>CHEP, LPR… : je paie par palette</small></button><button type="button" data-hm="restitution"><b>Distributeur</b><small>Je restitue des palettes à mes fournisseurs</small></button></div></div><div id="how-body"></div></div>`;
  drawHow(mode);
  $$('#view [data-hm]').forEach(b=>b.addEventListener('click',()=>{Tr.log('advanced_open',{what:'how:'+b.dataset.hm});drawHow(b.dataset.hm)}));
  $('#how-back').addEventListener('click',()=>go('simuler'));
}
function viewSims(){
  const cards=SC.list.map(sc=>{
    const st=Object.assign({},DEF,sc.state),c=calc(st),cur=sc.id===SC.cur;
    return `<article class="sc-c${cur?' cur':''}"><div class="sc-h"><h3 title="${esc(sc.name)}">${esc(sc.name)}</h3>${st.mode==='restitution'?'<span class="chip" title="Restitution de palettes à vos fournisseurs">Distributeur</span>':''}${LOU(st)?'<span class="chip" title="Palettes locatives (CHEP, LPR…)">Palettes locatives</span>':''}${cur?'<span class="chip">En cours</span>':''}</div>
      <dl class="sc-m"><div><dt>${st.mode==='restitution'?'Palettes restituées par an':'Palettes par an'}</dt><dd>${nf.format(Math.round(+st.volume||0))}</dd></div><div><dt>Sites</dt><dd>${nf.format(+st.sites||0)}</dd></div><div><dt>Gain net par an</dt><dd class="${c.hasG?(c.net>=0?'pos':'neg'):''}">${c.hasG?sgnR(c.net):'À compléter'}</dd></div></dl>
      <p class="sc-u">Modifiée ${ago(new Date(sc.ts||Date.now()).toISOString())}</p>
      <div class="sc-a"><button class="btn primary sm" type="button" data-a="open" data-id="${sc.id}">Ouvrir</button><button class="btn ghost sm" type="button" data-a="ren" data-id="${sc.id}">Renommer</button><button class="btn ghost sm" type="button" data-a="dup" data-id="${sc.id}">Dupliquer</button><button class="btn ghost sm" type="button" data-a="del" data-id="${sc.id}" aria-label="Supprimer ${esc(sc.name)}">${ic('trash',14)}</button></div></article>`}).join('');
  $('#view').innerHTML=`<div class="hero-t"><div class="sc-top"><h1>Mes simulations</h1><button class="btn primary" type="button" data-a="new">${ic('plus',16)}<span>Nouvelle simulation</span></button></div>
    <p class="sc-sub">Une simulation par entité, par site ou par hypothèse. Ouvrez-les, renommez-les, dupliquez-les ou supprimez-les : chacune garde ses propres valeurs.</p></div>
    <div class="sc-grid">${cards}</div>`;
  $$('#view [data-a]').forEach(b=>b.addEventListener('click',()=>{const a=b.dataset.a,id=b.dataset.id;
    if(a==='new')scNewDialog();else if(a==='open')scSwitch(id);else if(a==='ren')scRenameDialog(id);else if(a==='dup')scDup(id);else if(a==='del')scDelDialog(id)}));
}


/* ---------- modules verrouillés ---------- */
const MODS={
 dashboard:{g:'Piloter',n:'Tableau de bord',i:'gauge',p:'Tout pour piloter votre activité emballage, comme vous l’entendez',pts:['Un tableau de bord entièrement personnalisable : vos graphiques, sous tous les angles','Des indicateurs clés en temps réel : par site, par type de support, par partenaire, ou par groupe de partenaires ou de sites','Vos propres ratios et taux à créer et à piloter : freinte, casse, restitution, réemploi, contestation…','Des rapports à la demande et des extractions en un clic','Des seuils minimum et maximum, et des alertes dès qu’un seuil est franchi','Votre liste de tâches, liée à la gestion de votre parc de supports de manutention'],m:'dash'},
 gestion:{g:'Piloter',n:'Gérer mes flux et soldes',s:'Mes flux et soldes',i:'exchange',p:'Tous vos flux et tous vos soldes de supports de manutention, avec tous vos partenaires',pts:['Enregistrez vos flux : saisie, import Excel ou connexion à votre TMS, WMS ou ERP','Gérez vos partenaires : transporteurs, fournisseurs, destinataires…','Pilotez vos flux internes et externes','Suivez vos soldes avec ces partenaires : dettes et crédits','Gérez vos seuils, alertes et notifications avec vos partenaires'],hl:{i:'truck',t:'Le process palettes Carrefour s’y pilote aussi',p:'Le même outil pilote le nouveau process palettes Carrefour et tous vos autres flux, pour tous vos types de supports de manutention et avec tous vos partenaires.'},m:'list'},
 stocks:{g:'Piloter',n:'Gérer mes stocks',s:'Mes stocks',i:'boxes',p:'Vos supports, site par site, en temps réel',pts:['Stock global et par site, pour tous vos types de supports de manutention','Alertes dès qu’un seuil est franchi','Évolution dans le temps, exportable en un clic'],m:'bars'},
 relocalisation:{g:'Piloter',n:'Approvisionner mes sites',s:'Mes approvisionnements',i:'truck',p:'Vos palettes EUR reviennent là où vous en avez besoin',pts:['Pilotez les relocalisations de vos palettes EUR sur chacun de vos sites, via le service de relocalisation MagicPallet, au fil de vos expéditions','Suivez vos demandes en cours et leur état d’avancement','Indiquez à notre équipe dédiée le site, la quantité et le moment de livraison qui vous conviennent, selon vos capacités de stockage'],hl:{t:'Process palettes Carrefour',p:'Dès que 495 palettes EUR ont été expédiées chez Carrefour, tous entrepôts confondus, une livraison de 495 palettes EUR est programmée sur le site de votre choix.'},m:'list'},
 carte:{g:'Piloter',n:'Voir mes données sur une carte',s:'Ma carte',i:'map',p:'Vos données, visuellement, là où ça se passe',pts:['Vos sites, entrepôts et partenaires sur une seule carte','Vos stocks, vos flux et les soldes de vos partenaires, lieu par lieu','Les alertes déclenchées, là où elles se produisent','Zoom par région, par groupe de sites ou de partenaires'],m:'map'},
 couts:{g:'Mesurer',n:'Gérer mes coûts et mes économies',s:'Mes coûts et économies',i:'chartpie',p:'Ce que coûtent vos supports de manutention, et ce que vous économisez',pts:['Coûts de gestion, d’achat et de relocalisation réunis','Économies mesurées sur vos propres flux','Suivi par période et par site'],m:'bars'},
 carbone:{g:'Mesurer',n:'Mon bilan carbone',i:'leaf',p:'Le CO₂ que vos supports de manutention vous font gagner',pts:['Le CO₂ évité, calculé pour chaque relocalisation','Taux de réemploi par type de support et par site','Données à intégrer à votre bilan carbone'],hl:[{i:'leaf',t:'À chaque relocalisation, le CO₂ que vous évitez',p:'Notre système de matching inter-entreprises réduit de près de 93 %, en moyenne, le transport nécessaire au repositionnement des palettes EUR. À chaque relocalisation, MagicPallet vous indique la quantité de CO₂ ainsi évitée : des économies que vous pouvez utiliser officiellement dans vos rapports publics et vos dispositifs de valorisation officiels.'},{i:'shield',t:'Vos déclarations obligatoires',p:'Le réemploi de vos emballages se déclare chaque année, avec un objectif de 10 % pour tous les producteurs en 2027, et la REP emballages professionnels démarre le 1er janvier 2027. MagicPallet vous fournit vos données de réemploi, par type de support et par site, pour préparer ces déclarations.'}],m:'bars'},
 compte:{g:'Administrer',n:'Mon organisation',i:'sitemap',p:'Votre organisation, telle que vous la pensez',pts:['Dessinez vos établissements, leur arborescence et vos regroupements','Choisissez vos niveaux de consolidation des données','Définissez vos utilisateurs et leurs privilèges','Appliquez vos propres règles de gestion, selon vos pratiques'],m:'tree'},
 parametres:{g:'Administrer',n:'Mes paramètres',i:'gear',p:'Votre compte et vos préférences',pts:['Votre profil et vos coordonnées','Votre mot de passe et la sécurité de votre compte','Votre langue et vos préférences d’affichage','Vos préférences de notifications par e-mail'],m:'list'},
 aides:{g:'Administrer',n:'Aides',i:'help',p:'Tout pour démarrer vite',pts:['Guides pas à pas et documentation','Documentation de l’API pour vos équipes informatiques','Contact direct avec l’équipe MagicPallet'],m:'list'}
};
const PAGES={simuler:'Simuler mes économies',simulations:'Mes simulations',fonctionnement:'Comment ça marche',suivi:'Suivi des prospects'};

/* ---------- suivi (envoi au serveur) ---------- */
const ADMIN=document.body.dataset.admin==='1',isAdmin=ADMIN;window.ACCT_WAIT=!ADMIN;
const uuid=()=>crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:(r&3|8)).toString(16)});
const Tr={sid:uuid(),queue:[],active:0,hold:false,
 log(type,data){if(ADMIN)return;const sx=(type==='input_change'||type==='simulation'||type==='stock_estimate')&&scName()?{scn:scName(),scid:SC.cur}:{};if(sx.scn&&S.mode==='restitution')sx.mode='restitution';this.queue.push(Object.assign({t:Date.now(),type},data||{},sx));if(this.queue.length>200)this.queue.shift()},
 flush(final){
  if(ADMIN||!PROFILE||this.hold||(!this.queue.length&&!this.active))return;
  const evs=this.queue.splice(0,100),active=this.active,body=JSON.stringify({visit:this.sid,events:evs,active});this.active=0;
  try{if(final&&navigator.sendBeacon){navigator.sendBeacon('/api/track',new Blob([body],{type:'application/json'}));return}}catch(e){}
  fetch('/api/track',{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true,credentials:'same-origin'})
   .then(r=>{if(r.status>=500){this.queue.unshift(...evs);this.active+=active}}).catch(()=>{this.queue.unshift(...evs);this.active+=active});
 }};
let lastAct=Date.now();
['pointerdown','keydown','scroll','input'].forEach(e=>addEventListener(e,()=>{lastAct=Date.now()},{passive:true,capture:true}));
setInterval(()=>{if(!document.hidden&&Date.now()-lastAct<45000)Tr.active+=5},5000);
setInterval(()=>Tr.flush(),10000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)Tr.flush(true)});addEventListener('pagehide',()=>Tr.flush(true));

/* ---------- navigation ---------- */
/* ---------- menu de compte ---------- */
function renderAcct(){
  const box=$('#acct');if(!box)return;
  if(window.ACCT_WAIT)return;
  const p=PROFILE,known=!!(p&&p.first),adm=isAdmin;
  const ini=adm?'MP':known?((p.first[0]||'')+((p.last||'')[0]||'')).toUpperCase():'?';
  const name=adm?'Administrateur':known?[p.first,p.last].filter(Boolean).join(' '):'Se présenter';
  const sub=adm?'Back office MagicPallet':known&&p.company?p.company:'Espace découverte';
  const mail=encodeURIComponent('Suppression de mes données – espace découverte MagicPallet');
  box.innerHTML=`<button class="acct-b" type="button" data-am="toggle" aria-haspopup="menu" aria-expanded="false" aria-label="Menu du compte : ${esc(name)}"><span class="av">${esc(ini)}</span><span class="acct-t"><b>${esc(name)}</b><small>${esc(sub)}</small></span>${ic('chev',12)}</button>
  <div class="acct-m" id="acct-m" role="menu" hidden>
    <div class="am-h"><span class="av big" aria-hidden="true">${esc(ini)}</span><div><b>${esc(name)}</b><small>${esc(adm?'Back office':known&&p.company?p.company:'Visiteur')}</small><span class="am-badge"><i class="dot"></i>${adm?'Administration':'Espace découverte'}</span></div></div>
    ${adm?'':known?'':`<button class="am-i" role="menuitem" type="button" data-am="hi">${ic('userplus',16)}<span>Me présenter</span></button>`}
    ${adm?'':`<button class="am-i" role="menuitem" type="button" data-am="contact">${ic('phone',16)}<span>Parler à un expert</span></button>`}
    <a class="am-i" role="menuitem" href="mailto:${CONTACT.mail}">${ic('mail',16)}<span>Nous écrire</span></a>
    ${typeof ADMIN!=='undefined'&&ADMIN?`<a class="am-i" role="menuitem" href="/admin/logout">${ic('lock',16)}<span>Se déconnecter</span></a>`:''}
    
  </div>`;
}
function closeAcct(){const m=$('#acct-m');if(!m||m.hidden)return;m.hidden=true;const b=$('#acct [data-am="toggle"]');if(b)b.setAttribute('aria-expanded','false')}
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('#acct [data-am]');
  if(!b){if(!(e.target.closest&&e.target.closest('#acct')))closeAcct();return}
  const a=b.dataset.am;
  if(a==='toggle'){const m=$('#acct-m');const open=m.hidden;m.hidden=!open;b.setAttribute('aria-expanded',String(open))}
  else{closeAcct();if(a==='contact')openContact('general');if(a==='hi')openWelcome(null,'')}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAcct()});

const route=()=>{let h=(location.hash||'').slice(1);const hm=/^fonctionnement-(industriel|locatif|distributeur)$/.exec(h);if(hm){howMode={industriel:'livraison',locatif:'loueur',distributeur:'restitution'}[hm[1]];h='fonctionnement'}if(!h&&ADMIN)return'suivi';if(h==='demandes'&&isAdmin)return'suivi';return PAGES[h]&&(h!=='suivi'||isAdmin)?h:'simuler'};
function renderNav(){
  const cur=route(),RM=REST(),cf=CFG.logoCarrefour&&!RM;let h=`<div class="gl">${cf?`<span class="cfmini"><img src="${CF_IMG}" alt="" width="14" height="11"></span>`:''}${RM?'Restitution aux fournisseurs':'Process palettes Carrefour'}</div><button class="${cur==='simuler'||cur==='fonctionnement'?'on':''}" data-go="simuler" title="${RM?'Simuler ma restitution de palettes':'Simuler le process palettes Carrefour'}" aria-label="${RM?'Simuler mes économies, restitution aux fournisseurs':'Simuler mes économies, process palettes Carrefour'}">${cf?`<span class="ico-wrap">${ic('calc',20)}<i class="cfdot"><img src="${CF_IMG}" alt="" width="9" height="7"></i></span>`:ic('calc',20)}<span class="tx">Simuler mes économies</span></button><button class="sub" type="button" data-act="newsim" title="Créer une nouvelle simulation" aria-label="Nouvelle simulation">${ic('plus',20)}<span class="tx">Nouvelle simulation</span></button><button class="sub ${cur==='simulations'?'on':''}" type="button" data-go="simulations" title="Mes simulations" aria-label="Mes simulations${SC.list.length>1?', '+SC.list.length:''}">${ic('grid',20)}<span class="tx">Mes simulations</span>${SC.list.length>1?`<i class="nb">${SC.list.length}</i>`:''}</button>`;
  let lg='';for(const [k,m] of Object.entries(MODS)){if(m.g!==lg){lg=m.g;h+=`<div class="gl">${esc(lg)}</div>`}h+=`<button data-lock="${k}" title="Réservé aux clients" aria-label="${esc(m.n)} (réservé aux clients)">${ic(m.i,20)}<span class="tx">${esc(m.s||m.n)}</span><span class="lk">${ic('lock',13)}</span></button>`}
  if(isAdmin)h+=`<div class="sep"></div><div class="gl">Administration</div><button class="${cur==='suivi'?'on':''}" data-go="suivi">${ic('shield',20)}<span class="tx">Suivi des prospects</span></button>`;
  $('#nav').innerHTML=h;
  if(BO.loaded)setNavBadge(BO.reqs.filter(r=>r.status==='new').length);
  $('#b-side-contact').innerHTML=ic('mail',16)+'<span class="tx">Parler à un expert</span>';
  $('#hb').innerHTML=ic('bars',22);$('#side-x').innerHTML=ic('x',20);$('#tb-talk').innerHTML=ic('phone',15)+'<span class="tb-t">Parler à un expert</span>';
  renderAcct();
}
function go(p){if(location.hash==='#'+p)render();else location.hash=p}
function render(){
  clearInterval(BO.poll);
  const p=route();document.title=(PAGES[p]||'MagicPallet')+' · MagicPallet';renderNav();closeDrawer();closeSide();$('#mbar').classList.toggle('off',p!=='simuler');
  Tr.log('page_view',{page:p});
  if(p==='suivi')viewAdmin();else if(p==='simulations')viewSims();else if(p==='fonctionnement')viewHow();else viewSim();
  scrollTo(0,0);
}
addEventListener('hashchange',render);

/* ---------- simulateur ---------- */
const cardStep=(k,t,d,icon,min,max)=>`<div class="card"><div class="ch"><span class="bd">${ic(icon,18)}</span><div><h3>${t}</h3><p>${d}</p></div></div><div class="stp"><button type="button" data-step="${k}" data-d="-1" aria-label="Diminuer">${ic('minus',14)}</button><div class="inp"><input data-k="${k}" type="number" min="${min}" max="${max}" step="1" inputmode="numeric" aria-label="${t}"></div><button type="button" data-step="${k}" data-d="1" aria-label="Augmenter">${ic('plus',14)}</button></div></div>`;
const PRESETS={small:{label:'Petit',volume:6000,sites:1,transporteurs:2,entrepots:3},mid:{label:'Moyen',volume:100000,sites:2,transporteurs:3,entrepots:5},big:{label:'Grand',volume:480000,sites:4,transporteurs:6,entrepots:10}};
const KEYS=['volume','sites','gestion','heures','stock','urgence','perdues','transporteurs','entrepots'];
const touched=new Set();
function initTouched(){touched.clear();for(const k of KEYS){if(k==='gestion'){if(S.gestion>0)touched.add(k)}else if(S[k]!==DEF[k])touched.add(k)}if(S.stockAuto)touched.add('stock')}
function markTouched(k){if(k==='gestion'){S.gestion>0?touched.add(k):touched.delete(k)}else if(KEYS.includes(k))touched.add(k)}
const FILL=['volume','sites','gestion','heures','stock','urgence','perdues'];
function filled(k){
  if(k==='gestion')return S.gestion>0;
  if(k==='volume'||k==='sites')return touched.has(k);
  const el=document.querySelector('[data-k="'+k+'"]'),has=!!el&&el.value!=='';
  return k==='stock'?(!!S.stockAuto||(touched.has('stock')&&has)):(touched.has(k)&&has);
}
function nextStep(){
  const R=REST();
  if(!touched.has('volume'))return{t:R?'Entrez votre volume restitué':'Entrez votre volume annuel',sel:'#in-volume'};
  if(!(S.gestion>0))return{t:R?'Ajoutez ce que vous coûtent vos retours par palette':LOU()?'Ajoutez ce que votre loueur vous facture par palette':'Ajoutez ce que vos transporteurs vous facturent par palette',sel:'[data-k="gestion"]'};
  if(!filled('heures'))return{t:R?'Indiquez le temps passé à suivre vos soldes':'Indiquez le temps passé à relancer',sel:'[data-k="heures"]'};
  if(!R){
    if(!filled('stock'))return{t:LOU()?'Estimez votre stock de départ':'Estimez votre stock immobilisé',sel:'#b-est'};
    if(!LOU()&&!filled('urgence'))return{t:'Avez-vous racheté des palettes en urgence ?',sel:'[data-k="urgence"]',open:true};
    if(!LOU()&&!filled('perdues'))return{t:'Quelle part des palettes ne revient jamais ?',sel:'[data-k="perdues"]',open:true};
  }
  return{t:'Votre estimation est complète : discutons-en ensemble',cta:true};
}
function updCad(){
  const c=cadence(S),T=CFG.seuil;
  let big='–';
  if(c.V){big=c.D<1?`Votre solde atteint ${T} palettes en <em>${Math.ceil(12/c.perYear)} mois</em>`:c.interval>=1.5?`Une livraison de <b>${T} palettes</b> tous les <em>${fd(c.interval)} jours</em>`:`<em>${(c.perYear/365).toFixed(1).replace('.',',')} livraisons</em> de <b>${T} palettes</b> par jour`}
  $('#cad-big').innerHTML=big;
  $('#cad-sub').textContent=c.V&&c.D<1?'Au rythme de vos expéditions, aucune livraison complète n’intervient sur les 12 prochains mois.':'';
  $('#cad-n').textContent=c.V?(c.D<1?'< 1':nf.format(c.D)):'–';
  {const t=c.D*CFG.kmEvites*CFG.kgCo2Km/1000;$('#cad-co2').textContent=c.V&&c.D>=1?'≈ '+(t<10?t.toFixed(1).replace('.',','):nf.format(Math.round(t))):'–'}
  const mx=Math.max(1,...c.months.map(m=>m.count));
  $('#cad-chart').innerHTML=c.months.map(m=>`<div class="cm" title="${esc(m.label)} : ${m.count} livraison${m.count>1?'s':''}"><b>${m.count}</b><div class="bw"><i style="height:${Math.max(3,m.count/mx*100).toFixed(0)}%"></i></div><span><em class="ml">${esc(m.label)}</em><em class="ms">${esc(m.label[0].toUpperCase())}</em></span></div>`).join('');
  $('#cad-sites').textContent=(c.N>1&&c.D>=1)?`Sur vos ${c.N} sites, chacun serait livré environ tous les ${fd(365*c.N/c.D)} jours.`:'';
  const n0=c.siteCounts[0],slow=c.N>1&&c.D>=1&&(n0===0||365/n0>60);
  $('#cad-tip').innerHTML=ic('arrow',14)+'<span>'+(!c.V?'Renseignez votre volume pour voir votre cadencier.':c.D<1?'Chaque livraison est de '+T+' palettes : dès que votre solde les atteint, elle est programmée sur le site de votre choix.':slow?`En regroupant vos livraisons sur un seul site, vous êtes livré tous les <b>${fd(c.interval)} jours</b> au lieu de ${n0?fd(365/n0):'jamais sur 12 mois'}. Vous choisissez le site de livraison.`:c.N>1?'Chaque livraison de '+T+' palettes va sur un seul site, à tour de rôle ou selon vos instructions. Vous indiquez à notre équipe dédiée le site de livraison.':'Vous choisissez le site de livraison : un seul, ou plusieurs selon vos besoins.')+'</span>';
  $('#cad-tip').style.display=slow?'':'none';
}
function bindGauge(){
  const g=$('#gauge');if(!g)return;
  const [lo,hi]=gRange(),field=()=>$('[data-k="gestion"]');
  const at=e=>{const b=g.getBoundingClientRect();return Math.round((lo+(hi-lo)*clamp((e.clientX-b.left)/b.width,0,1))*100)/100};
  const set=v=>{const f=field();f.value=String(+v.toFixed(2));f.dispatchEvent(new Event('input',{bubbles:true}))};
  const done=()=>field().dispatchEvent(new Event('change',{bubbles:true}));
  let drag=false;
  g.addEventListener('selectstart',e=>e.preventDefault());
  const ghost=$('#mk-ghost'),tg=$('#t-ghost');
  g.addEventListener('pointerdown',e=>{drag=true;g.classList.remove('hov');g.classList.add('drag');g.setPointerCapture(e.pointerId);set(at(e))});
  g.addEventListener('pointermove',e=>{
    if(drag){set(at(e));return}
    if(e.pointerType!=='mouse')return;
    const v=at(e),p=calc({...S,gestion:v});
    g.classList.add('hov');ghost.style.left=((v-lo)/(hi-lo)*100)+'%';tg.textContent=`${eur2(v)} · ${sgnR(p.net)}`;tg.classList.toggle('neg',p.net<=0);
  });
  g.addEventListener('pointerleave',()=>{g.classList.remove('hov');ghost.style.left='';tg.textContent='Glissez';tg.classList.remove('neg')});
  const end=()=>{if(!drag)return;drag=false;g.classList.remove('drag');done()};
  g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end);
  g.addEventListener('keydown',e=>{
    const k=e.key;if(!['ArrowRight','ArrowUp','ArrowLeft','ArrowDown','Home','End'].includes(k))return;e.preventDefault();
    const cur=+field().value||Math.round(calc(S).seuil*100)/100,st=e.shiftKey?0.10:0.01;
    set(clamp(k==='Home'?lo:k==='End'?hi:cur+((k==='ArrowRight'||k==='ArrowUp')?st:-st),lo,hi));done();
  });
}
function updHero(r){
  const FL=REST()?FILL.slice(0,4):LOU()?FILL.slice(0,5):FILL,p=Math.min(100,25+Math.round(75*FL.filter(filled).length/FL.length)),n=nextStep();
  const ex=$('#ex-chip');ex.textContent=r.hasG?'Votre simulation':(CFG.exempleGestion&&r.V&&r.netAt(CFG.exempleGestion)>0?'Exemple illustratif':'À compléter');ex.classList.toggle('mine',!!r.hasG);
  $('#prec-l').textContent=p<45?'Estimation de départ':p<75?'Estimation affinée':'Estimation fiable';$('#prec-p').textContent=p+' %';$('#prec-i').style.width=p+'%';
  const b=$('#next-step');b.innerHTML=`<span>${esc(n.t)}</span>${ic('arrow',13)}`;b._n=n;frRender();
}
function setupSteps(){
  $$('#steps [data-s]').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.s).scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'})));
  if(window._spf)window.removeEventListener('scroll',window._spf);
  let raf=0;const mark=()=>{raf=0;const ids=['sec-flux','sec-mp','sec-cad'].filter(id=>{const el=document.getElementById(id);return el&&el.offsetParent!==null});if(!ids.length)return;let cur=ids[0];ids.forEach(id=>{if(document.getElementById(id).getBoundingClientRect().top<=innerHeight*.35)cur=id});$$('#steps [data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===cur))};
  window._spf=()=>{if(!raf)raf=requestAnimationFrame(mark)};window.addEventListener('scroll',window._spf,{passive:true});mark();
}

/* ---------- frise de saisie ---------- */
const FR={cur:0,done:{}};
const CHKI='<svg viewBox="0 0 24 24" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const frSum={volume:()=>`${nf.format(+S.volume||0)} palettes / an`,gestion:()=>+S.gestion>0?`${eur2(+S.gestion)} / palette`:'',sites:()=>{const n=Math.round(+S.sites||1);return n+(n>1?' sites':' site')},heures:()=>`${nf.format(+S.heures||0)} h / mois`,stock:()=>`${nf.format(Math.round(S.stockAuto?estStk(S):(+S.stock||0)))} palettes`,freinte:()=>`${String(+S.freinte||0).replace('.',',')} % de freinte`};
function frImpact(){const R=REST(),LO=LOU(),ref=R?1.2:LO?CFG.repereLoueur:1,b=Object.assign({},S,{gestion:+S.gestion>0?+S.gestion:ref}),base=calc(b).net,f=o=>Math.abs(calc(Object.assign({},b,o)).net-base),n=Math.max(1,Math.round(+b.sites||1));return{volume:f({volume:(+b.volume||0)*1.2}),gestion:f({gestion:b.gestion*1.2}),sites:f({sites:n+Math.max(1,Math.round(n*.2))}),heures:f({heures:(+b.heures||0)+10})}}
function frRender(){
  const els=Array.from(document.querySelectorAll('#rail .fs'));if(!els.length)return;
  {let n=0;els.forEach(el=>{if(getComputedStyle(el).display!=='none')el.querySelector('.fs-n span').textContent=++n})}
  els.forEach((el,i)=>{const k=el.dataset.key,s=i===FR.cur?'active':FR.done[k]?'done':'todo';el.dataset.s=s;el.querySelector('.fs-h').setAttribute('aria-expanded',String(s==='active'));const sm=el.querySelector('.fs-sum');if(sm)sm.textContent=frSum[k]?frSum[k]():''});
  const im=frImpact(),mx=Math.max(1,...Object.values(im));
  els.forEach(el=>{const e=el.querySelector('.fs-imp'),k=el.dataset.key;if(!e||im[k]==null)return;const r=im[k]/mx,l=r>.55?3:r>.2?2:1;e.dataset.l=l;e.lastElementChild.textContent=['','Impact faible','Impact moyen','Impact fort'][l]});
  const g=document.querySelector('#rail [data-key="gestion"]');if(g){const ok=+S.gestion>0,b=g.querySelector('[data-fnext]');b.disabled=!ok;g.querySelector('.fs-need').textContent=ok?'':'Saisissez un montant pour continuer'}
  const rg=document.getElementById('rg-sites');if(rg&&document.activeElement!==rg)rg.value=Math.min(+rg.max||50,Math.max(1,Math.round(+S.sites||1)));
}
function frReveal(el){const f=el&&el.closest&&el.closest('#rail .fs');if(!f)return;const i=Array.from(document.querySelectorAll('#rail .fs')).indexOf(f);if(i>=0&&FR.cur!==i){FR.cur=i;frRender()}}
function frBind(){
  const rail=$('#rail');if(!rail)return;
  if(!REST()&&!LOU()){const g=k=>rail.querySelector('.fs[data-key="'+k+'"]'),aff=g('affiner');['volume','stock','heures','gestion','sites'].forEach(k=>{const e=g(k);if(e)rail.insertBefore(e,aff||null)})}   // industriel palettes EUR : stock, temps, puis la question clé (coût facturé), sites en dernier
  rail.addEventListener('click',e=>{
    const els=Array.from(rail.querySelectorAll('.fs')),h=e.target.closest('.fs-h');
    if(h){const i=els.indexOf(h.closest('.fs'));FR.cur=FR.cur===i?-1:i;frRender();if(FR.cur===i)setTimeout(()=>els[i].scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'nearest'}),60);return}
    const b=e.target.closest('[data-fnext]');if(!b||b.disabled)return;
    const el=b.closest('.fs'),i=els.indexOf(el);FR.done[el.dataset.key]=true;
    let j=-1;for(let n=i+1;n<els.length;n++){if(els[n].offsetParent!==null&&!FR.done[els[n].dataset.key]){j=n;break}}
    FR.cur=j;frRender();Tr.log('step_done',{k:el.dataset.key});
    setTimeout(()=>(j>=0?els[j]:$('#res')).scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:j>=0?'start':'center'}),80)});
  const rg=$('#rg-sites');if(rg)rg.addEventListener('input',()=>{const inp=$('[data-k="sites"]');inp.value=rg.value;inp.dispatchEvent(new Event('input',{bubbles:true}))});
}
function viewSim(){
  const R=REST(),LO=LOU();document.body.classList.toggle('m-r',R);document.body.classList.toggle('m-l',LO);
  $('#view').innerHTML=`
  <div class="hero-t"><h1>Combien allez-vous économiser ?</h1>
   <ul class="trust">${R?`<li>${ic('check',13)}Un seul solde par entrepôt, pour tous vos fournisseurs</li><li>${ic('check',13)}Des palettes qui ne refont plus le trajet retour</li>`:`<li>${CFG.logoCarrefour?'<span class="cfpill"><img src="'+CF_IMG+'" alt="Carrefour" width="25" height="20"></span>':ic('check',13)}Process intégré aux accords RSE de Carrefour</li><li>${ic('check',13)}100 % des entrepôts Carrefour en France</li>`}</ul>
   <div class="scn-w" id="scn-w"><span class="scn-g" id="scn-g" hidden><span class="scn-l">Simulation</span><button type="button" class="scn-b" id="scn-b" aria-haspopup="menu" aria-expanded="false" title="Changer de simulation"><span id="scn-n"></span>${ic('chev',13)}</button></span><button type="button" class="how-b" id="how-b" title="Comprendre le fonctionnement en quelques schémas">${HOW_IC}<span>Comment ça marche ?</span></button><div class="acct-m scn-m" id="scn-m" role="menu" hidden></div></div></div>
  <nav class="steps" id="steps" aria-label="Étapes de la simulation"><button type="button" data-s="sec-flux"><i>1</i>Votre situation</button><button type="button" data-s="sec-mp"><i>2</i>Votre tarif</button>${R?'':'<button type="button" data-s="sec-cad"><i>3</i>Votre cadencier</button>'}</nav>
  <div class="sim"><div>
    <section class="panel" id="sec-flux"><h2>Votre situation</h2>
      <div class="rail" id="rail">${(()=>{let n=0;const nx=()=>++n;const fs=(key,title,body,o={})=>`<section class="fs${o.cls?' '+o.cls:''}" data-key="${key}"${o.id?` id="${o.id}"`:''} data-s="todo"><div class="fs-sp"><div class="fs-n"><span>${nx()}</span>${CHKI}</div><div class="fs-seg"><i></i></div></div><div class="fs-b"><div class="fs-c"><button type="button" class="fs-h" aria-expanded="false"><h3>${title}</h3><span class="fs-sum"></span><span class="fs-ed">Modifier</span>${o.imp?'<span class="fs-imp"><b><i></i><i></i><i></i></b><span></span></span>':o.tag?`<span class="fs-tag">${o.tag}</span>`:''}</button><div class="fs-m"><div><div class="fs-in">${body}<div class="fs-act"><button type="button" class="btn primary sm" data-fnext>${o.last?'Terminer':'Continuer'}</button><span class="fs-need"></span></div></div></div></div></div></div></section>`;const TV=R?'Combien de palettes EUR restituez-vous à vos fournisseurs par an ?':'Combien de palettes EUR livrez-vous chez Carrefour par an ?',TK=R?'Combien vous coûtent vos retours de palettes chez vos fournisseurs ?':LO?'Quel prix votre loueur vous facture-t-il par palette ?':'Combien vos transporteurs vous facturent-ils pour la gestion des palettes EUR ?',TS=R?'Vos sites':'Sites d’expédition',TSS=R?'Combien de vos entrepôts réceptionnent les marchandises de vos fournisseurs sur palettes EUR ?':'Depuis combien de sites expédiez-vous ?',TH=R?'Temps passé à suivre et réconcilier vos soldes':LO?'Temps passé à gérer vos palettes locatives':'Temps passé à suivre les soldes et à relancer',TST=LO?'Stock de palettes EUR à acheter au départ':'Stock de palettes immobilisé en attendant les retours';return fs('volume',TV,`      <div class="card span2"><div class="ch"><span class="bd">${ic('boxes',18)}</span><div><h3>${R?'Palettes EUR restituées à vos fournisseurs':'Palettes EUR livrées chez Carrefour'}</h3><p>${R?'Par an, par livraisons dédiées (hors mises à disposition)':'Par an, tous entrepôts confondus'}</p></div></div>
        <div class="inp"><input id="in-volume" data-k="volume" type="number" min="1000" step="1000" inputmode="numeric" aria-label="Palettes livrées par an"><span>palettes / an</span></div>
        <input id="rg-volume" type="range" min="0" max="100" step="0.5" aria-label="Volume annuel (échelle logarithmique)"></div>
`,{imp:1})+fs('gestion',TK,`      <div class="card span3 kc kc-empty" id="key-card"><div class="ch"><span class="bd">${ic('coins',18)}</span><div><h3>${R?'Combien vous coûtent vos retours de palettes chez vos fournisseurs ?':LO?'Quel prix votre loueur vous facture-t-il par palette ?':'Combien vos transporteurs vous facturent-ils pour la gestion des palettes EUR ?'}</h3><p>${R?'Coût total annuel de transport ÷ palettes livrées chez vos fournisseurs dans l’année. Un ordre de grandeur suffit.':LO?'Prix facturé par votre loueur (CHEP, LPR…) pour chaque palette livrée, tout compris : location, transport, manutention. Un ordre de grandeur suffit.':'Hors prix du transport : souvent une ligne « gestion palettes » sur leurs factures, sinon demandez-leur. Un ordre de grandeur suffit.'}</p></div></div>
        <div class="inp" id="w-gestion"><input data-k="gestion" type="number" min="0" step="0.01" inputmode="decimal" placeholder="0,00" aria-label="Montant facturé par vos transporteurs pour la gestion des palettes, par palette"><span>€ HT / palette</span></div>
        <div class="gz" id="gz">
          <div class="gauge" id="gauge" role="slider" tabindex="0" aria-label="Montant facturé par vos transporteurs, par palette" aria-valuemin="0.5" aria-valuemax="${R?3.5:LO?5:2.5}" aria-valuenow="0.5">${(R||LO)?'':'<span class="band" title="Fourchette habituelle, à titre informatif"><b>Fourchette habituelle</b></span>'}<i class="fill" id="g-fill" style="display:none"></i><span class="mk thr" id="mk-thr"><b id="t-thr"></b></span><span class="mk ghost" id="mk-ghost"><b id="t-ghost">Glissez</b></span><span class="mk you" id="mk-you"><b id="t-you"></b></span></div>
          <div class="gauge-sc"><span>${LO?'1,00':'0,50'} €</span><span>${R?'3,50':LO?'5,00':'2,50'} €</span></div>
          ${(R||LO)?'':'<div class="g-band"><i></i><span>fourchette habituelle, à titre informatif</span></div>'}
          <div class="gz-k"><b id="gz-kv" class="blank">+ ••• €</b><span id="g-msg"></span></div></div>
        <span class="chip" id="c-gestion"></span></div>
`,{imp:1})+fs('sites',TSS,`<div class="card"><div class="ch"><span class="bd">${ic('warehouse',18)}</span><div><h3>${TS}</h3><p>${R?'Il s’agit du nombre de vos sites recevant les palettes EUR des fournisseurs':'Ceux qui expédient vers vos clients'}</p></div></div><div class="inp"><input data-k="sites" type="number" min="1" max="500" step="1" inputmode="numeric" aria-label="${TS}"><span>${R?'entrepôt(s)':'site(s) d’expédition'}</span></div><input class="fr-rg" id="rg-sites" type="range" min="1" max="${R?200:50}" step="1" aria-label="Sites (curseur)"><div class="fr-tk"><span>1</span><span>${R?100:25}</span><span>${R?200:50} et +</span></div></div>`,{imp:1})+fs('heures',TH,`        <div class="card hasw${R?' span2':''}"><button type="button" class="why" data-why="temps" aria-expanded="false" aria-label="Comment on estime le temps de suivi">?</button><div class="ch"><span class="bd">${ic('clock',18)}</span><div><h3>${R?'Temps passé à suivre et réconcilier vos soldes':LO?'Temps passé à gérer vos palettes locatives':'Temps passé à suivre les soldes et à relancer'}</h3><p>${R?'Soldes avec chaque fournisseur, gestion des litiges, recherche des pièces justificatives, e-mails et appels':LO?'Commandes, suivi des livraisons et des reprises, rapprochement des factures du loueur, e-mails et appels':'Rapprochement des soldes avec les transporteurs, désaccords, e-mails et appels, facturation des dettes non soldées'}</p></div></div>
          <div class="inp"><input data-k="heures" type="number" min="0" step="1" inputmode="numeric" aria-label="Heures par mois"><span>heures / mois</span></div><p class="why-p" id="why-temps" hidden></p><span class="chip" id="c-temps"></span></div>
`,{imp:1})+(fs('stock',TST,`        <div class="card hasw only-liv"><button type="button" class="why" data-why="stock" aria-expanded="false" aria-label="Comment on estime le stock immobilisé">?</button><div class="ch"><span class="bd">${ic('hourglass',18)}</span><div><h3>${LO?'Stock de palettes EUR à acheter au départ':'Stock de palettes immobilisé en attendant les retours'}</h3><p>${LO?'En quittant les palettes locatives, vous avez besoin d’un premier stock de palettes EUR pour ne jamais être à sec. Coût porté par l’année 1 uniquement.':'Ces palettes sont chez vos clients, dues par vos transporteurs : vous ne pouvez pas les réutiliser. Un entrepôt ne les rend qu’à partir de 495 dues. En attendant, vous gardez plus de stock que nécessaire pour continuer à expédier.'}</p></div></div>
          <div class="row2"><div class="inp" id="w-stock"><input data-k="stock" type="number" min="0" step="50" inputmode="numeric" aria-label="Palettes immobilisées"><span>palettes</span></div><button class="btn ghost sm" type="button" id="b-est">Estimer pour moi</button></div><p class="why-p" id="why-stock" hidden></p><p class="why-p" id="est-note" hidden></p><span class="chip" id="c-stock"></span></div>
`,{cls:'only-liv'}))+(LO?fs('freinte','Freinte et valeur de la palette',`<div class="card"><div class="ch"><span class="bd">${ic('boxes',18)}</span><div><h3>Freinte et valeur de la palette</h3><p>Freinte : pertes et casse justifiées par le receveur. Sous ${CFG.plafondFreinte} %, elle reste à votre charge ; au-delà, MagicPallet remplace gratuitement. Moyenne constatée chez nos clients : 2,8 %. La valeur d’une palette EUR varie avec le marché : ajustez-la.</p></div></div><div class="row2"><div class="inp"><input data-k="freinte" type="number" min="0" max="100" step="0.1" inputmode="decimal" aria-label="Taux de freinte constatée"><span>% de freinte</span></div><div class="inp"><input data-k="valPal" type="number" min="0" step="0.5" inputmode="decimal" aria-label="Valeur d’une palette EUR"><span>€ / palette EUR</span></div></div><span class="chip" id="c-freinte"></span></div>`,{}):'')+fs('affiner','Pour affiner votre estimation',`
    <details class="adv" id="refine" open><summary>${ic('chev',14)}<span>${R?'Coût horaire du temps de suivi':LO?'Coût horaire du temps de suivi':'Transporteurs, entrepôts, achats d’urgence, palettes perdues'}</span><em>facultatif</em></summary>
    <div class="cards two inner-g only-liv no-lou">
      ${cardStep('transporteurs','Combien de transporteurs livrent Carrefour pour vous ?','Ceux qui rapatrient vos palettes','truck',1,60)}
      ${cardStep('entrepots','Combien d’entrepôts Carrefour livrez-vous ?','Où se cumulent vos soldes','boxes',1,80)}
      <div class="card"><div class="ch"><span class="bd">${ic('cart',18)}</span><div><h3>Achats de palettes en urgence</h3><p>Quand les retours tardent et que vous rachetez pour expédier. Laissez 0 s’il n’y en a pas.</p></div></div>
        <div class="inp"><input data-k="urgence" type="number" min="0" step="10" inputmode="numeric" aria-label="Palettes achetées en urgence par an"><span>palettes / an</span></div><span class="chip" id="c-urgence"></span></div>
      <div class="card"><div class="ch"><span class="bd">${ic('boxes',18)}</span><div><h3>Palettes jamais récupérées</h3><p>Part des palettes livrées que vos transporteurs ne vous rendent jamais</p></div></div>
        <div class="inp"><input data-k="perdues" type="number" min="0" max="100" step="0.5" inputmode="decimal" aria-label="Pourcentage de palettes non récupérées"><span>% des palettes</span></div><span class="chip" id="c-perdues"></span></div>
    </div>
    <details class="adv inner${(R||LO)?' flat':''}" id="adv"${(R||LO)?' open':''}><summary>${ic('chev',14)}<span>Hypothèses avancées</span></summary><div class="g3">
      <label class="only-liv${LO?' no-lou':''}">Valeur d’une palette EUR 2nd choix (€)<div class="inp"><input data-k="valPal" type="number" min="0" step="0.5" inputmode="decimal"></div></label>
      <label>Coût horaire total employeur, frais indirects inclus (€)<div class="inp"><input data-k="tauxHoraire" type="number" min="0" step="1" inputmode="decimal"></div></label>
      <label class="only-liv no-lou">Coût du capital (% / an)<div class="inp"><input data-k="taux" type="number" min="0" max="100" step="0.5" inputmode="decimal"></div></label>
      <label class="only-liv no-lou">Frais de stockage : personnel, locaux, assurance (% / an)<div class="inp"><input data-k="fraisStock" type="number" min="0" max="100" step="0.5" inputmode="decimal"></div></label></div></details></details>`,{tag:'Optionnel',id:'sec-couts',last:1,cls:'fs-tpl-last'});})()}
      </div>
    </section>
    <section class="panel mp" id="sec-mp"><h2>Votre tarif MagicPallet</h2>
      <div class="ticket">
        <div class="tk-row"><span class="bd">${ic('sync',20)}</span><div class="tk-l"><b>Relocalisation de palettes EUR</b><small id="mp-r-tier"></small><small class="eq" id="mp-r-an"></small></div><div class="tk-v"><b id="mp-r-pu">–</b><small>HT / palette</small></div></div>
        <div class="tk-row"><span class="bd">${ic('cells',20)}</span><div class="tk-l"><b>Abonnement mensuel</b><small class="eq" id="mp-s-an"></small></div><div class="tk-v"><b id="mp-s-m">–</b><small>HT / mois</small></div></div>
        <div class="tk-sub">
          <div class="tk-line"><div><b>Usage de la plateforme</b><small id="mp-l-sub"></small></div><span class="amt"><b id="mp-l-m">–</b> / mois</span></div>
          <div class="tk-line only-liv"><div><b>Consolidation et avance des palettes</b><small id="mp-c-sub"></small></div><span class="amt"><b id="mp-c-m">–</b> / mois</span></div>
        </div>
        <div class="tk-total"><div><small>Coût MagicPallet estimé</small><b id="mp-t">–</b></div><p id="mp-t-sub"></p></div>
      </div>
      
      <p class="nudge" id="nudge"></p>
      <details class="adv slim" id="adv-incl"><summary>${ic('chev',14)}<span>Ce que comprend votre abonnement</span></summary><ul class="incl">
        <li><b>Usage de la plateforme</b> : tableau de bord, flux et soldes, stocks, carte, coûts et bilan carbone, pour tous vos types de supports de manutention, avec tous vos clients, transporteurs et fournisseurs.</li>
        <li class="only-liv"><b>Consolidation et avance des palettes</b> : votre solde consolidé sur tous les entrepôts Carrefour, et les palettes avancées par MagicPallet.</li></ul></details>
      <details class="adv slim" id="adv-stair"><summary>${ic('chev',14)}<span>Voir les paliers de tarif</span><em id="stair-c"></em></summary>
        <div class="stair" id="stair" role="img" aria-label="Paliers de tarif de relocalisation selon le volume annuel"></div>
        <div class="stair-ax"><span>5 000 palettes</span><span></span><span>500 000+</span></div></details>
      <details class="adv slim" id="adv-vol"><summary>${ic('chev',14)}<span>Et si mon volume varie ?</span></summary><ul class="rules"><li>Entre 90 % et 100 % de votre engagement, rien de plus à payer.</li><li>Au-delà, le même tarif s’applique, et un palier supérieur vous est proposé.</li><li>En dessous de 90 %, un ajustement s’applique : il est détaillé dans votre proposition.</li><li>Cette simulation suppose que vous relocalisez exactement votre engagement.</li></ul></details>
      </section>
    <section class="panel only-liv" id="sec-cad"><h2>Votre cadencier de récupération</h2>
      <div class="cad-hero"><div><div class="big-t" id="cad-big">–</div><span class="sub" id="cad-sub"></span><span class="chip" style="display:inline-block;margin-top:10px">Rythme modulable selon vos capacités de stockage</span></div>
        <div class="cad-k"><div><b id="cad-n">–</b><small>livraisons par an</small></div><div><b id="cad-co2">–</b><small>tonnes de CO₂ évitées par an (estimation)<button type="button" class="why in" data-why="co2" aria-expanded="false" aria-label="Comment on estime les économies de CO₂">?</button></small></div></div><p class="why-p" id="why-co2" hidden style="flex-basis:100%"></p></div>
      <p class="cad-ct" style="margin:18px 0 6px;font-weight:600;font-size:.95rem">Complets livrés par mois <span style="font-weight:400;opacity:.7">(${CFG.seuil} palettes chacun)</span></p><div class="cad-chart" id="cad-chart" role="img" aria-label="Livraisons prévues, mois par mois"></div>
      <p class="fine" id="cad-sites" style="margin:10px 2px 0"></p>
      <p class="nudge" id="cad-tip"></p>
      <div class="cad-foot"><p class="fine">Hypothèse : expéditions linéaires sur l’année, livraisons réparties à tour de rôle. Site, quantité et rythme se règlent avec notre équipe dédiée, selon vos capacités de stockage et votre saisonnalité.</p><button class="btn ghost sm" id="cad-more" type="button">${ic('sync',14)}<span>Voir comment ça se passe</span></button></div></section>
    
  </div>
  <aside class="sim-out"><div class="res" id="res">
    <div class="res-hero"><span class="k"><i class="ex" id="ex-chip">À compléter</i><span id="hero-k">Seuil de rentabilité</span></span><strong id="r-net">–</strong><span class="sub" id="r-sub"></span>
      <div class="res-co2" id="r-co2b" hidden><span class="rc-i">${ic('leaf',22)}</span><div><b id="r-co2v">–</b><small id="r-co2s">de CO₂ évitées par an</small></div></div>
      <div class="tlc" id="tl" hidden><div class="tl-h"><span id="tl-t">Économies cumulées</span><div class="tl-seg" role="group" aria-label="Horizon"><button type="button" data-h="12">1 an</button><button type="button" data-h="36" class="on">3 ans</button><button type="button" data-h="60">5 ans</button></div></div>
        <svg id="tl-svg" viewBox="0 0 400 100" role="img" aria-label="Économies cumulées, mois après mois"></svg>
        <div class="tl-k"><b id="tl-v">–</b><span id="tl-s"></span></div></div><div class="ly" id="ly" hidden></div>
      <div class="chips"><span><span id="r-mpl">Coût MagicPallet par an</span> <b id="r-mpt">–</b></span><span id="r-co2c" hidden><span id="r-co2l">CO₂ évité</span> <b id="r-co2">–</b></span></div>
      <div class="prec"><div class="prec-t"><span id="prec-l"></span><b id="prec-p"></b></div><div class="prec-b"><i id="prec-i"></i></div><button class="next" id="next-step" type="button"></button></div></div>
    <div class="res-body">
      <div class="acts"><button class="btn primary" id="b-contact">${ic('phone',16)}<span>En discuter ensemble</span></button><p class="fine c">Ou <a id="book-link" href="${CONTACT.book}" target="_blank" rel="noopener noreferrer">réservez directement un créneau</a></p></div>
      <div class="msg" id="r-msg"></div>
      
      <details class="adv slim" id="adv-cost"><summary>${ic('chev',14)}<span>Détail des coûts annuels</span></summary><div class="bars">
        <div><div class="bar-l"><span>Aujourd’hui</span><b id="bt-t"></b></div><div class="bar" id="bar-t"></div></div>
        <div><div class="bar-l"><span>Avec MagicPallet</span><b id="bt-m"></b></div><div class="bar" id="bar-m"></div></div>
        <div class="lg" id="lg"></div></div></details>
      <button class="btn ghost" id="b-export">${ic('download',16)}<span>Enregistrer ma simulation</span></button>
      <p class="fine">Estimation indicative, gains arrondis à la centaine d’euros. Elle ne constitue pas une proposition ferme.</p>
    </div></div></aside></div>`;
  FR.done={};FR.cur=0;if(+S.gestion>0){['volume','gestion','sites','heures'].forEach(k=>FR.done[k]=true);FR.cur=-1}
  initTouched();buildStair();bindSim();frBind();syncInputs();update();setupSteps();bindScBar();
  if(window.IntersectionObserver){if(window._io)window._io.disconnect();window._io=new IntersectionObserver(es=>$('#mbar').classList.toggle('hide',es[0].isIntersecting),{threshold:.12});window._io.observe($('#res'))}
  $('#mb-go').onclick=()=>$('#res').scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'});
}
function buildStair(){
  const G=relocGrid();{const ax=$('.stair-ax span:last-child');if(ax)ax.textContent=nf.format(G[G.length-2][0])+'+'}$('#stair').innerHTML=G.map((t,i)=>{const h=24+(t[1]-1)/0.2*76;return `<i class="st" style="height:${h.toFixed(1)}%" title="${esc(tierLabel(G,i?G[i-1][0]+1:1))} : ${eur2(t[1])}"><b>${eur2(t[1])}</b></i>`}).join('');
}
let lastTracked={},simTimer=null,userTouched=false;
function bindSim(){
  const release=()=>{if(window._noticeOk){window._noticeOk();window._noticeOk=null}};
  $$('#view [data-k]').forEach(el=>{
    const k=el.dataset.k;
    el.addEventListener('input',()=>{
      release();if(k==='stock')S.stockAuto=false;
      S[k]=el.type==='checkbox'?el.checked:(el.value===''?0:parseFloat(el.value));
      markTouched(k);if(k==='volume')syncVolume();userTouched=true;update(k);
    });
    el.addEventListener('change',()=>{
      const to=S[k],from=lastTracked[k];
      if(from!==to){Tr.log('input_change',{k,from,to});lastTracked[k]=to}
    });
  });
  const rg=$('#rg-volume');
  rg.addEventListener('input',()=>{release();const v=1000*Math.pow(1000,rg.value/100);S.volume=v<50000?Math.round(v/500)*500:Math.round(v/5000)*5000;$('#in-volume').value=S.volume;markTouched('volume');userTouched=true;update('volume');updHint()});
  rg.addEventListener('change',()=>{if(lastTracked.volume!==S.volume){Tr.log('input_change',{k:'volume',from:lastTracked.volume,to:S.volume});lastTracked.volume=S.volume}});
  $$('#view [data-step]').forEach(b=>b.addEventListener('click',()=>{
    release();const k=b.dataset.step,inp=$(`[data-k="${k}"]`),n=clamp((+S[k]||0)+(+b.dataset.d),+inp.min,+inp.max);
    S[k]=n;inp.value=n;markTouched(k);userTouched=true;update(k);if(lastTracked[k]!==n){Tr.log('input_change',{k,from:lastTracked[k],to:n});lastTracked[k]=n}}));
  $$('#view [data-preset]').forEach(b=>b.addEventListener('click',()=>{release();const p=PRESETS[b.dataset.preset];Object.assign(S,{volume:p.volume,sites:p.sites,transporteurs:p.transporteurs,entrepots:p.entrepots});Tr.log('input_change',{k:'preset',from:null,to:p.label});syncInputs();userTouched=true;update('volume')}));
  $('#b-est').addEventListener('click',()=>{S.stockAuto=true;touched.add('stock');Tr.log('stock_estimate',{value:estStk(S)});syncInputs();userTouched=true;update('stock')});
  const bg=$('#b-est-g');if(bg)bg.addEventListener('click',()=>{release();S.gestion=CFG.repereLoueur;markTouched('gestion');syncInputs();userTouched=true;update('gestion');Tr.log('input_change',{k:'gestion',from:lastTracked.gestion,to:S.gestion});lastTracked.gestion=S.gestion});
  $('#adv').addEventListener('toggle',()=>{if($('#adv').open)Tr.log('advanced_open')});
  $('#refine').addEventListener('toggle',()=>{if($('#refine').open)Tr.log('advanced_open',{what:'refine'})});
  $('#adv-vol').addEventListener('toggle',()=>{if($('#adv-vol').open)Tr.log('advanced_open',{what:'volume'})});
  $('#adv-incl').addEventListener('toggle',()=>{if($('#adv-incl').open)Tr.log('advanced_open',{what:'incl'})});
  $('#adv-stair').addEventListener('toggle',()=>{if($('#adv-stair').open)Tr.log('advanced_open',{what:'stair'})});
  $('#next-step').addEventListener('click',()=>{const n=$('#next-step')._n;if(!n)return;if(n.cta){openContact('simulation');return}if(n.open&&!$('#refine').open)$('#refine').open=true;const el=$(n.sel);if(el){frReveal(el);setTimeout(()=>{el.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'center'});setTimeout(()=>el.focus({preventScroll:true}),380)},80)}});
  $('#cad-more').addEventListener('click',()=>openTeaser('relocalisation'));
  $('#b-contact').addEventListener('click',()=>openContact('simulation'));
  $('#book-link').addEventListener('click',()=>{Tr.log('contact_open',{ctx:'booking'});Tr.flush()});
  bindGauge();
  $('#b-export').addEventListener('click',exportCsv);
}
function syncInputs(){
  $$('#view [data-k]').forEach(el=>{const k=el.dataset.k;if(k==='stock'&&S.stockAuto)el.value=estStk(S);else if(el.type==='checkbox')el.checked=!!S[k];else el.value=S[k]==null?'':S[k];if(lastTracked[k]===undefined)lastTracked[k]=S[k]});
  const v=$('#rg-volume');if(v)syncVolume();
}
function syncVolume(){$('#rg-volume').value=clamp(100*Math.log10(Math.max(1000,S.volume)/1000)/3,0,100);updHint()}
function updHint(){}
let TLH=36,TLanim=true;
function setCo2Chip(months,label){
  const el=$('#r-co2c');if(!el)return;const c=cadence(S);
  if(!(c.V&&c.D>=1)){el.hidden=true;const b0=$('#r-co2b'),m0=$('#mb-c');if(b0)b0.hidden=true;if(m0)m0.hidden=true;return}
  const t=c.D*CFG.kmEvites*CFG.kgCo2Km/1000*months/12;
  const m2=LOU()?36:12,t2=c.D*CFG.kmEvites*CFG.kgCo2Km/1000*m2/12,b=$('#r-co2b');if(b){b.hidden=false;$('#r-co2v').textContent='≈ '+(t2<10?t2.toFixed(1).replace('.',','):nf.format(Math.round(t2)))+' t';$('#r-co2s').textContent='de CO₂ évitées '+(m2===36?'sur 3 ans':'par an')}const mc=$('#mb-c');if(mc){mc.hidden=false;$('#mb-co2').textContent='≈ '+(t2<10?t2.toFixed(1).replace('.',','):nf.format(Math.round(t2)))+' t'}
  el.hidden=false;$('#r-co2l').textContent='CO₂ évité '+label;$('#r-co2').textContent='≈ '+(t<10?t.toFixed(1).replace('.',','):nf.format(Math.round(t)))+' t';
}
function lyDraw(r){
  const e=$('#ly');if(!e)return;if(!r||!r.hasG||!r.V){e.hidden=true;return}
  e.hidden=false;const y=[r.net1,r.net1+r.net,r.net1+2*r.net],l=['Année 1','2 ans cumulés','3 ans cumulés'];
  const mx=Math.max(1,...y.map(Math.abs));e.innerHTML=y.map((v,i)=>`<div class="ly-c${i==2?' top':''}"><div class="ly-u"><b class="${v<0?'neg':''}">${sgnR(v)}</b><i class="ly-b${v<0?' neg':''}" data-h="${Math.max(10,Math.abs(v)/mx*100).toFixed(0)}"></i></div><small>${l[i]}</small></div>`).join('')+`<p>Année 1 : stock de départ de ${nf.format(r.stock)} palettes inclus (${eur(r.capex)}). Ensuite : abonnement, relocalisation et compensation de la freinte.</p>`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>e.querySelectorAll('.ly-b').forEach(b=>{b.style.height=(+b.dataset.h*0.9)+'px'})));
}
function updTL(r,showEx,exNet){
  const box=$('#tl');if(!box)return;
  if(r.L){box.hidden=true;TLanim=true;lyDraw(r);$('#r-mpl').textContent='Coût MagicPallet par an';$('#r-mpt')._v=null;$('#r-mpt').textContent=eur(r.mp.total);setCo2Chip(12,'par an');return}lyDraw(null);
  const net=r.hasG?r.net:(showEx?exNet:null);
  if(net==null||!r.V){box.hidden=true;TLanim=true;$('#r-mpl').textContent='Coût MagicPallet par an';$('#r-mpt')._v=null;$('#r-mpt').textContent=eur(r.mp.total);setCo2Chip(12,'par an');return}
  box.hidden=false;
  $('#tl-t').textContent=r.hasG?'Économies cumulées':'Exemple · économies cumulées';
  $$('#tl [data-h]').forEach(b=>b.classList.toggle('on',+b.dataset.h===TLH));
  const H=TLH,W=400,HT=100,top=12,bot=22,pad=6,pos=net>=0,span=HT-top-bot,y0=pos?HT-bot:top,per=net/12,maxA=Math.max(Math.abs(per*H),1),bw=(W-2*pad)/H;
  let bars='';
  for(let m=1;m<=H;m++){const h=Math.max(1.5,Math.abs(per*m)/maxA*span),x=pad+(m-1)*bw;
    bars+=`<rect class="tl-bar${TLanim?' anim':''}${pos?'':' neg'}" x="${x.toFixed(2)}" y="${(pos?y0-h:y0).toFixed(2)}" width="${Math.max(1,bw-1.2).toFixed(2)}" height="${h.toFixed(2)}" rx="1.5" style="animation-delay:${Math.min(m*7,420)}ms"/>`}
  let marks='';
  for(let y=1;y<=H/12;y++){const x=pad+y*12*bw-bw/2;marks+=`<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${top}" y2="${HT-bot+4}" stroke="rgba(255,255,255,.18)" stroke-dasharray="2 3"/><text x="${x.toFixed(1)}" y="${HT-6}" text-anchor="middle" font-size="10" fill="#B5BBF2">An ${y}</text>`}
  $('#tl-svg').innerHTML=`<defs><linearGradient id="tlg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1FB99A"/><stop offset="1" stop-color="#3CDAB9"/></linearGradient></defs><line x1="${pad}" x2="${W-pad}" y1="${y0}" y2="${y0}" stroke="rgba(255,255,255,.35)"/>${marks}${bars}`;
  TLanim=false;
  tween($('#tl-v'),per*H,v=>sgnR(v));$('#r-mpl').textContent='Coût MagicPallet sur '+(H/12)+' an'+(H>12?'s':'');tween($('#r-mpt'),r.mp.total/12*H,v=>eur(v));setCo2Chip(H,'sur '+(H/12)+' an'+(H>12?'s':''));$('#tl-v').classList.toggle('neg',net<0);$('#tl-s').textContent=`sur ${H/12} an${H>12?'s':''}`;
}
document.addEventListener('click',e=>{const h=e.target.closest&&e.target.closest('#tl [data-h]');if(h){TLH=+h.dataset.h;TLanim=true;Tr.log('advanced_open',{what:'horizon:'+TLH});update()}});
function whyHtml(k){
  if(k==='stock'&&LOU()){const V=+S.volume||0,st=estStockL(S),N=Math.max(1,Math.round(+S.sites||1)),jr=CFG.delaiOp,T=V?CFG.seuil*365/V:0;
    return `En quittant les palettes locatives, vous devez posséder vos premières palettes EUR. Celles que vous expédiez chez Carrefour vous reviennent par complet de ${CFG.seuil} palettes, livrés sur un site à la fois : chaque site doit donc tenir jusqu’à sa première livraison.<br><br><b>Calcul</b> : un complet est déclenché dès que votre solde atteint ${CFG.seuil} palettes, soit toutes les ${fd(T)} ${T<2?'jour':'jours'} à votre rythme, puis livré sous ${jr} jours. Le 1er site est servi après ${jr} jours, le 2ᵉ ${fd(T)} ${T<2?'jour':'jours'} plus tard, et ainsi de suite jusqu’au ${N}ᵉ. Au total : ${jr} jours d’expéditions (${nf.format(Math.round(jr*V/365))} palettes) + ${CFG.seuil} × (${N} + 1) ÷ 2 (${nf.format(Math.round(CFG.seuil*(N+1)/2))} palettes) ≈ ${nf.format(st)} palettes.<br><br>Ensuite, vos livraisons suivent vos expéditions : chaque site reçoit un complet à peu près quand il en a expédié ${CFG.seuil}. Hypothèses : expéditions régulières et équivalentes entre sites, complets dirigés vers le site qui en a le plus besoin.<br><br>Coût : ${nf.format(st)} × ${eur2(+S.valPal||0)} = ${eur(st*(+S.valPal||0))}, une seule fois, porté par l’année 1. Les années suivantes, vous n’achetez que de quoi compenser la freinte. Estimation prudente : sans valeur de revente ni coût du capital.`}
  if(k==='co2'){const c=cadence(S),t=c.D*CFG.kmEvites*CFG.kgCo2Km/1000,f=CFG.kgCo2Km.toFixed(2).replace('.',',');
    return `Chaque relocalisation supprime en moyenne près de ${CFG.kmEvites} km de transport poids lourd : c’est la moyenne constatée chez nos clients actuels, pour des palettes qui auraient sinon voyagé en camion de bout en bout. Facteur d’émission : 3,10 kg de CO₂e par litre de gazole routier (Base Empreinte ADEME, production du carburant comprise) × 0,342 litre par km pour un ensemble articulé de 40 tonnes (valeur par défaut de l’information GES), soit ${f} kg de CO₂e par km.<br><br>Calcul : ${nf.format(c.D)} relocalisations × ${CFG.kmEvites} km × ${f} kg ≈ ${t<10?t.toFixed(1).replace('.',','):nf.format(Math.round(t))} tonnes de CO₂ évitées par an.<br><br><b>Estimation grossière</b> : elle sera affinée au fil de la collaboration, d’après vos relocalisations réellement effectuées. Les économies de CO₂ constatées sur ces relocalisations sont valables officiellement dans vos rapports publics et autres dispositifs de valorisation officiels.<br><br>Sources : <a href="https://base-empreinte.ademe.fr/" target="_blank" rel="noopener noreferrer">Base Empreinte ADEME</a> ; <a href="https://projetcelsius.com/blog/bilan-carbone-transporteur-routier/" target="_blank" rel="noopener noreferrer">exemple de calcul détaillé</a>.`}
  if(k==='temps')return `Coût = heures par mois × 12 × coût horaire total employeur, frais indirects inclus (${eur(+S.tauxHoraire||0)} par heure).<br><br><b>Pourquoi 37 € par défaut ?</b> C’est une moyenne issue de l’interrogation d’un échantillon d’entreprises concernées : coût total employeur par heure travaillée, frais indirects compris (poste de travail, encadrement, formation). À titre de comparaison, le coût horaire moyen tous métiers confondus est de 44,7 € (Insee, 2025).<br><br>Le coût horaire se modifie dans « Pour affiner », rubrique Hypothèses avancées.<br>Source de la comparaison : <a href="https://www.insee.fr/fr/statistiques/8733109" target="_blank" rel="noopener noreferrer">Insee, coût du travail</a>.`;
  return `Des palettes qui attendent leur retour, c’est un stock en plus, qui coûte chaque année : du capital immobilisé (${S.taux} %) et des frais de stockage (${S.fraisStock} % : personnel, locaux, assurance), soit ${(+S.taux||0)+(+S.fraisStock||0)} % de sa valeur. Exemple : 10 000 € de palettes en attente coûtent ${eur(10000*((+S.taux||0)+(+S.fraisStock||0))/100)} par an.<br><br><b>Pourquoi ${CFG.pallPerPair} palettes ?</b> Pour un transporteur et un entrepôt Carrefour donnés, les palettes dues s’accumulent de 0 à 495, puis l’entrepôt les rend d’un coup et le compteur repart de 0. En moyenne, le compteur est à mi-chemin : environ ${CFG.pallPerPair} palettes en attente. Avec ${S.transporteurs} transporteurs et ${S.entrepots} entrepôts, cela fait ${S.transporteurs*S.entrepots} compteurs, soit ${nf.format(S.transporteurs*S.entrepots*CFG.pallPerPair)} palettes en attente en moyenne.<svg viewBox="0 0 360 78" width="100%" style="max-width:340px;display:block;margin:8px 0 4px" role="img" aria-label="Le compteur de palettes dues monte de 0 à 495 puis retombe à 0 : en moyenne, environ 247"><line x1="8" y1="66" x2="352" y2="66" stroke="currentColor" stroke-opacity=".25"/><polyline fill="none" stroke="var(--mint-deep)" stroke-width="2.5" stroke-linejoin="round" points="10,66 100,14 100,66 190,14 190,66 280,14"/><line x1="8" y1="40" x2="352" y2="40" stroke="currentColor" stroke-opacity=".6" stroke-dasharray="4 4"/><text x="12" y="10" font-size="10" fill="currentColor">495</text><text x="356" y="35" text-anchor="end" font-size="10" fill="currentColor">≈ ${CFG.pallPerPair} en moyenne</text><text x="12" y="77" font-size="10" fill="currentColor">0</text></svg>Calcul : palettes en attente × ${eur(+S.valPal||0)} (palette EUR 2nd choix) × ${(+S.taux||0)+(+S.fraisStock||0)} % par an (15 % de votre volume au maximum).<br><br>Estimation prudente : on ne compte ni l’obsolescence ni les pertes, alors qu’un stock coûte souvent 20 à 30 % de sa valeur par an, tout compris.<br>Sources : <a href="https://www.pennylane.com/fr/fiches-pratiques/comptabilite/cout-de-stockage-ecommerce" target="_blank" rel="noopener noreferrer">Pennylane, coût de stockage</a> ; <a href="https://openclassrooms.com/courses/6059131-pilotez-la-supply-chain-dans-l-industrie-du-futur/6501506-suivez-les-couts-de-votre-supply-chain" target="_blank" rel="noopener noreferrer">OpenClassrooms, coûts de la supply chain</a>.`;
}
document.addEventListener('click',e=>{
  const w=e.target.closest&&e.target.closest('[data-why]');
  if(w){const k=w.dataset.why,p=document.getElementById('why-'+k),open=p.hidden;p.hidden=!open;if(open)p.innerHTML=whyHtml(k);w.setAttribute('aria-expanded',String(open));if(open)Tr.log('advanced_open',{what:'why:'+k});return}
  if(e.target.closest&&e.target.closest('#est-edit')){const d=$('#refine');if(d&&!d.open)d.open=true;const el=$('[data-k="transporteurs"]');if(el){frReveal(el);setTimeout(()=>{el.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'center'});setTimeout(()=>el.focus({preventScroll:true}),350)},80)}}
});
function update(k){
  if(k==='transporteurs'||k==='entrepots'||k==='volume'||k==='sites'){if(S.stockAuto)$('[data-k="stock"]').value=estStk(S)}
  const r=calc(S);saveLocal();updHero(r);updCad();
  {const en=$('#est-note');if(en){en.hidden=!S.stockAuto;if(S.stockAuto)en.innerHTML=r.L?`Estimation pour ${S.sites} site${S.sites>1?'s':''} : ${nf.format(Math.round(CFG.seuil*((+S.sites||1)+1)/2))} palettes pour tenir jusqu’à la première livraison de chaque site, plus ${nf.format(Math.round(CFG.delaiOp*r.V/365))} palettes pour ${CFG.delaiOp} jours d’expéditions. Vous pouvez saisir votre propre chiffre.`:`Estimation : ${S.transporteurs} transporteurs × ${S.entrepots} entrepôts × ${CFG.pallPerPair} palettes en moyenne, dans la limite de 15 % de votre volume. <button type="button" class="lnk" id="est-edit">Modifier</button>`}}
  $('#c-gestion').textContent=r.hasG?`= ${eur(r.it.gestion)} par an`:'À renseigner';
  $('#c-temps').textContent=`= ${eur(r.it.temps)} par an`;
  $('#c-stock').textContent=r.L?`= ${eur(r.capex)} d’achat, en année 1 uniquement`:`= ${eur(r.it.stock)} par an de coût du stock immobilisé`;
  $('#c-urgence').textContent=`= ${eur(r.it.urgence)} par an`;
  $('#c-perdues').textContent=`= ${eur(r.it.perdues)} par an`;
  {const fr=clamp(+S.freinte||0,0,CFG.plafondFreinte),cf=$('#c-freinte');if(cf)cf.textContent=r.L?`= ${eur(r.mp.freinte)} par an à votre charge (${nf.format(Math.round(r.V*fr/100))} palettes)`:'';}
  $('#mp-r-pu').textContent=eur2(r.mp.unit);$('#mp-r-tier').textContent=`Palier ${r.mp.tierLabel}, tarif fixé pour 12 mois.`;$('#mp-r-an').textContent=`${nf.format(r.V)} palettes × ${eur2(r.mp.unit)} = ${eur(r.mp.reloc)} par an`;
  $('#mp-l-m').textContent=eur(r.mp.logM);{const Ru=REST();$('#mp-l-sub').textContent=`Pilotage de tous vos flux, soldes et stocks de supports de manutention, avec tous vos ${Ru?'fournisseurs et ':''}partenaires. Tranche : ${rangeLbl(CFG.logiciel,+S.sites||1,Ru?'site':'site d’expédition',Ru?'sites':'sites d’expédition')}.`}
  $('#mp-c-m').textContent=eur(r.mp.conM);$('#mp-c-sub').textContent=`Nous consolidons vos soldes sur tous les entrepôts Carrefour et vous avançons les palettes : livré dès 495 palettes, sans attendre qu’un entrepôt ou un transporteur ait cumulé son complet.`;
  $('#mp-s-m').textContent=eur(r.mp.logM+r.mp.conM);$('#mp-s-an').textContent=`${eur(r.mp.logM+r.mp.conM)} × 12 = ${eur(r.mp.logiciel+r.mp.conso)} par an`;
  tween($('#mp-t'),r.mp.total,v=>eur(v)+' par an');$('#mp-t-sub').textContent=r.V?`soit ${eur2(r.mp.total/r.V)} par palette.`:'';
  
  $$('#stair .st').forEach((el,k)=>{el.classList.toggle('lo',k<r.mp.ti);el.classList.toggle('cur',k===r.mp.ti);el.classList.toggle('nx',k===r.mp.ti+1)});
  $('#stair-c').textContent=`${eur2(r.mp.unit)} par palette`;
  const nx=r.mp.next;$('#nudge').innerHTML=ic('arrow',14)+'<span>'+(!nx?`Vous êtes au meilleur tarif : ${eur2(r.mp.unit)} par palette.`:nx.reloc<r.mp.reloc?`À <b>${nf.format(nx.vol)} palettes</b> (+${nf.format(nx.dv)}), le tarif passe à ${eur2(nx.price)} : votre relocalisation coûterait <b>${eur(r.mp.reloc-nx.reloc)} de moins</b>.`:`À partir de <b>${nf.format(nx.vol)} palettes</b>, le tarif passe à ${eur2(nx.price)} par palette.`)+'</span>';
  const net=$('#r-net'),msg=$('#r-msg'),exg=LOU()?0:CFG.exempleGestion,exNet=(!r.hasG&&exg&&r.V)?r.netAt(exg):null,showEx=exNet!=null&&exNet>0;
  if(r.hasG){
    const hl=r.L?'Gain net estimé sur 3 ans':'Gain net estimé par an',hn=r.L?r.net1+2*r.net:r.net;$('#hero-k').textContent=hl;$('#mb-l').textContent=hl;
    tween(net,hn,v=>sgnR(v));net.classList.toggle('neg',hn<0);tween($('#mb-net'),hn,v=>sgnR(v));
    $('#r-sub').textContent=r.L?(r.V?`dont ${sgnR(r.net1)} en année 1 (stock de départ acheté), puis ${sgnR(r.net)} par an.`:''):r.V?`soit ${sgnR(r.net/12)} par mois · ${r.perPal>=0?'+':'−'}${eur2(Math.abs(r.perPal))} par palette`:'';
    msg.classList.toggle('neg',r.net<=0);
    const RR=REST();
    if(r.net>0)msg.innerHTML=r.seuil<=0.5?(RR?`Sur ces hypothèses, vous restez gagnant quel que soit le coût de vos retours.`:`Sur ces hypothèses, vous restez gagnant quel que soit le montant facturé par vos transporteurs.`):(RR?`Vous restez gagnant tant que vos retours vous coûtent plus de <b>${eur2(r.seuil)}</b> par palette.`:`Vous restez gagnant tant que vos transporteurs vous facturent plus de <b>${eur2(r.seuil)}</b> par palette.`);
    else msg.innerHTML=RR?`Sur ces hypothèses, pas de gain. Il faudrait que vos retours vous coûtent plus de <b>${eur2(r.seuil)}</b> par palette, ou que le temps de suivi pèse davantage (voir « Pour affiner »).`:`Sur ces hypothèses, pas de gain. Il faudrait que vos transporteurs vous facturent plus de <b>${eur2(r.seuil)}</b> par palette, ou que vos autres postes pèsent davantage (voir « Pour affiner »).`;
  }else if(showEx){
    $('#hero-k').textContent='Gain annuel, à titre d’exemple';$('#mb-l').textContent='Exemple à '+eur2(exg)+' / palette';
    cancelAnimationFrame(net._r);net._v=null;net.textContent=sgnR(exNet);net.classList.remove('neg');
    cancelAnimationFrame($('#mb-net')._r);$('#mb-net')._v=null;$('#mb-net').textContent=sgnR(exNet);
    $('#r-sub').textContent=REST()?`Si vos retours vous coûtent ${eur2(exg)} par palette. Rentable dès ${eur2(r.seuil)} par palette.`:`Si vos transporteurs vous facturent ${eur2(exg)} par palette, milieu de la fourchette habituelle (1,10 € à 2,20 €). Rentable dès ${eur2(r.seuil)} par palette.`;
    msg.classList.remove('neg');msg.innerHTML=REST()?'Ceci est un exemple, pas votre résultat. Le seul chiffre qui manque est le vôtre : <b>le coût de vos retours de palettes chez vos fournisseurs, ramené à la palette</b> (coût total annuel de transport ÷ palettes livrées chez vos fournisseurs dans l’année).':'Ceci est un exemple, pas votre résultat. Le seul chiffre qui manque est le vôtre : <b>ce que vos transporteurs vous facturent aujourd’hui par palette</b> pour la gestion et le retour des palettes EUR. Il figure sur vos factures de transport.';
  }else{
    $('#hero-k').textContent='Seuil de rentabilité';$('#mb-l').textContent='Seuil de rentabilité';
    cancelAnimationFrame(net._r);net._v=null;net.textContent=r.V?eur2(r.seuil)+' / palette':'–';net.classList.remove('neg');
    cancelAnimationFrame($('#mb-net')._r);$('#mb-net')._v=null;$('#mb-net').textContent=r.V?eur2(r.seuil)+' / palette':'–';
    $('#r-sub').textContent=REST()?'Vous gagnez dès que vos retours vous coûtent plus que cela, avant même le temps de suivi.':'Vous gagnez dès que vos transporteurs vous facturent plus que cela, avant même vos autres postes.';
    msg.classList.remove('neg');msg.innerHTML=REST()?'Le seul chiffre qui manque est le vôtre : <b>le coût de vos retours de palettes chez vos fournisseurs, ramené à la palette</b> (coût total annuel de transport ÷ palettes livrées chez vos fournisseurs dans l’année).':'Le seul chiffre qui manque est le vôtre : <b>ce que vos transporteurs vous facturent aujourd’hui par palette</b> pour la gestion et le retour des palettes EUR. Il figure sur vos factures de transport.';
  }
  if(r.L){const m=$('#r-msg');
    if(r.hasG){m.classList.toggle('neg',r.net<=0);m.innerHTML=r.net<=0?`Sur ces hypothèses, pas de gain : il faudrait que votre loueur vous facture plus de <b>${eur2(r.seuil)}</b> par palette, ou que le temps de suivi pèse davantage.`:`Vous restez gagnant tant que votre loueur vous facture plus de <b>${eur2(r.seuil)}</b> par palette (hors stock de départ).`+(r.net1<0?` Le stock de départ est amorti en <b>${Math.ceil(r.capex/(r.net/12))} mois</b>.`:'')}
    else{$('#r-sub').textContent=showEx?`Si votre loueur vous facture ${eur2(exg)} par palette (repère de marché). Rentable dès ${eur2(r.seuil)} par palette.`:'Vous gagnez dès que votre loueur vous facture plus que cela, avant même le temps de suivi.';m.classList.remove('neg');m.innerHTML='Le seul chiffre qui manque est le vôtre : <b>ce que votre loueur vous facture par palette</b> (location, transport, manutention). Il figure sur vos factures.'}}
  updTL(r,showEx,exNet);
  const [lo,hi]=gRange(),pc=x=>clamp((x-lo)/(hi-lo),0,1)*100;
  $('#gauge').style.setProperty('--sp',pc(r.seuil)+'%');$('#mk-thr').style.left=pc(r.seuil)+'%';const you=$('#mk-you');you.style.display=r.hasG?'':'none';if(r.hasG)you.style.left=pc(r.g)+'%';
  $('#t-thr').textContent=r.seuil<=lo?`Seuil < ${eur2(lo)}`:r.seuil>=hi?`Seuil > ${eur2(hi)}`:`Seuil ${eur2(r.seuil)}`;$('#t-you').textContent=`Vous : ${eur2(r.g)}`;
  {const gz=$('#gauge');gz.setAttribute('aria-valuenow',String(r.hasG?clamp(r.g,lo,hi):lo));gz.setAttribute('aria-valuetext',r.hasG?`${eur2(r.g)} par palette`:'Pas encore renseigné');
   const kv=$('#gz-kv'),sg=r.hasG?(r.net>0?1:-1):0;
   if(r.hasG){tween(kv,r.net,v=>sgnR(v))}else{cancelAnimationFrame(kv._r);kv._v=null;kv.textContent='+ ••• €'}
   if(kv._s&&sg&&kv._s!==sg){kv.classList.remove('pop');void kv.offsetWidth;kv.classList.add('pop')}kv._s=sg;
   kv.classList.toggle('neg',r.hasG&&r.net<0);kv.classList.toggle('blank',!r.hasG);$('#key-card').classList.toggle('kc-empty',!r.hasG);
   $('#g-msg').textContent=r.hasG?(r.net>0?`d’économies par an à ${eur2(r.g)}`:`par an : aucune économie à ${eur2(r.g)}`):'Votre gain apparaît ici';
   gz.classList.toggle('idle',!r.hasG);
   const fl=$('#g-fill');if(r.hasG){const a0=pc(r.seuil),b0=pc(r.g);fl.style.left=Math.min(a0,b0)+'%';fl.style.width=Math.abs(b0-a0)+'%';fl.classList.toggle('neg',r.g<r.seuil);fl.style.display=''}else fl.style.display='none'}
  const mx=Math.max(r.total,r.mp.total,1),seg=(vals,cls)=>vals.map((v,i)=>`<i style="width:${v/mx*100}%;background:var(${cls[i]})"></i>`).join('');
  $('#bar-t').innerHTML=(REST()||r.L)?seg([r.it.gestion,r.it.temps],['--s1','--s2']):seg([r.it.gestion,r.it.temps,r.it.stock,r.it.urgence,r.it.perdues],['--s1','--s2','--s3','--s4','--s5']);
  $('#bar-m').innerHTML=REST()?seg([r.mp.reloc,r.mp.logiciel],['--mint','--mint']):r.L?seg([r.mp.reloc,r.mp.logiciel,r.mp.conso],['--mint','--mint','--mint']):seg([r.mp.reloc,r.mp.logiciel,r.mp.conso],['--mint','--mint','--mint']);
  const bm=$('#bar-m').children;if(bm[1])bm[1].style.opacity='.7';if(bm[2])bm[2].style.opacity='.45';
  $('#bt-t').textContent=r.hasG?eur(r.total):'à compléter';$('#bt-m').textContent=eur(r.mp.total);
  const row=(c,n,v)=>`<span class="n" style="--c:${c}">${n}</span><span class="v">${typeof v==='string'?v:eur(v)}</span>`;
  if(r.L)$('#lg').innerHTML=[row('var(--s1)','Prix facturé par le loueur',r.hasG?r.it.gestion:'à renseigner'),row('var(--s2)','Temps de suivi',r.it.temps),row('var(--mint)',`Relocalisation (${eur2(r.mp.unit)} / palette)`,r.mp.reloc),row('var(--mint)','Abonnement : usage de la plateforme',r.mp.logiciel),row('var(--mint)','Abonnement : consolidation et avance',r.mp.conso),row('var(--mint)','Stock de départ (année 1 seulement)',r.capex)].join('');
  else if(REST())$('#lg').innerHTML=[row('var(--s1)','Coût de transport des retours',r.hasG?r.it.gestion:'à renseigner'),row('var(--s2)','Temps de suivi',r.it.temps),row('var(--mint)',`Relocalisation (${eur2(r.mp.unit)} / palette)`,r.mp.reloc),row('var(--mint)','Abonnement : usage de la plateforme',r.mp.logiciel)].join('');
  else $('#lg').innerHTML=[row('var(--s1)','Gestion palettes',r.hasG?r.it.gestion:'à renseigner'),row('var(--s2)','Temps de suivi',r.it.temps),row('var(--s3)','Stock immobilisé',r.it.stock),row('var(--s4)','Achats d’urgence',r.it.urgence),row('var(--s5)','Palettes non récupérées',r.it.perdues),
    row('var(--mint)',`Relocalisation (${eur2(r.mp.unit)} / palette)`,r.mp.reloc),row('var(--mint)','Abonnement : usage de la plateforme',r.mp.logiciel),row('var(--mint)','Abonnement : consolidation et avance',r.mp.conso)].join('');
  
  if(userTouched&&r.hasG){clearTimeout(simTimer);simTimer=setTimeout(()=>{const c=calc(S);
    Tr.log('simulation',{inputs:Object.assign({},S,{stock:c.stock}),net:Math.round(c.net),total:Math.round(c.total),mpTotal:Math.round(c.mp.total),seuil:+c.seuil.toFixed(2)});userTouched=false},1800)}
}
function csvEsc(v){v=String(v);return /[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
async function exportCsv(){
  if(!(PROFILE&&PROFILE.first)){openWelcome(()=>exportCsv(),'export');return}
  const r=calc(S),rows=[['Simulation',scName()||'Simulation'],[],['Paramètre','Valeur']];
  if(REST()){
    rows.push(['Palettes restituées aux fournisseurs / an',S.volume],['Sites',S.sites],['Coût de transport par palette restituée (€ HT)',r.hasG?r.g:'non renseigné'],['Heures de suivi / mois',S.heures],['Coût horaire total employeur (€)',S.tauxHoraire],
     [],['Résultat','Montant annuel (€)'],['Coût de transport des retours',Math.round(r.it.gestion)],['Temps de suivi',Math.round(r.it.temps)],['Total coûts actuels',Math.round(r.total)],['Relocalisation MagicPallet',Math.round(r.mp.reloc)],['Abonnement – usage de la plateforme',Math.round(r.mp.logiciel)],['Total MagicPallet',Math.round(r.mp.total)],
     ['Tarif de relocalisation (€ HT / palette)',r.mp.unit.toFixed(2)],['Abonnement – usage de la plateforme (€ HT / mois)',r.mp.logM],['Gain net estimé',r.hasG?Math.round(r.net):'à calculer'],['Seuil de rentabilité (€ / palette)',r.seuil.toFixed(2)]);
  }else if(r.L){
  rows.push(['Palettes livrées chez Carrefour / an',S.volume],['Sites d’expédition',S.sites],['Prix facturé par le loueur (€ HT / palette)',r.hasG?r.g:'non renseigné'],['Heures de suivi / mois',S.heures],['Stock de départ (palettes)',r.stock],['Freinte constatée (%)',S.freinte],['Valeur d’une palette EUR (€)',S.valPal],['Coût horaire total employeur (€)',S.tauxHoraire],[],['Résultat','Montant (€)'],['Prix loueur, par an',Math.round(r.it.gestion)],['Temps de suivi, par an',Math.round(r.it.temps)],['Total coûts actuels, par an',Math.round(r.total)],['Relocalisation MagicPallet, par an',Math.round(r.mp.reloc)],['Abonnement, par an',Math.round(r.mp.logiciel+r.mp.conso)],['Freinte à charge, par an',Math.round(r.mp.freinte)],['Total MagicPallet, par an',Math.round(r.mp.total)],['Stock de départ (année 1)',Math.round(r.capex)],['Gain net, année 1',r.hasG?Math.round(r.net1):'à calculer'],['Gain net, par an ensuite',r.hasG?Math.round(r.net):'à calculer']);
  }else{
  for(const k of ['volume','sites','transporteurs','entrepots','gestion','heures','stock','urgence','perdues','valPal','tauxHoraire','taux']){const v=k==='stock'?r.stock:k==='gestion'?(r.hasG?r.g:'non renseigné'):S[k];rows.push([FIELDS[k][0],v])}
  rows.push([],['Résultat','Montant annuel (€)'],['Gestion palettes facturée',Math.round(r.it.gestion)],['Temps de suivi',Math.round(r.it.temps)],['Stock immobilisé',Math.round(r.it.stock)],['Achats d’urgence',Math.round(r.it.urgence)],['Palettes non récupérées',Math.round(r.it.perdues)],['Total coûts actuels',Math.round(r.total)],
   ['Relocalisation MagicPallet',Math.round(r.mp.reloc)],['Abonnement – usage de la plateforme',Math.round(r.mp.logiciel)],['Abonnement – consolidation et avance',Math.round(r.mp.conso)],['Total MagicPallet',Math.round(r.mp.total)],['Tarif de relocalisation (€ HT / palette)',r.mp.unit.toFixed(2)],['Abonnement – usage de la plateforme (€ HT / mois)',r.mp.logM],['Abonnement – consolidation et avance (€ HT / mois)',r.mp.conM],['Livraisons pleines de '+CFG.seuil+' palettes par an',cadence(S).D],['Intervalle moyen entre deux livraisons (jours)',isFinite(cadence(S).interval)?cadence(S).interval.toFixed(1):''],['Gain net estimé',r.hasG?Math.round(r.net):'à calculer'],['Seuil de rentabilité (€ / palette)',r.seuil.toFixed(2)]);
  }
  Tr.log('export');
  try{const blob=new Blob(['\ufeff'+rows.map(x=>x.map(csvEsc).join(';')).join('\n')],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='simulation-'+scSlug()+'.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast('Simulation enregistrée')}catch(e){toast('Enregistrement indisponible')}
}

/* ---------- tiroir, modales ---------- */
function mock(kind){
  if(kind==='dash')return `<div class="in"><div class="k3"><div></div><div></div><div></div></div><div class="ln"><svg viewBox="0 0 300 84" preserveAspectRatio="none"><polyline fill="none" stroke="#3CDAB9" stroke-width="3" points="0,70 40,60 80,64 120,40 160,46 200,26 240,30 300,8"/><polyline fill="none" stroke="#3B49C9" stroke-width="3" points="0,76 50,70 100,72 150,58 200,60 250,48 300,40"/></svg></div><div class="rw"></div><div class="rw" style="width:70%"></div></div>`;
  if(kind==='bars')return `<div class="in"><div class="k3"><div></div><div></div><div></div></div><div class="ln bars-m">${[40,62,48,78,56,90,70].map(h=>`<i style="height:${h}%"></i>`).join('')}</div></div>`;
  if(kind==='map')return `<div class="in"><div class="ln map-m">${[[18,30],[34,62],[47,38,1],[58,70],[70,28],[82,56,1],[26,78]].map(p=>`<i class="${p[2]?'al':''}" style="left:${p[0]}%;top:${p[1]}%"></i>`).join('')}</div><div class="rw"></div><div class="rw" style="width:72%"></div></div>`;
  if(kind==='tree')return `<div class="in">${[0,18,36,36,18,36].map(m=>`<div class="rw" style="margin-left:${m}px;height:28px"></div>`).join('')}</div>`;
  return `<div class="in"><div class="rw"></div><div class="rw"></div><div class="rw"></div><div class="rw"></div></div>`;
}
function openDrawer(html){$('#drawer').innerHTML=`<button class="x" id="dx" aria-label="Fermer">${ic('x',18)}</button>${html}`;$('#drawer').classList.add('on');$('#scrim').classList.add('on');$('#dx').addEventListener('click',closeDrawer);$('#dx').focus()}
function closeDrawer(){$('#drawer').classList.remove('on');if(!$('#modal').classList.contains('on'))$('#scrim').classList.remove('on')}
function openTeaser(k){
  const m=MODS[k];Tr.log('locked_click',{module:k});
  openDrawer(`<span class="tag">${ic('lock',12)}Réservé aux clients</span><h2>${esc(m.n)}</h2><p style="margin:0;font-size:17px;color:var(--muted)">${esc(m.p)}</p>
   <ul>${m.pts.map(p=>`<li>${ic('check',14)}<span>${esc(p)}</span></li>`).join('')}</ul>
   ${(Array.isArray(m.hl)?m.hl:m.hl?[m.hl]:[]).map(h=>`<div class="hl">${ic(h.i||'truck',20)}<div><b>${esc(h.t)}</b><span>${esc(h.p)}</span></div></div>`).join('')}
   <div class="mock">${mock(m.m)}<div class="lock"><span>${ic('lock',14)}Activé avec votre compte client</span></div></div>
   <div style="display:flex;flex-direction:column;gap:10px;margin-top:auto"><p class="fine c" style="margin:0">Une démonstration de l’ensemble de notre plateforme, pas seulement de ce module.</p><button class="btn primary" id="td-demo">${ic('eye',16)}<span>Demander une démo de la plateforme</span></button><button class="btn ghost" id="td-back">Retour au simulateur</button></div>`);
  $('#td-demo').addEventListener('click',()=>{Tr.log('teaser_cta',{module:k});closeDrawer();openContact('demo',k)});
  $('#td-back').addEventListener('click',()=>{closeDrawer();go('simuler')});
}
function openModal(html,locked){const own=locked||html.includes('id="mx"');$('#modal').innerHTML=`<div class="mbox">${own?'':`<button class="x" type="button" id="mx" aria-label="Fermer" style="all:unset;cursor:pointer;position:absolute;top:16px;right:16px;padding:8px;color:var(--muted)">${ic('x',18)}</button>`}${html}</div>`;if(!own)$('#mx').addEventListener('click',closeModal);$('#modal').classList.add('on');$('#scrim').classList.add('on');const f=$('#modal input,#modal textarea');if(f)f.focus()}
function closeModal(){$('#modal').classList.remove('on');if(!$('#drawer').classList.contains('on'))$('#scrim').classList.remove('on')}
async function saveProfile(body){const r=await fetch('/api/profile',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),credentials:'same-origin'});if(!r.ok)throw 0;PROFILE=(await r.json()).profile;WELCOME_PENDING=false;Tr.hold=false;await scInit();scRefresh();Tr.log('profile_set');Tr.flush()}
let GATED=false;
function gate(){GATED=true;document.body.classList.add('gated');['.main','#side'].forEach(s=>{const e=document.querySelector(s);if(e)e.inert=true});openWelcome(null,'gate')}
function ungate(){GATED=false;document.body.classList.remove('gated');['.main','#side'].forEach(s=>{const e=document.querySelector(s);if(e)e.inert=false})}
function openWelcome(after,ctx){
  const p=PROFILE||{};
  const T={gate:['Avant de commencer','Dites-nous qui vous êtes pour accéder au simulateur. Nous gardons votre simulation et préparons un échange sur vos propres chiffres.'],export:['Où enregistrer votre simulation ?','Dites-nous qui vous êtes : nous gardons votre simulation et préparons votre étude chiffrée.'],contact:['Où vous recontacter ?','Dites-nous qui vous êtes : un expert MagicPallet revient vers vous avec une étude sur vos propres chiffres.']}[ctx]||['Bienvenue dans votre espace découverte','Dites-nous qui vous êtes pour enregistrer votre simulation.'];
  const kd0=p.kind||(()=>{try{return new URLSearchParams(location.search).get('mode')==='restitution'?'distributeur':''}catch(e){return ''}})();
  const kindHtml=(ctx==='gate'||!p.kind)?`<fieldset class="kind"><legend>Vous êtes…</legend><div class="kind-g"><label class="kd"><input type="radio" name="kind" value="industriel" required${kd0==='industriel'?' checked':''}><span class="kd-b"><b>Industriel ou producteur</b><small>Je livre la distribution et je récupère mes palettes</small></span></label><label class="kd"><input type="radio" name="kind" value="distributeur"${kd0==='distributeur'?' checked':''}><span class="kd-b"><b>Distributeur</b><small>Je restitue des palettes à mes fournisseurs</small></span></label></div></fieldset><fieldset class="kind supp" id="fs-supp"${kd0==='industriel'?'':' hidden'}><legend>Vos expéditions</legend><div class="kind-g"><label class="kd"><input type="radio" name="supports" value="eur" checked><span class="kd-b"><b>J’expédie sur palettes EUR</b></span></label><label class="kd"><input type="radio" name="supports" value="loue"><span class="kd-b"><b>J’expédie sur palettes locatives (CHEP, LPR…)</b></span></label></div></fieldset>`:'';
  openModal(`<h2>${esc(T[0])}</h2><p>${esc(T[1])}</p>
  <form id="f-w" style="display:flex;flex-direction:column;gap:12px">${kindHtml}<div class="g2"><label>Prénom<div class="inp"><input name="first" required minlength="2" autocomplete="given-name" value="${esc(p.first||'')}"></div></label><label>Nom<div class="inp"><input name="last" required minlength="2" autocomplete="family-name" value="${esc(p.last||'')}"></div></label></div>
  <label>Société<div class="inp"><input name="company" required minlength="2" autocomplete="organization" value="${esc(p.company||'')}"></div></label><label>E-mail professionnel<div class="inp"><input name="email" type="email" required autocomplete="email" value="${esc(p.email||'')}"></div></label>
  <button class="btn primary" type="submit">${ctx==='gate'?'Accéder au simulateur':'Continuer'}</button><p class="legal">MagicPallet conserve votre identité, vos saisies et les pages consultées dans cet espace afin de préparer votre étude chiffrée. Vous pouvez demander leur suppression à ${CONTACT.mail}.</p></form>`,ctx==='gate');
  const fsS=$('#fs-supp');if(fsS)$$('#f-w input[name=kind]').forEach(r=>r.addEventListener('change',()=>{const c=$('#f-w input[name=kind]:checked');fsS.hidden=!c||c.value!=='industriel'}));
  $('#f-w').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.target);
    const body={first:(f.get('first')||'').trim(),last:(f.get('last')||'').trim(),company:(f.get('company')||'').trim(),email:(f.get('email')||'').trim(),kind:f.get('kind')||''};
    if(!body.kind&&$('#f-w input[name=kind]')){toast('Indiquez si vous êtes industriel ou distributeur');return}
    try{if(body.kind==='industriel'&&f.get('supports')==='loue')localStorage.setItem('mp-supports-hint','loue');else localStorage.removeItem('mp-supports-hint')}catch(e){}
    try{await saveProfile(body);ungate();closeModal();renderNav();if(after)after()}catch(err){toast('Enregistrement impossible, réessayez')}});
}
function openContact(ctx,from){
  if(!(PROFILE&&PROFILE.first)){openWelcome(()=>openContact(ctx,from),'contact');return}
  const demo=ctx==='demo',sim=ctx==='simulation';
  const lbl=demo?'Démonstration de la plateforme MagicPallet':sim?'En discuter ensemble':'Parler à un expert';
  const sub=demo?'Un expert MagicPallet vous présente notre plateforme de gestion des supports de manutention, sur vos propres cas d’usage, sans engagement.':sim?'Un expert MagicPallet passe vos chiffres en revue avec vous, sans engagement.':'Un expert MagicPallet répond à vos questions sur le process Carrefour et sur la plateforme, sans engagement.';
  Tr.log('contact_open',{ctx,from});
  let mode='call';
  openModal(`<button class="x" style="all:unset;cursor:pointer;position:absolute;top:16px;right:16px;padding:8px;color:var(--muted)" id="mx" aria-label="Fermer">${ic('x',18)}</button><h2>${esc(lbl)}</h2><p>${esc(sub)}</p>
  <form id="f-c" style="display:flex;flex-direction:column;gap:14px">
    <div class="seg full" id="c-mode" role="group" aria-label="Votre demande"><button type="button" data-mode="call" class="on">${ic('phone',14)}<span>Être rappelé(e)</span></button><button type="button" data-mode="rdv">${ic('clock',14)}<span>Prendre rendez-vous</span></button></div>
    <div id="call-f" style="display:flex;flex-direction:column;gap:14px">
      <div class="g2"><label>Téléphone<div class="inp"><input name="tel" type="tel" autocomplete="tel"></div></label><label>E-mail<div class="inp"><input name="email" type="email" value="${esc(PROFILE&&PROFILE.email||'')}" autocomplete="email"></div></label></div>
      <label>Un point à préparer ? (facultatif)<textarea name="msg"></textarea></label>
      <button class="btn primary" type="submit" id="c-go">${ic('phone',16)}<span>Être rappelé(e)</span></button>
    </div>
    <div id="rdv-b" style="display:none;flex-direction:column;gap:14px">
      <p class="hint" style="margin:0">Choisissez le créneau qui vous convient directement dans l’agenda : la réservation est immédiate, sans échange supplémentaire.</p>
      <a class="btn primary" id="rdv-go" href="${CONTACT.book}" target="_blank" rel="noopener noreferrer">${ic('clock',16)}<span>Choisir un créneau</span></a>
    </div>
    <p class="legal">Vous préférez écrire ? ${CONTACT.mail} · ${CONTACT.tel}</p></form>`);
  $('#mx').addEventListener('click',closeModal);
  const upd=()=>{$$('#c-mode [data-mode]').forEach(b=>b.classList.toggle('on',b.dataset.mode===mode));$('#call-f').style.display=mode==='call'?'flex':'none';$('#rdv-b').style.display=mode==='rdv'?'flex':'none'};
  $$('#c-mode [data-mode]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;upd()}));
  $('#rdv-go').addEventListener('click',()=>{Tr.log('contact_open',{ctx:'booking',from:ctx});Tr.flush();setTimeout(closeModal,150)});
  upd();
  $('#f-c').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),tel=(f.get('tel')||'').trim(),email=(f.get('email')||'').trim();
    if(!tel&&!email){toast('Indiquez un téléphone ou un e-mail');return}
    Tr.log('contact_request',{ctx,from,mode:'call',tel,email,msg:(f.get('msg')||'').trim().slice(0,400)});Tr.flush();closeModal();
    toast('Demande envoyée, nous revenons vers vous')});
}

let tt=null;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3200)}
$('#scrim').addEventListener('click',()=>{if(WELCOME_PENDING||GATED)return;closeDrawer();closeModal()});
$('#modal').addEventListener('click',e=>{if(GATED)return;if(e.target.id==='modal')closeModal()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!WELCOME_PENDING&&!GATED){closeDrawer();closeModal()}});
$('#nav').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.go)go(b.dataset.go);else if(b.dataset.act==='newsim'){closeSide();scNewDialog()}else if(b.dataset.lock){closeSide();openTeaser(b.dataset.lock)}});
$('#nav').addEventListener('scroll',function(){if(this.scrollLeft)this.scrollLeft=0});   // le menu étroit ne doit jamais défiler sur le côté (les icônes disparaîtraient)
$('#b-side-contact').addEventListener('click',()=>{closeSide();openContact('general')});
$('#tb-talk').addEventListener('click',()=>openContact('general'));
function openSide(){$('#side').classList.add('on');$('#side-scrim').classList.add('on')}
function closeSide(){$('#side').classList.remove('on');$('#side-scrim').classList.remove('on')}
$('#hb').addEventListener('click',()=>$('#side').classList.contains('on')?closeSide():openSide());
$('#side-x').addEventListener('click',closeSide);$('#side-scrim').addEventListener('click',closeSide);
addEventListener('keydown',e=>{if(e.key==='Escape')closeSide()});

/* ---------- back office ---------- */
const BO={rows:[],reqs:[],tab:'prospects',rf:'todo',filter:'all',poll:null,loaded:false,err:false};
const EVT=e=>{const FF=e.mode==='restitution'?Object.assign({},FIELDS,FIELDS_R):FIELDS,f=k=>FF[k]?FF[k][0]:k,fv=(k,v)=>FF[k]?FF[k][1](v):v;
 switch(e.type){
  case'profile_set':return'Renseigne son profil';
  case'page_view':return`Consulte « ${esc(PAGES[e.page]||e.page)} »`;
  case'input_change':return`Modifie « ${esc(f(e.k))} » : ${e.from==null?'–':esc(fv(e.k,e.from))} → <b>${esc(fv(e.k,e.to))}</b>`;
  case'scenario_new':return`Crée la simulation « ${esc(e.scn)} »${e.copy?' (copie de la simulation en cours)':''}`;
  case'scenario_rename':return`Renomme une simulation : « ${esc(e.from)} » → « ${esc(e.scn)} »`;
  case'scenario_delete':return`Supprime la simulation « ${esc(e.scn)} »`;
  case'scenario_switch':return`Ouvre la simulation « ${esc(e.scn)} »`;
  case'simulation':return`Simulation${e.scn?' « '+esc(e.scn)+' »':''} : gain net <b>${sgn(e.net)}</b> par an, seuil ${eur2(e.seuil)}${e.inputs?` · ${nf.format(+e.inputs.volume||0)} palettes, ${+e.inputs.sites||0} sites, ${+e.inputs.gestion>0?eur2(+e.inputs.gestion)+' / palette':'coût non saisi'}`:''}`;
  case'stock_estimate':return'Utilise l’estimation du stock immobilisé';
  case'advanced_open':return e.what==='volume'?'Ouvre « Et si mon volume varie ? »':e.what==='incl'?'Consulte « Ce que comprend votre abonnement »':e.what==='stair'?'Consulte « Paliers de tarif »':(e.what||'').startsWith('horizon')?'Choisit l’horizon des économies ('+esc(e.what.slice(8))+' mois)':(e.what||'').startsWith('why')?'Consulte « Comment on estime ? » ('+esc(e.what.slice(4))+')':'Ouvre les hypothèses avancées';
  case'locked_click':return`Clique sur le menu verrouillé « ${esc(MODS[e.module]?MODS[e.module].n:e.module)} »`;
  case'teaser_cta':return`Demande une démo de la plateforme, depuis « ${esc(MODS[e.module]?MODS[e.module].n:e.module)} »`;
  case'export':return'Enregistre sa simulation (CSV)';
  case'contact_open':return e.ctx==='booking'?'Clique sur « Réserver un créneau »':'Ouvre le formulaire de contact';
  case'contact_request':return`<b>${e.mode==='rdv'?'Demande un rendez-vous':'Demande à être contacté(e)'}</b>${e.mode==='rdv'&&(e.date||e.slot)?' · '+esc([e.date,e.slot].filter(Boolean).join(', ')):''}${e.tel?' · '+esc(e.tel):''}${e.msg?' · « '+esc(e.msg)+' »':''}`;
  default:return esc(e.type)}};
const dt=t=>new Date(t).toLocaleString('fr-FR',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
const dur=s=>s<60?s+' s':Math.round(s/60)+' min';
const nm=r=>[r.first_name,r.last_name].filter(Boolean).join(' ')||'Visiteur anonyme';
const api=async(url,opts)=>{const r=await fetch(url,Object.assign({credentials:'same-origin'},opts));if(!r.ok)throw new Error(r.status);return r};
async function loadBO(){try{const [a,b]=await Promise.all([api('/api/admin/prospects'),api('/api/admin/requests')]);BO.rows=(await a.json()).rows;BO.reqs=(await b.json()).rows;BO.loaded=true;BO.err=false}catch(e){BO.err=true}drawBO()}
function viewAdmin(){
  $('#view').innerHTML=`<div class="hero-t"><h1>Suivi des prospects</h1><p class="lead">Ce que chaque prospect a fait dans l’espace découverte, et combien de fois.</p></div><div id="bo"></div>`;
  if(location.hash==='#demandes')BO.tab='demandes';else if(location.hash==='#suivi')BO.tab='prospects';
  clearInterval(BO.poll);loadBO();BO.poll=setInterval(()=>{if(route()==='suivi'&&!document.hidden&&!(document.activeElement&&document.activeElement.classList.contains('rq-note')))loadBO()},20000);
}
const KIND={rappel:'Demande à être rappelé(e)',demo:'Démonstration de la plateforme',rdv:'Demande de rendez-vous'},RST={new:'À traiter',progress:'En cours',done:'Traitée'};
const ago=t=>{const m=Math.round((Date.now()-Date.parse(t))/60000);if(m<1)return'à l’instant';if(m<60)return`il y a ${m} min`;const h=Math.round(m/60);return h<48?`il y a ${h} h`:`il y a ${Math.round(h/24)} j`};
function setNavBadge(n){const b=document.querySelector('#nav [data-go="suivi"]');if(!b)return;let i=b.querySelector('.nb');if(!n){if(i)i.remove();return}if(!i){i=document.createElement('i');i.className='nb new';b.appendChild(i)}i.textContent=n}
async function patchReq(id,patch,reload){
  try{const r=await api('/api/admin/requests/'+id,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(patch)});const j=await r.json();
    const k=BO.reqs.findIndex(x=>String(x.id)===String(id));if(k>=0)BO.reqs[k]=Object.assign({},BO.reqs[k],j.request);
    if(reload)await loadBO();else toast('Note enregistrée')}catch(e){toast('Enregistrement impossible')}
}
function drawBO(){
  if(route()!=='suivi'||!$('#bo'))return;
  if(BO.err&&!BO.loaded){$('#bo').innerHTML=`<div class="empty">Impossible de charger les données.</div>`;return}
  const nNew=BO.reqs.filter(r=>r.status==='new').length,nOpen=BO.reqs.filter(r=>r.status!=='done').length;
  document.title=(nNew?`(${nNew}) `:'')+'Suivi des prospects · MagicPallet';setNavBadge(nNew);
  $('#bo').innerHTML=`<div class="bo-tabs" role="tablist">${[['prospects','Prospects',0],['demandes','Demandes de recontact',nOpen]].map(([k,l,n])=>`<button role="tab" aria-selected="${BO.tab===k}" data-t="${k}" class="${BO.tab===k?'on':''}">${l}${n?`<i class="nb${nNew&&k==='demandes'?' new':''}">${n}</i>`:''}</button>`).join('')}</div><div id="bo-b"></div>`;
  $$('#bo [data-t]').forEach(b=>b.addEventListener('click',()=>{BO.tab=b.dataset.t;history.replaceState(null,'',BO.tab==='demandes'?'#demandes':'#suivi');drawBO()}));
  if(BO.tab==='demandes')drawReqs();else drawProspects();
}
function drawReqs(){
  const all=BO.reqs,c={todo:0,progress:0,done:0},rank={new:0,progress:1,done:2},t=x=>Date.parse(x);
  all.forEach(r=>{c[r.status==='new'?'todo':r.status]++});
  const srt=(a,b)=>rank[a.status]-rank[b.status]||(a.status==='done'?t(b.handled_at||b.created_at)-t(a.handled_at||a.created_at):t(a.created_at)-t(b.created_at));
  const vis=all.filter(r=>BO.rf==='all'||(BO.rf==='todo'?r.status==='new':r.status===BO.rf)).sort(srt);
  const card=r=>{const p=r.prospect||{},name=[p.first_name,p.last_name].filter(Boolean).join(' ')||'Visiteur',em=r.email||p.email,tel=r.tel;
    const late=r.status==='new'&&(Date.now()-t(r.created_at))>24*36e5,origin=r.origin&&MODS[r.origin]?` · depuis « ${esc(MODS[r.origin].n)} »`:'';
    const l=p.last_sim,sn=l?`Dernière simulation : ${nf.format((l.inputs&&l.inputs.volume)||0)} palettes · gain net <b class="${l.net>=0?'pos':'neg'}">${sgn(l.net)}</b> par an`:'Pas encore de simulation',sc=p.score?` · intérêt ${p.score.total} (${{hot:'chaud',warm:'tiède',cold:'froid'}[p.score.label]})`:'',nv=p.visits||0;
    return `<article class="rq-c st-${r.status}"><div class="rq-h"><span class="rq-s">${RST[r.status]}</span><span class="rq-k">${KIND[r.kind]||'Demande de contact'}${origin}</span><span class="rq-w${late?' late':''}" title="${esc(dt(r.created_at))}">reçue ${ago(r.created_at)}${r.status==='done'&&r.handled_at?` · traitée ${ago(r.handled_at)}`:''}</span></div>
     <div class="rq-who"><b>${esc(name)}</b><span>${esc(p.company||'')}</span></div>
     <div class="rq-ct">${tel?`<a class="btn primary sm" href="tel:${esc(tel.replace(/[^\d+]/g,''))}">${ic('phone',14)}<span>Appeler ${esc(tel)}</span></a>`:''}${em?`<a class="btn ${tel?'ghost ':'primary '}sm" href="mailto:${esc(em)}?subject=${encodeURIComponent('Votre simulation MagicPallet')}">${ic('mail',14)}<span>${esc(em)}</span></a>`:''}${!tel&&!em?'<span class="neg">Aucune coordonnée : voir sa fiche.</span>':''}</div>
     ${r.msg?`<blockquote>« ${esc(r.msg)} »</blockquote>`:''}
     <div class="rq-sn">${sn}${sc} · ${nv} visite${nv>1?'s':''} · <button data-open="${esc(p.id||'')}">Voir la fiche</button></div>
     <textarea class="rq-note" data-note="${r.id}" aria-label="Note interne" placeholder="Note interne, enregistrée automatiquement">${esc(r.note||'')}</textarea>
     <div class="rq-f">${r.status==='new'?`<button class="btn ghost sm" data-act="progress" data-id="${r.id}">Prendre en charge</button>`:''}${r.status!=='done'?`<button class="btn primary sm" data-act="done" data-id="${r.id}">${ic('check',14)}<span>Marquer traitée</span></button>`:`<button class="btn ghost sm" data-act="new" data-id="${r.id}">Rouvrir</button>`}</div></article>`};
  const empty={todo:'Aucune demande à traiter. Quand un visiteur demande à être rappelé, elle apparaît ici et vous êtes notifié(e).',progress:'Aucune demande en cours.',done:'Aucune demande traitée pour le moment.',all:'Aucune demande de recontact pour le moment.'}[BO.rf];
  $('#bo-b').innerHTML=`<div class="bar-t"><div class="seg" role="group" aria-label="Filtrer les demandes">${[['todo','À traiter',c.todo],['progress','En cours',c.progress],['done','Traitées',c.done],['all','Toutes',all.length]].map(([k,l,n])=>`<button data-rf="${k}" class="${BO.rf===k?'on':''}">${l} (${n})</button>`).join('')}</div><span style="flex:1"></span><a class="btn ghost sm" href="/api/admin/requests.csv" download>${ic('download',14)}<span>Exporter</span></a></div>
   ${vis.length?`<div class="rq-list">${vis.map(card).join('')}</div>`:`<div class="empty">${empty}</div>`}`;
  $$('#bo-b [data-rf]').forEach(b=>b.addEventListener('click',()=>{BO.rf=b.dataset.rf;drawBO()}));
  $$('#bo-b [data-act]').forEach(b=>b.addEventListener('click',()=>patchReq(b.dataset.id,{status:b.dataset.act},true)));
  $$('#bo-b [data-note]').forEach(a=>a.addEventListener('change',()=>patchReq(a.dataset.note,{note:a.value},false)));
  $$('#bo-b [data-open]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.open)openProspect(b.dataset.open)}));
}
function drawProspects(){
  const rows=BO.rows,vis=rows.filter(r=>BO.filter==='all'||r.score.label===BO.filter);
  const sims=rows.reduce((a,b)=>a+b.sims,0),visits=rows.reduce((a,b)=>a+b.visits,0),contacts=BO.reqs.filter(r=>r.status!=='done').length;
  $('#bo-b').innerHTML=`<div class="kpis"><div class="kpi"><b>${rows.length}</b><span>Prospects</span></div><div class="kpi"><b>${visits}</b><span>Visites</span></div><div class="kpi"><b>${sims}</b><span>Simulations</span></div><div class="kpi link" id="kpi-req" tabindex="0" role="button"><b>${contacts}</b><span>Demandes à traiter</span></div></div>
  <div class="bar-t"><div class="seg" role="group" aria-label="Filtrer">${[['all','Tous'],['hot','Chauds'],['warm','Tièdes'],['cold','Froids']].map(([k,l])=>`<button data-f="${k}" class="${BO.filter===k?'on':''}">${l}</button>`).join('')}</div>
   <span style="flex:1"></span><button class="btn primary sm" id="bo-inv">${ic('userplus',14)}<span>Nouvelle invitation</span></button><a class="btn ghost sm" href="/api/admin/export.csv" download>${ic('download',14)}<span>Exporter</span></a></div>
  ${vis.length?`<div class="tbl-w"><table class="tbl"><thead><tr><th>Prospect</th><th>Intérêt</th><th>Dernière activité</th><th>Visites</th><th>Temps actif</th><th>Simulations</th><th>Menus verrouillés</th><th>Dernier gain simulé</th></tr></thead><tbody>
  ${vis.map(r=>{const lk=Object.entries(r.locked_by||{}).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`${esc(MODS[k]?MODS[k].n:k)} ×${n}`).join(', ')||'–';
   return `<tr class="r" tabindex="0" data-id="${esc(r.id)}"><td class="who"><b>${esc(nm(r))}</b><small>${esc(r.company||'–')}</small>${r.kind?`<small class="kd-t">${r.kind==='distributeur'?'Distributeur':'Industriel / producteur'}</small>`:''}${r.scn_count>1?`<small class="scn-n">${r.scn_count} simulations nommées</small>`:''}${r.open_req?`<span class="rq${r.new_req?' new':''}">${ic('phone',11)}${r.new_req?'Rappel à faire':'Demande en cours'}</span>`:''}</td><td><span class="sc ${r.score.label}">${ic('fire',12)}${r.score.total} · ${{hot:'Chaud',warm:'Tiède',cold:'Froid'}[r.score.label]}</span></td><td>${dt(r.last_seen)}</td><td>${r.visits}</td><td>${dur(r.active_seconds)}</td><td>${r.sims}</td><td>${lk}</td><td>${r.last_sim?`<b class="${r.last_sim.net>=0?'pos':'neg'}">${sgn(r.last_sim.net)}</b>`:'–'}</td></tr>`}).join('')}</tbody></table></div>`
  :`<div class="empty">${rows.length?'Aucun prospect dans ce filtre.':'Aucune activité pour le moment. Créez une invitation pour envoyer un lien personnel à un prospect.'}</div>`}`;
  $$('#bo [data-f]').forEach(b=>b.addEventListener('click',()=>{BO.filter=b.dataset.f;drawBO()}));
  $$('#bo tr.r').forEach(tr=>{const o=()=>openProspect(tr.dataset.id);tr.addEventListener('click',o);tr.addEventListener('keydown',e=>{if(e.key==='Enter')o()})});
  $('#bo-inv').addEventListener('click',openInvite);
  const kr=$('#kpi-req'),go=()=>{BO.tab='demandes';history.replaceState(null,'','#demandes');drawBO()};kr.addEventListener('click',go);kr.addEventListener('keydown',e=>{if(e.key==='Enter')go()});
}
function openInvite(){
  openModal(`<button class="x" style="all:unset;cursor:pointer;position:absolute;top:16px;right:16px;padding:8px;color:var(--muted)" id="mx" aria-label="Fermer">${ic('x',18)}</button><h2>Nouvelle invitation</h2><p>Un lien personnel : chaque visite de ce prospect lui sera attribuée, sans qu’il ait à se présenter.</p>
  <form id="f-i" style="display:flex;flex-direction:column;gap:12px"><div class="g2"><label>Prénom<div class="inp"><input name="first" required></div></label><label>Nom<div class="inp"><input name="last"></div></label></div>
  <label>Société<div class="inp"><input name="company" required></div></label><label>E-mail (facultatif)<div class="inp"><input name="email" type="email"></div></label><label>Type d’entreprise<div class="inp"><select name="mode" style="all:unset;flex:1;width:100%;font:500 16px inherit"><option value="livraison">Industriel ou producteur</option><option value="restitution">Distributeur</option></select></div></label><button class="btn primary" type="submit">${ic('link',16)}<span>Créer le lien</span></button></form>`);
  $('#mx').addEventListener('click',closeModal);
  $('#f-i').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.target);
    try{const r=await api('/api/admin/invitations',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({first:f.get('first'),last:f.get('last'),company:f.get('company'),email:f.get('email'),kind:f.get('mode')==='restitution'?'distributeur':'industriel'})});const j=await r.json();if(f.get('mode')==='restitution')j.url+=(j.url.includes('?')?'&':'?')+'mode=restitution';
      $('#modal .mbox').innerHTML=`<h2>Lien prêt</h2><p>Envoyez-le tel quel à ${esc(f.get('first'))}. Il ouvre directement le simulateur à son nom.</p><div class="inp"><input readonly value="${esc(j.url)}" id="inv-url" aria-label="Lien personnel"></div><button class="btn primary" id="inv-copy">${ic('copy',16)}<span>Copier le lien</span></button><button class="btn ghost" id="inv-ok">Fermer</button>`;
      $('#inv-copy').addEventListener('click',()=>copyText(j.url));$('#inv-ok').addEventListener('click',closeModal);loadBO()}catch(err){toast('Création impossible')}});
}
async function copyText(t){try{await navigator.clipboard.writeText(t);toast('Lien copié')}catch(e){const i=$('#inv-url');if(i){i.select();toast('Sélectionné : copiez avec Ctrl+C')}}}
function simBlockR(l,title,i,c){
  const D=(a,b)=>`<span>${a}</span><span>${b}</span>`,N=x=>nf.format(Math.round(+x||0));
  const g=+i.gestion>0?`${eur2(+i.gestion)} / palette`:'non renseigné';
  return `<div><h4 style="margin:0 0 8px">${title?esc(title)+' : ce qu’il a saisi':'Dernière simulation : ce qu’il a saisi'} · restitution aux fournisseurs</h4><div class="bk">${[
    D('Palettes restituées aux fournisseurs',N(i.volume)+' / an'),D('Sites',N(i.sites)),D('Coût de transport par palette',g),D('Temps de suivi',(+i.heures||0)+' h / mois'),D('Coût horaire',eur2(+i.tauxHoraire||0))].join('')}</div></div>
   <div><h4 style="margin:0 0 8px">Comment on arrive à ${sgn(l.net)}</h4><div class="bk">${[
    D('Coût de transport des retours',eur(c.it.gestion)),D('Temps de suivi',eur(c.it.temps)),D('<b>Coûts actuels</b>',`<b>${eur(c.total)}</b>`),
    D('Relocalisation',`${N(i.volume)} × ${eur2(c.mp.unit)} = ${eur(c.mp.reloc)}`),D('Abonnement logiciel',`${N(c.mp.logM)} × 12 = ${eur(c.mp.logiciel)}`),
    D('<b>Coût MagicPallet</b>',`<b>${eur(c.mp.total)}</b>`),`<span><b>Gain net</b></span><span class="${l.net>=0?'pos':'neg'}"><b>${sgn(l.net)}</b></span>`].join('')}</div></div>`;
}
function simBlockL(l,title,i,c){
  const D=(a,b)=>`<span>${a}</span><span>${b}</span>`,N=x=>nf.format(Math.round(+x||0));
  const g=+i.gestion>0?`${eur2(+i.gestion)} / palette`:'non renseigné';
  return `<div><h4 style="margin:0 0 8px">${title?esc(title)+' : ce qu’il a saisi':'Dernière simulation : ce qu’il a saisi'} · palettes locatives</h4><div class="bk">${[
    D('Palettes livrées chez Carrefour',N(i.volume)+' / an'),D('Sites d’expédition',N(i.sites)),D('Prix facturé par le loueur',g),D('Temps de suivi',(+i.heures||0)+' h / mois'),
    D('Stock de départ',`${N(c.stock)} palettes${i.stockAuto?' (estimation)':' (saisi)'}`),D('Freinte',String(+i.freinte||0).replace('.',',')+' %'),D('Hypothèses',`palette ${eur2(+i.valPal||0)} · ${eur2(+i.tauxHoraire||0)} / h`)].join('')}</div></div>
   <div><h4 style="margin:0 0 8px">Comment on arrive à ${sgn(c.net)} par an (régime courant)</h4><div class="bk">${[
    D('Prix facturé par le loueur',eur(c.it.gestion)),D('Temps de suivi',eur(c.it.temps)),D('<b>Coûts actuels</b>',`<b>${eur(c.total)}</b>`),
    D('Relocalisation',`${N(i.volume)} × ${eur2(c.mp.unit)} = ${eur(c.mp.reloc)}`),D('Abonnement',`(${N(c.mp.logM)} + ${N(c.mp.conM)}) × 12 = ${eur(c.mp.logiciel+c.mp.conso)}`),D('Freinte à sa charge',eur(c.mp.freinte)),
    D('<b>Coût MagicPallet</b>',`<b>${eur(c.mp.total)}</b>`),`<span><b>Gain net par an</b></span><span class="${c.net>=0?'pos':'neg'}"><b>${sgn(c.net)}</b></span>`,
    D('Stock de départ (année 1)',eur(c.capex)),`<span><b>Gain net, année 1</b></span><span class="${c.net1>=0?'pos':'neg'}"><b>${sgn(c.net1)}</b></span>`].join('')}</div></div>`;
}
function simBlock(l,title){
  const i=l.inputs||{},c=calc(i),D=(a,b)=>`<span>${a}</span><span>${b}</span>`,N=x=>nf.format(Math.round(+x||0));
  if(i.mode==='restitution')return simBlockR(l,title,i,c);
  if(c.L)return simBlockL(l,title,i,c);
  const g=+i.gestion>0?`${eur2(+i.gestion)} / palette`:'non renseigné';
  const stock=i.stockAuto?`${N(c.stock)} palettes (estimation : ${i.transporteurs||'?'} transporteurs × ${i.entrepots||'?'} entrepôts)`:`${N(c.stock)} palettes (saisi)`;
  const diff=Math.abs(c.total-l.total)>1||Math.abs(c.mp.total-l.mpTotal)>1;
  return `<div><h4 style="margin:0 0 8px">${title?esc(title)+' : ce qu’il a saisi':'Dernière simulation : ce qu’il a saisi'}</h4><div class="bk">${[
    D('Palettes livrées chez Carrefour',N(i.volume)+' / an'),D('Sites d’expédition',N(i.sites)),D('Facturé par ses transporteurs',g),
    D('Temps de suivi',(+i.heures||0)+' h / mois'),D('Stock immobilisé',stock),D('Achats d’urgence',N(i.urgence)+' palettes / an'),D('Palettes jamais récupérées',String(+i.perdues||0).replace('.',',')+' %'),
    D('Hypothèses',`palette ${eur2(+i.valPal||0)} · ${eur2(+i.tauxHoraire||0)} / h · capital ${+i.taux||0} % · stockage ${+i.fraisStock||0} %`)].join('')}</div></div>
   <div><h4 style="margin:0 0 8px">Comment on arrive à ${sgn(l.net)}</h4><div class="bk">${[
    D('Gestion palettes facturée',eur(c.it.gestion)),D('Temps de suivi',eur(c.it.temps)),D('Stock immobilisé',eur(c.it.stock)),D('Achats d’urgence',eur(c.it.urgence)),D('Palettes perdues',eur(c.it.perdues)),
    D('<b>Coûts actuels</b>',`<b>${eur(c.total)}</b>`),
    D('Relocalisation',`${N(i.volume)} × ${eur2(c.mp.unit)} = ${eur(c.mp.reloc)}`),D('Abonnement',`(${N(c.mp.logM)} + ${N(c.mp.conM)}) × 12 = ${eur(c.mp.logiciel+c.mp.conso)}`),
    D('<b>Coût MagicPallet</b>',`<b>${eur(c.mp.total)}</b>`),
    `<span><b>Gain net</b></span><span class="${l.net>=0?'pos':'neg'}"><b>${sgn(l.net)}</b></span>`].join('')}</div>
   ${diff?'<p class="hint" style="margin:6px 0 0">Les tarifs ont changé depuis cette simulation : le détail est recalculé avec la grille actuelle.</p>':''}</div>`;
}
function scDrawer(list){
  return `<div><h4 style="margin:0 0 8px">Simulations nommées (${list.length})</h4>${list.map((x,i)=>{
    const inp=Object.assign({},DEF,x.inputs),c=calc(inp),l={inputs:inp,net:Math.round(c.net),total:Math.round(c.total),mpTotal:Math.round(c.mp.total)};
    return `<details class="scn-d"${i===0?' open':''}><summary><b>${esc(x.name)}</b><span>${inp.mode==='restitution'?'Restitution · ':LOU(inp)?'Palettes locatives · ':''}${nf.format(Math.round(+inp.volume||0))} palettes · ${nf.format(+inp.sites||0)} sites · ${c.hasG?`<b class="${c.net>=0?'pos':'neg'}">${sgn(c.net)}</b>`:'à compléter'}</span><small>modifiée ${ago(x.updated_at)}</small></summary>${simBlock(l,x.name)}</details>`}).join('')}</div>`;
}
async function openProspect(id){
  const s=BO.rows.find(r=>r.id===id);if(!s)return;const sc=s.score,l=s.last_sim;
  openDrawer(`<span class="tag">${ic('fire',12)}Intérêt ${sc.total} / 100</span><h2>${esc(nm(s))}</h2><p style="margin:-6px 0 0;color:var(--muted)">${esc(s.company||'')}${s.kind?' · '+(s.kind==='distributeur'?'Distributeur':'Industriel / producteur'):''}${s.email?' · '+esc(s.email):''}</p>
   <div><h4 style="margin:0 0 8px">Pourquoi ce score</h4><div class="bk">${sc.parts.map(p=>`<span>${esc(p[0])}</span><span>+${p[1]}</span>`).join('')}</div></div>
   <div id="scn-d">${l?simBlock(l):''}</div>
   <div id="tl"><h4 style="margin:0 0 4px">Chronologie</h4><p class="hint">Chargement…</p></div><div id="acts" style="display:flex;flex-direction:column;gap:10px"></div>`);
  try{
   const d=await(await api('/api/admin/prospects/'+id)).json();
   if(d.scenarios&&d.scenarios.length)$('#scn-d').innerHTML=scDrawer(d.scenarios);
   const evs=d.events.map(e=>Object.assign({},e.data,{type:e.type,t:Date.parse(e.at),sid:e.visit_id||'none'}));
   const by={};evs.forEach(e=>(by[e.sid]=by[e.sid]||[]).push(e));
   const html=Object.values(by).sort((a,b)=>a[0].t-b[0].t).map((g,i)=>`<div class="vis">Visite ${i+1} · ${dt(g[0].t)}</div><ul class="tl">${g.map(e=>`<li><time>${new Date(e.t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}</time><span>${EVT(e)}</span></li>`).join('')}</ul>`).join('');
   $('#tl').innerHTML=`<h4 style="margin:0 0 4px">Chronologie · ${evs.length} actions</h4>${html||'<p class="hint">Aucun détail enregistré.</p>'}`;
   $('#acts').innerHTML=`<button class="btn ghost" id="a-link">${ic('copy',16)}<span>Copier son lien personnel</span></button><button class="btn ghost" id="a-del">${ic('trash',16)}<span>Supprimer ce prospect et ses données</span></button>`;
   $('#a-link').addEventListener('click',()=>copyText(d.link));
   $('#a-del').addEventListener('click',async()=>{if(!confirm('Supprimer définitivement ce prospect et tout son historique ?'))return;try{await api('/api/admin/prospects/'+id,{method:'DELETE'});closeDrawer();toast('Prospect supprimé');loadBO()}catch(e){toast('Suppression impossible')}});
  }catch(e){const t=$('#tl');if(t)t.innerHTML='<h4>Chronologie</h4><p class="hint">Lecture impossible.</p>'}
}

/* ---------- démarrage ---------- */
function showNotice(){Tr.hold=true;const n=document.createElement('div');n.className='notice';n.innerHTML=`<div><b>Bonjour ${esc(PROFILE.first)}, bienvenue.</b><span>MagicPallet conserve vos saisies et les pages consultées afin de préparer votre étude chiffrée. Suppression sur demande : ${CONTACT.mail}.</span></div><button class="btn primary sm" type="button">Compris</button>`;document.body.appendChild(n);const ok=()=>{n.remove();Tr.hold=false;Tr.flush()};n.querySelector('button').onclick=ok;window._noticeOk=ok}
async function boot(){
  if(ADMIN){window.ACCT_WAIT=false;await scInit();renderNav();return}
  let first=false;
  try{const j=await(await fetch('/api/me',{credentials:'same-origin'})).json();PROFILE=j.profile||null;first=!!j.firstVisit}catch(e){}
  window.ACCT_WAIT=false;
  if(PROFILE&&PROFILE.first&&PROFILE.company){await scInit();scRefresh()}
  renderNav();
  if(PROFILE&&PROFILE.first&&PROFILE.company){if(first)showNotice();else Tr.flush()}else gate();
}
render();
boot();
})();