/**
 * The Living Rose - Botanical Growth & Living Bloom Animation Engine (Side Profile View)
 * 
 * Features:
 * 1. Paced Botanical Lifecycle:
 *    - Seed Falling & Impact (0s - 2.0s): Golden seed drops with gravity, dust poof & underground embedment.
 *    - Germination (2.0s - 4.5s): Seed buried; roots branch and spread downward into subterranean soil. Surface quiet.
 *    - Sprout Emergence (4.5s - 7.0s): Tiny green sprout breaks through soil; cotyledons unfold.
 *    - Compact Stem & Foliage Growth (7.0s - 11.5s): Gracefully curved stem ascends, thorns emerge, serrated foliage unfurls. (No flower yet!)
 *    - Bud Formation & Swelling (11.5s - 14.5s): Calyx forms at stem apex, slowly swelling with crimson tip.
 *    - Serious & Seamless Side-Profile Bloom (14.5s - 20.5s): Continuous smoothstep petal unfurling with zero pop-in.
 *    - Living Rose Idle State (> 20.5s): Gentle breeze sway, organic breathing, ambient fireflies, interactive wind.
 * 2. Large, Majestic Rose Head: Substantially enlarged flower blossom in classic chalice side silhouette.
 * 3. Compact & Delicate Stem: Scaled down proportionally for balanced golden-ratio composition.
 * 4. Status Pill Removed: Clean, cinematic, uncluttered view.
 */

// Iconic Botanical Rose Vector Geometry (Exact match to reference illustration)
const ROSE_VECTOR_PATH = "M164.5 103 L173.5 103 L169 103.5 L157 108.5 L146 116.5 L128 133.5 L124 136.5 L119 138.5 L116.5 141 L117.5 156 L118.5 157 L118.5 161 L119.5 162 L119.5 166 L122.5 174 L122.5 177 L132.5 197 L146 211.5 L160 220.5 L173.5 225 L174.5 231 L176.5 234 L177.5 239 L186.5 255 L203 270.5 L209 274.5 L223 281.5 L225 281.5 L228.5 284 L225 285.5 L203 285.5 L202 284.5 L196 284.5 L195 283.5 L191 283.5 L182 280.5 L174 276.5 L169 272.5 L161.5 263 L156.5 253 L152.5 241 L151.5 234 L150.5 233 L149.5 218 L144 213.5 L141 212.5 L140.5 232 L141.5 233 L142.5 243 L146.5 255 L151.5 264 L151.5 266 L161.5 282 L165 285.5 L169 285.5 L173 287.5 L186 289.5 L187 290.5 L204 291.5 L205 292.5 L220 290.5 L233 285.5 L237 286.5 L239.5 288 L224 293.5 L214 294.5 L213 295.5 L203 295.5 L202 296.5 L200 295.5 L198 296.5 L197 295.5 L190.5 296 L196 296.5 L216 311.5 L223 315.5 L225 315.5 L234 319.5 L245 320.5 L246 321.5 L258 321.5 L259 320.5 L265 320.5 L266 319.5 L273 318.5 L279 316.5 L284 313.5 L286 313.5 L294 309.5 L310 297.5 L323.5 284 L330.5 275 L334.5 268 L334 267.5 L325 276.5 L314 285.5 L294 299.5 L282 305.5 L267 310.5 L255 311.5 L254 312.5 L237 311.5 L236 310.5 L233 310.5 L227 308.5 L219 304.5 L214 300.5 L211 299.5 L210.5 298 L231 296.5 L243 292.5 L246 290.5 L258 291.5 L259 292.5 L277 292.5 L278 291.5 L288 289.5 L298 284.5 L308.5 275 L314.5 265 L314.5 259 L313 256.5 L310.5 256 L318 251.5 L332.5 238 L343.5 222 L345.5 216 L349.5 209 L349.5 207 L350.5 205 L351.5 205 L351.5 211 L352.5 212 L352.5 231 L351.5 232 L350.5 241 L348.5 247 L345.5 252 L345.5 254 L343.5 256 L336.5 270 L326.5 286 L322.5 291 L309 304.5 L308 304.5 L307 306.5 L305.5 307 L305.5 309 L310.5 318 L317.5 327 L326.5 336 L325 336.5 L316 333.5 L306 328.5 L300 324.5 L295 319.5 L293 318.5 L291.5 319 L290.5 329 L288.5 335 L288.5 340 L287.5 341 L287.5 345 L286.5 346 L286.5 350 L284.5 356 L284.5 361 L282.5 366 L281.5 377 L279.5 383 L279.5 388 L278.5 389 L278.5 394 L277.5 395 L277.5 402 L276.5 403 L277 404.5 L311 376.5 L339.5 358 L346.5 336 L354.5 320 L357.5 317 L362.5 309 L368 303.5 L368.5 305 L370 305.5 L384 293.5 L385 296.5 L401 286.5 L402.5 287 L401.5 288 L402 289.5 L419 281.5 L419 284.5 L423 284.5 L424 283.5 L427 283.5 L432 281.5 L437 281.5 L438 280.5 L439.5 281 L439 283.5 L446 283.5 L447 282.5 L460 283.5 L460.5 284 L458 285.5 L458 286.5 L477 289.5 L477.5 291 L474.5 292 L476 293.5 L489 297.5 L490.5 299 L488 299.5 L488 301.5 L490 301.5 L509.5 310 L506 310.5 L503 312.5 L501 312.5 L496 315.5 L492 316.5 L489.5 319 L492 319.5 L493.5 321 L486 324.5 L477.5 331 L485.5 333 L481 334.5 L470.5 342 L472 343.5 L475 343.5 L475.5 345 L460.5 353 L461 354.5 L465.5 356 L460 357.5 L448 363.5 L448 364.5 L452.5 366 L450 367.5 L438 371.5 L434 371.5 L433.5 372 L436 373.5 L436 374.5 L433 375.5 L422 375.5 L418.5 377 L420.5 379 L420 379.5 L403 377.5 L402.5 378 L407.5 382 L404 382.5 L403 381.5 L393 380.5 L387 377.5 L384.5 378 L387 379.5 L387 380.5 L383 380.5 L382 379.5 L376 378.5 L365 373.5 L364.5 374 L368.5 377 L367 377.5 L361 375.5 L356 372.5 L354 372.5 L340 365.5 L308.5 388 L310 388.5 L314 386.5 L325 385.5 L326 384.5 L337 384.5 L338 385.5 L341 385.5 L341 386.5 L338.5 387 L341 388.5 L348 389.5 L357 393.5 L358.5 395 L356 395.5 L356 396.5 L366 401.5 L374.5 408 L371.5 409 L378 414.5 L385.5 423 L381.5 423 L385.5 427 L390.5 435 L390 435.5 L387 432.5 L386.5 433 L390.5 439 L393.5 446 L393 447.5 L391 445.5 L390.5 446 L393.5 454 L393.5 458 L394.5 459 L394 460.5 L392.5 460 L393 474.5 L389 471.5 L387 472.5 L385 471.5 L378 466.5 L376.5 467 L377.5 469 L377 470.5 L369 466.5 L367 464.5 L365.5 465 L368.5 469 L368 469.5 L358 465.5 L356.5 466 L357.5 467 L357 468.5 L354 468.5 L348 464.5 L348 468.5 L338 461.5 L337 464.5 L334 462.5 L330 457.5 L329 457.5 L328 459.5 L324.5 456 L320 448.5 L319 451.5 L315.5 448 L308.5 434 L308 433.5 L307.5 435 L306.5 435 L302.5 425 L302.5 421 L301.5 419 L299.5 418 L297.5 413 L297.5 409 L296.5 408 L295.5 401 L294 400.5 L292 401.5 L274.5 420 L274.5 423 L273.5 424 L273.5 436 L272.5 437 L272.5 470 L273.5 471 L273.5 480 L274.5 481 L275.5 492 L264.5 504 L256 517.5 L254.5 514 L253.5 500 L252.5 499 L252.5 491 L251.5 490 L251.5 447 L252.5 446 L252.5 436 L253.5 434 L246.5 424 L236 412.5 L235.5 415 L237.5 419 L237.5 423 L239.5 428 L239.5 430 L237.5 431 L238.5 439 L235.5 439 L236.5 441 L235.5 442 L235.5 446 L234 445.5 L232.5 448 L232.5 453 L231 454.5 L230.5 453 L229.5 453 L226 461.5 L225.5 459 L223.5 459 L222.5 463 L219 467.5 L218 464.5 L210 473.5 L209 470.5 L206 473.5 L199 477.5 L197.5 477 L198 474.5 L191 478.5 L189 478.5 L188.5 477 L189.5 476 L188 475.5 L181 479.5 L179.5 479 L180 475.5 L178 475.5 L171 479.5 L169.5 479 L170.5 477 L169 476.5 L161 481.5 L159.5 481 L160.5 479 L159 478.5 L150 484.5 L150.5 477 L151.5 476 L152.5 470 L150 470.5 L149.5 468 L153.5 457 L150.5 458 L153.5 452 L159.5 444 L158 443.5 L156 444.5 L155.5 443 L163.5 433 L161.5 432 L172.5 422 L170.5 421 L174 417.5 L184 412.5 L184.5 412 L182.5 411 L187 407.5 L194 405.5 L193.5 404 L195 402.5 L202 401.5 L203 400.5 L209 400.5 L212 398.5 L219.5 398 L204 386.5 L187 394.5 L166 401.5 L164 400.5 L158 400.5 L157 401.5 L148 402.5 L143 404.5 L142.5 404 L145.5 401 L145 400.5 L138 400.5 L137 401.5 L128 401.5 L125 402.5 L125 401.5 L128.5 400 L128 398.5 L109 397.5 L109 396.5 L111 396.5 L112.5 395 L98 390.5 L96.5 389 L99 388.5 L100.5 387 L100 386.5 L89 380.5 L83.5 379 L86 377.5 L89 377.5 L89.5 376 L83 371.5 L75.5 368 L80.5 366 L72 359.5 L66.5 357 L71.5 355 L67 350.5 L56.5 345 L59 344.5 L60.5 343 L60 342.5 L43.5 334 L51 331.5 L54 329.5 L62 327.5 L63.5 326 L61 325.5 L61 323.5 L67 321.5 L70 321.5 L71 320.5 L74 320.5 L75.5 319 L72.5 317 L75 315.5 L91 313.5 L91.5 312 L88.5 311 L91 309.5 L105 309.5 L106 310.5 L111 310.5 L111.5 310 L107.5 307 L114 306.5 L115 307.5 L124 308.5 L130 311.5 L130.5 310 L128.5 308 L129 307.5 L141 311.5 L146 314.5 L147.5 314 L144.5 312 L147 311.5 L155 315.5 L165 322.5 L165.5 321 L164.5 320 L167 320.5 L183 337.5 L183 333.5 L187.5 338 L193.5 347 L201.5 365 L205.5 378 L236 401.5 L249 414.5 L250 414.5 L254 419.5 L254.5 419 L255.5 416 L255.5 408 L256.5 407 L256.5 402 L257.5 401 L257.5 396 L258.5 395 L258.5 390 L259.5 389 L260.5 380 L261.5 379 L262.5 371 L265.5 362 L265.5 358 L266.5 357 L266.5 354 L269.5 345 L269.5 341 L270.5 340 L270.5 337 L271.5 336 L271.5 333 L274.5 324 L270 323.5 L269 324.5 L253 325.5 L251 326.5 L244.5 337 L234 345.5 L235.5 341 L235.5 337 L236.5 336 L237.5 326 L236 324.5 L226 322.5 L213 316.5 L196 304.5 L184 294.5 L174 292.5 L170 290.5 L162 289.5 L154.5 280 L148.5 269 L146.5 267 L146.5 265 L144.5 263 L144.5 261 L141.5 256 L140.5 251 L136 246.5 L123 237.5 L112.5 227 L106.5 218 L103.5 210 L103.5 197 L105.5 194 L105.5 192 L107.5 189 L114 182.5 L115 182.5 L118.5 190 L119.5 195 L121.5 198 L122.5 203 L124.5 206 L124.5 208 L126.5 211 L127.5 216 L129.5 219 L130.5 224 L132.5 227 L135.5 238 L136.5 238 L136.5 233 L135.5 232 L135.5 208 L126.5 197 L119.5 183 L116.5 174 L115.5 167 L114.5 166 L113.5 157 L112.5 156 L111.5 139 L113 136.5 L123 131.5 L146 111.5 L154 106.5 L164.5 103 Z M272.5 36 L274 35.5 L276 36.5 L279 39.5 L287 44.5 L314 57.5 L322 62.5 L325 65.5 L329 65.5 L330 64.5 L346 64.5 L360 69.5 L369.5 78 L372 82.5 L397 99.5 L411.5 114 L419.5 127 L420.5 130 L420.5 141 L414.5 154 L428.5 171 L431.5 181 L430.5 182 L430.5 186 L427.5 192 L427.5 194 L418.5 206 L405 218.5 L393 224.5 L393.5 222 L395.5 220 L401.5 208 L401.5 206 L403.5 203 L406.5 194 L406.5 190 L408.5 185 L408.5 179 L409.5 178 L409.5 152 L408.5 151 L408.5 145 L407.5 144 L407.5 141 L406.5 140 L406.5 137 L404.5 131 L396.5 114 L387.5 101 L376 89.5 L375.5 91 L377.5 94 L379.5 101 L387.5 110 L396.5 126 L400.5 138 L400.5 142 L402.5 148 L403.5 169 L402.5 170 L402.5 180 L401.5 181 L401.5 187 L400.5 188 L399.5 196 L394.5 211 L389.5 220 L389.5 222 L380.5 235 L371 244.5 L362 250.5 L361.5 250 L376.5 235 L383.5 225 L393.5 203 L393.5 200 L397.5 188 L397.5 182 L398.5 181 L398.5 154 L397.5 153 L397.5 147 L396.5 146 L396.5 142 L395.5 141 L395.5 138 L393.5 132 L387.5 119 L383.5 113 L375.5 105 L370.5 89 L362 77.5 L357 73.5 L346 68.5 L342 68.5 L341 67.5 L332.5 68 L338 68.5 L344 70.5 L350 73.5 L355.5 78 L360.5 84 L365.5 93 L367.5 99 L367.5 102 L368.5 103 L368.5 106 L369.5 107 L370.5 117 L371.5 118 L371.5 125 L372.5 126 L372.5 144 L371.5 145 L371.5 153 L370.5 154 L370.5 158 L369.5 159 L369.5 162 L368.5 163 L368.5 166 L366.5 172 L360 186.5 L359.5 185 L365.5 167 L366.5 157 L367.5 156 L367.5 149 L368.5 148 L368.5 132 L367.5 131 L366.5 120 L364.5 117 L363.5 112 L358.5 103 L348 92.5 L337 86.5 L335 84.5 L333 84.5 L331 82.5 L329 82.5 L321 78.5 L313 77.5 L312 76.5 L309.5 77 L315.5 83 L319.5 90 L320.5 97 L321.5 98 L321 109.5 L317.5 96 L315.5 94 L313.5 89 L303 78.5 L296 74.5 L287 71.5 L283 71.5 L282 70.5 L269 70.5 L268 71.5 L259 72.5 L248.5 77 L253 77.5 L254 78.5 L263 78.5 L264 77.5 L275 76.5 L276 77.5 L282 77.5 L294 82.5 L306.5 94 L309.5 101 L318.5 112 L321.5 119 L322.5 128 L323.5 129 L322.5 139 L319.5 147 L315.5 153 L306 162.5 L291 171.5 L273 177.5 L265 181.5 L262 181.5 L257 183.5 L238.5 185 L247 187.5 L251 189.5 L251 190.5 L248 189.5 L242 189.5 L241 188.5 L230 186.5 L224 184.5 L211 177.5 L204.5 170 L202.5 164 L202.5 158 L201.5 157 L202.5 143 L206.5 134 L206.5 123 L207.5 122 L207.5 119 L210.5 113 L220.5 103 L221.5 98 L225.5 90 L233 82.5 L239.5 79 L236 78.5 L235 79.5 L231 79.5 L230 80.5 L217 82.5 L205 86.5 L202 88.5 L200 88.5 L198 90.5 L193 92.5 L179.5 105 L175.5 112 L175.5 114 L172.5 120 L172.5 124 L170.5 130 L170.5 138 L169.5 139 L169.5 166 L170.5 168 L171.5 168 L171.5 159 L172.5 158 L173.5 148 L175.5 145 L175.5 142 L178.5 136 L180.5 123 L184.5 113 L189.5 106 L197 99.5 L203 95.5 L207 94.5 L217 89.5 L217.5 90 L211.5 96 L207.5 102 L199.5 118 L197.5 128 L196.5 129 L196.5 133 L195.5 134 L195.5 153 L196.5 154 L197.5 160 L200.5 165 L200 166.5 L196.5 163 L192.5 156 L189 142.5 L187.5 146 L187.5 158 L188.5 159 L189.5 167 L191.5 171 L194.5 175 L203 182.5 L221 191.5 L227 193.5 L230 193.5 L231 194.5 L240 195.5 L241 196.5 L260 198.5 L261 199.5 L264 199.5 L265 200.5 L268 200.5 L274 202.5 L280.5 206 L278 206.5 L277 205.5 L272 205.5 L271 204.5 L266 204.5 L265 203.5 L256 203.5 L255 202.5 L237 202.5 L236 201.5 L230 201.5 L229 200.5 L224 200.5 L223 199.5 L216 198.5 L203 192.5 L197 188.5 L189 180.5 L188.5 182 L190.5 186 L200.5 197 L203.5 209 L209.5 221 L220.5 235 L219 235.5 L215 233.5 L204.5 234 L217 246.5 L227 253.5 L237 258.5 L252 263.5 L256 263.5 L262 265.5 L267 265.5 L268 266.5 L290 266.5 L308 260.5 L310.5 261 L307.5 267 L299 275.5 L290 280.5 L284 282.5 L281 282.5 L280 283.5 L276 283.5 L275 284.5 L261 284.5 L260 283.5 L254 283.5 L253 282.5 L250 282.5 L249 281.5 L246 281.5 L245 280.5 L242 280.5 L236 278.5 L218 269.5 L201 256.5 L188.5 242 L181.5 227 L182 224.5 L191 225.5 L192 226.5 L200 227.5 L208 230.5 L211 230.5 L215 232.5 L216.5 232 L214 229.5 L208 226.5 L202 221.5 L195 217.5 L183.5 205 L178.5 195 L177.5 187 L176.5 186 L176.5 174 L177.5 173 L177.5 167 L178.5 166 L180.5 155 L186.5 138 L186 136.5 L182.5 141 L175.5 156 L174.5 162 L173.5 163 L173.5 167 L172.5 168 L171.5 181 L170.5 181 L168.5 165 L167.5 164 L167.5 157 L166.5 156 L165.5 134 L166.5 133 L167.5 120 L170.5 111 L174.5 103 L176 102.5 L185 92.5 L192 87.5 L200 83.5 L216 78.5 L219.5 75 L222.5 70 L232 60.5 L244 52.5 L266 41.5 L272.5 36 Z M490.5 313 L493.5 313 L485 316.5 L482 316.5 L455 325.5 L451.5 328 L461 334.5 L467 337.5 L469 337.5 L469 338.5 L466 338.5 L457 334.5 L455 334.5 L453 332.5 L443 327.5 L442.5 328 L445.5 331 L445 331.5 L438 333.5 L430 337.5 L428 337.5 L426.5 339 L430 341.5 L435 342.5 L438 344.5 L447 347.5 L458 349.5 L458 350.5 L449 350.5 L448 349.5 L439 348.5 L424 343.5 L421 341.5 L416 340.5 L413 338.5 L412.5 339 L415 341.5 L420.5 345 L419 346.5 L402.5 352 L406 354.5 L408 354.5 L418 359.5 L427 362.5 L437 363.5 L439 364.5 L439 365.5 L429 365.5 L428 364.5 L422 364.5 L421 363.5 L414 362.5 L408 360.5 L403 357.5 L401 357.5 L384 348.5 L383.5 349 L387 352.5 L391 354.5 L392.5 357 L385 359.5 L381 359.5 L378 360.5 L378 361.5 L400 370.5 L413.5 373 L412 374.5 L411 373.5 L403 373.5 L402 372.5 L392 371.5 L391 370.5 L388 370.5 L376 366.5 L363 360.5 L358 359.5 L357.5 360 L362 364.5 L370.5 370 L368 370.5 L364 368.5 L361 368.5 L349 364.5 L345.5 362 L357 354.5 L383 341.5 L385 341.5 L392 337.5 L410 331.5 L413 329.5 L419 328.5 L426 325.5 L445 321.5 L446 320.5 L459 318.5 L460 317.5 L490.5 313 Z M57.5 338 L63 337.5 L64 338.5 L71 338.5 L72 339.5 L77 339.5 L78 340.5 L84 340.5 L85 341.5 L90 341.5 L91 342.5 L100 343.5 L101 344.5 L116 347.5 L120 349.5 L123 349.5 L136 354.5 L139 354.5 L142 356.5 L144 356.5 L147 358.5 L152 359.5 L162 364.5 L164 364.5 L188 376.5 L197.5 383 L196 384.5 L175 394.5 L173.5 394 L179 390.5 L187.5 382 L187 381.5 L164 388.5 L161 390.5 L149 394.5 L138 396.5 L137.5 396 L140 394.5 L145 393.5 L153 389.5 L165.5 380 L157 377.5 L155.5 376 L160.5 371 L161.5 369 L161 367.5 L154 375.5 L141 383.5 L139 383.5 L134 386.5 L125 389.5 L121 389.5 L120 390.5 L108 390.5 L108 389.5 L119 388.5 L131 384.5 L142 377.5 L145.5 374 L145 372.5 L139 371.5 L138 370.5 L134 370.5 L133 369.5 L129 369.5 L127.5 368 L136.5 358 L136 357.5 L125 367.5 L115 372.5 L106 375.5 L93 376.5 L92.5 376 L94 374.5 L98 374.5 L111 369.5 L119 364.5 L122.5 361 L108 356.5 L106.5 355 L109.5 352 L110 349.5 L104 355.5 L97 359.5 L95 359.5 L92 361.5 L81 363.5 L80.5 363 L83 361.5 L92 358.5 L99.5 352 L98 350.5 L95 350.5 L57.5 338 Z M428.5 290 L430.5 290 L425.5 295 L417.5 307 L413.5 315 L414 316.5 L429 312.5 L438 302.5 L444 297.5 L454 291.5 L456.5 292 L437.5 310 L438 311.5 L439 310.5 L443 310.5 L449 308.5 L454 308.5 L458 306.5 L461 303.5 L474 298.5 L475.5 299 L468 303.5 L464.5 307 L486 307.5 L487 308.5 L492.5 309 L458 312.5 L457 313.5 L452 313.5 L451 314.5 L442 315.5 L441 316.5 L422 320.5 L401 327.5 L388 333.5 L386 333.5 L350 351.5 L348 353.5 L345.5 354 L346.5 348 L349.5 343 L350.5 338 L354.5 331 L355.5 327 L357 325.5 L357.5 326 L352.5 341 L353 344.5 L358.5 338 L368.5 318 L378 304.5 L378.5 306 L372.5 317 L369.5 327 L367.5 330 L366.5 333 L367 334.5 L380 328.5 L382.5 326 L387.5 316 L393.5 307 L406 292.5 L407.5 293 L400.5 302 L396.5 311 L393.5 315 L393.5 317 L389.5 324 L390 324.5 L403 320.5 L419.5 298 L428.5 290 Z M117.5 315 L119 314.5 L122 316.5 L132.5 327 L145 343.5 L155 348.5 L155.5 346 L151.5 337 L151.5 335 L148.5 329 L142.5 321 L143 319.5 L153.5 331 L162.5 346 L168 351.5 L177 356.5 L177.5 354 L176.5 353 L175.5 346 L169.5 333 L170 331.5 L174.5 338 L183.5 356 L194 368.5 L191.5 361 L191.5 358 L189.5 354 L189.5 352 L190.5 352 L197.5 367 L200.5 376 L199 376.5 L193 372.5 L164 358.5 L162 358.5 L154 354.5 L149 353.5 L146 351.5 L128 345.5 L125 345.5 L121 343.5 L118 343.5 L117 342.5 L114 342.5 L105 339.5 L96 338.5 L95 337.5 L82 336.5 L81 335.5 L74 335.5 L73 334.5 L62 334.5 L60.5 333 L86 332.5 L86.5 332 L83 328.5 L76.5 325 L80 324.5 L93 332.5 L110 334.5 L110.5 334 L103.5 327 L103.5 326 L95.5 319 L97 318.5 L107 324.5 L117 334.5 L132 339.5 L135 341.5 L135.5 340 L129.5 329 L124.5 322 L117.5 315 Z M299.5 400 L301 399.5 L307 402.5 L308 401.5 L311 402.5 L327 410.5 L342 420.5 L353 429.5 L363.5 440 L363.5 441 L366.5 443 L378.5 458 L380.5 462 L379 462.5 L368 451.5 L360 445.5 L362.5 458 L363.5 459 L363 460.5 L360.5 457 L356.5 443 L351 440.5 L345 435.5 L344.5 439 L345.5 440 L345.5 447 L346.5 448 L347.5 454 L351.5 462 L351 463.5 L345.5 455 L342.5 446 L342.5 443 L341.5 442 L341.5 438 L340.5 436 L334.5 431 L334.5 426 L333 423.5 L333 432.5 L332 432.5 L328.5 427 L326 424.5 L325.5 425 L326.5 434 L327.5 435 L327.5 438 L328.5 439 L328.5 442 L331.5 451 L333.5 454 L333 455.5 L326.5 444 L324.5 438 L323.5 430 L322.5 429 L322.5 426 L320.5 421 L320.5 417 L319.5 416 L319.5 412 L318.5 412 L318 424.5 L314.5 418 L313 416.5 L312.5 417 L312.5 426 L315.5 435 L315 438.5 L309.5 424 L309.5 421 L307.5 416 L306.5 405 L305.5 405 L304.5 408 L304 416.5 L300.5 408 L299.5 400 Z M319.5 390 L326.5 390 L320 391.5 L312.5 395 L320 395.5 L321 394.5 L328 394.5 L329 393.5 L346 393.5 L346 394.5 L341 394.5 L340 395.5 L325 398.5 L324.5 400 L332 403.5 L358 403.5 L359 404.5 L363 404.5 L364.5 406 L346 406.5 L345 407.5 L339.5 408 L350 414.5 L365 415.5 L366 416.5 L369 416.5 L375 418.5 L376.5 420 L366 419.5 L365 418.5 L352.5 419 L356 420.5 L363 426.5 L375 430.5 L383.5 436 L381 436.5 L372 433.5 L366.5 433 L378 444.5 L381 445.5 L386.5 450 L385 450.5 L381 448.5 L378.5 449 L383.5 455 L389.5 467 L389 469.5 L381.5 458 L380.5 455 L373.5 446 L351 423.5 L341 415.5 L327 406.5 L312 399.5 L299.5 396 L307 392.5 L319.5 390 Z M230.5 412 L232 411.5 L233.5 415 L233.5 431 L232.5 432 L231.5 440 L229 444.5 L229.5 428 L226 418.5 L226.5 434 L225 435.5 L223 436.5 L220.5 436 L220.5 432 L218.5 426 L217.5 426 L219.5 432 L219.5 448 L218.5 449 L217.5 456 L213 464.5 L212.5 462 L215.5 455 L215.5 444 L216.5 443 L216.5 440 L213 439.5 L210 441.5 L208 441.5 L207 435.5 L206.5 445 L205.5 446 L205.5 450 L204.5 451 L203.5 458 L200.5 464 L200.5 466 L196 472.5 L195.5 471 L197.5 468 L199.5 462 L199.5 459 L200.5 458 L200.5 454 L201.5 453 L201 446.5 L199 448.5 L192 450.5 L190.5 452 L188.5 462 L183 472.5 L182.5 471 L185.5 462 L186 452.5 L182 457.5 L172 463.5 L164 471.5 L160 474.5 L159.5 474 L168.5 462 L184 447.5 L212 425.5 L215 423.5 L217 424.5 L216.5 423 L220 419.5 L224 416.5 L225 417.5 L225.5 416 L230.5 412 Z M215.5 402 L219 401.5 L220 402.5 L224 402.5 L230 406.5 L231.5 409 L224 415.5 L221 416.5 L218 419.5 L206 426.5 L186 441.5 L162.5 465 L155 475.5 L154.5 474 L157.5 468 L164.5 458 L157.5 458 L168 453.5 L175.5 447 L161.5 446 L165 444.5 L169 444.5 L173 442.5 L176 442.5 L186 437.5 L188.5 435 L186 433.5 L167.5 432 L173 429.5 L191 429.5 L192 428.5 L196 428.5 L205.5 423 L199 420.5 L195 420.5 L194 419.5 L180 419.5 L180 418.5 L187 417.5 L188 416.5 L208 417.5 L209 416.5 L213 416.5 L220.5 413 L218 411.5 L214 411.5 L208 409.5 L196 408.5 L196 407.5 L199 406.5 L207 406.5 L208 407.5 L217 407.5 L218 408.5 L228.5 408 L219 403.5 L217 403.5 L215.5 402 Z M321.5 88 L323 87.5 L326 88.5 L339 95.5 L345.5 101 L353.5 112 L353.5 114 L357.5 123 L358.5 134 L359.5 135 L359.5 156 L358.5 157 L357.5 171 L356.5 172 L354.5 182 L349.5 193 L345.5 199 L337 207.5 L330 212.5 L318 218.5 L289 226.5 L289 225.5 L295 222.5 L316 215.5 L328 209.5 L336 203.5 L344.5 194 L349.5 184 L352.5 175 L353.5 162 L354.5 161 L354.5 154 L353.5 153 L353.5 145 L352.5 144 L352.5 141 L349.5 132 L341.5 120 L327.5 109 L325.5 96 L321.5 88 Z M254.5 98 L267 97.5 L268 98.5 L272 98.5 L281 103.5 L286.5 109 L290.5 116 L290.5 126 L288.5 132 L284.5 140 L272 159.5 L268 156.5 L264 156.5 L263 155.5 L245 156.5 L244 155.5 L237 155.5 L231 153.5 L219 146.5 L215.5 143 L211.5 136 L210.5 126 L211.5 125 L212.5 119 L214.5 116 L222 108.5 L234 103.5 L234.5 104 L226.5 112 L221.5 122 L220.5 135 L221.5 136 L221.5 141 L225 144.5 L240 149.5 L260 150.5 L266 148.5 L276 142.5 L278.5 140 L282.5 133 L282.5 125 L281.5 122 L278.5 116 L270 106.5 L261 101.5 L250.5 100 L251 98.5 L254.5 98 Z M326.5 119 L328 118.5 L332 121.5 L337.5 128 L341.5 135 L343.5 141 L343.5 144 L344.5 145 L344.5 151 L345.5 152 L344.5 170 L343.5 171 L342.5 178 L338.5 186 L333.5 193 L320 204.5 L309 210.5 L294 215.5 L280 222.5 L273 227.5 L265.5 235 L259.5 244 L255.5 253 L254.5 258 L253 258.5 L250.5 255 L251.5 247 L254.5 242 L254.5 240 L260.5 231 L270 220.5 L285 208.5 L297 200.5 L310 189.5 L319.5 178 L323.5 170 L324.5 164 L325.5 163 L324.5 134 L325.5 133 L325.5 128 L326.5 127 L326.5 119 Z M306.5 103 L307 102.5 L312.5 109 L317.5 120 L317.5 124 L318.5 125 L317.5 137 L315.5 143 L309.5 152 L304 157.5 L294 164.5 L279 172.5 L277 172.5 L267 177.5 L248 179.5 L247 178.5 L239 178.5 L238 177.5 L234 177.5 L233 176.5 L227 175.5 L215 168.5 L209.5 162 L206.5 154 L206.5 146 L208 141.5 L209.5 148 L212.5 154 L217 159.5 L227 167.5 L241 173.5 L248 173.5 L249 174.5 L252 173.5 L258 173.5 L259 172.5 L262 172.5 L268 170.5 L281 164.5 L295 154.5 L301.5 148 L306.5 141 L309.5 132 L309.5 126 L310.5 125 L310.5 115 L306.5 103 Z M281.5 321 L284.5 321 L283.5 322 L283.5 326 L282.5 327 L282.5 331 L281.5 332 L278.5 351 L276.5 356 L276.5 360 L275.5 361 L275.5 365 L274.5 366 L274.5 370 L272.5 376 L272.5 381 L271.5 382 L269.5 398 L268.5 399 L268.5 405 L267.5 406 L267.5 412 L266.5 413 L266.5 419 L265.5 420 L264.5 439 L263.5 440 L263.5 453 L262.5 454 L262 484.5 L260.5 480 L260.5 467 L259.5 466 L259.5 448 L260.5 447 L260.5 432 L261.5 431 L262.5 413 L263.5 412 L264.5 397 L265.5 396 L265.5 391 L266.5 390 L266.5 386 L268.5 380 L269.5 370 L272.5 361 L272.5 357 L273.5 356 L273.5 352 L276.5 343 L277.5 334 L278.5 333 L278.5 330 L281.5 321 Z M272.5 41 L274 40.5 L276 41.5 L284 47.5 L315 63.5 L325 70.5 L333.5 79 L333.5 80 L332 80.5 L327 77.5 L320 75.5 L305 65.5 L279 51.5 L274 47.5 L268 52.5 L256 58.5 L245 65.5 L233 76.5 L223.5 77 L229.5 69 L236 63.5 L248 55.5 L266 46.5 L272.5 41 Z M379.5 121 L380.5 121 L384.5 131 L384.5 135 L386.5 141 L386.5 146 L387.5 147 L387.5 156 L388.5 157 L388.5 183 L387.5 184 L386.5 195 L385.5 196 L385.5 199 L384.5 200 L384.5 203 L381.5 212 L377.5 219 L375.5 225 L366.5 239 L352 254.5 L351.5 254 L353.5 252 L358.5 240 L359.5 232 L360.5 231 L360.5 226 L361.5 225 L361.5 213 L360.5 212 L360.5 206 L357.5 197 L366.5 185 L374.5 169 L376.5 163 L376.5 160 L379.5 151 L379.5 147 L380.5 146 L380.5 125 L379.5 124 L379.5 121 Z M160.5 116 L162.5 116 L161.5 117 L161.5 123 L160.5 124 L160.5 155 L161.5 156 L161.5 165 L162.5 166 L162.5 172 L163.5 173 L164.5 183 L168.5 195 L168.5 198 L172.5 205 L172.5 207 L176.5 214 L183.5 222 L183 222.5 L167 215.5 L161 211.5 L150.5 202 L138.5 186 L132.5 173 L130.5 167 L130.5 164 L129.5 163 L129.5 160 L128.5 159 L126.5 145 L132 141.5 L154 120.5 L160.5 116 Z M395.5 227 L401 226.5 L403 227.5 L406.5 231 L406.5 238 L405.5 239 L405.5 242 L400.5 251 L387 265.5 L371 277.5 L352 287.5 L337 292.5 L323.5 295 L334.5 283 L338.5 277 L344 264.5 L349 262.5 L356 257.5 L360 256.5 L369 251.5 L383.5 238 L391 227.5 L395.5 227 Z M233.5 52 L234.5 52 L227 59.5 L207 70.5 L195 80.5 L183 88.5 L174 97.5 L170 97.5 L169 98.5 L162 99.5 L159 101.5 L155.5 102 L155.5 99 L163.5 82 L167.5 76 L177 66.5 L187 62.5 L209 60.5 L210 59.5 L217 58.5 L233.5 52 Z M338.5 213 L339 212.5 L339.5 214 L337.5 217 L337.5 219 L327.5 233 L315 244.5 L303 252.5 L295 256.5 L289 258.5 L286 258.5 L285 259.5 L281 259.5 L280 260.5 L262 260.5 L258.5 259 L260.5 253 L264.5 246 L276 235.5 L290 230.5 L304 228.5 L305 227.5 L308 227.5 L312 225.5 L318 224.5 L331 218.5 L338.5 213 Z M295.5 121 L296.5 121 L297.5 124 L297.5 133 L293.5 143 L280 157.5 L263 168.5 L255 172.5 L249 172.5 L239 167.5 L233 163.5 L228.5 159 L230 158.5 L239 161.5 L267 161.5 L270 162.5 L289.5 140 L293.5 132 L295.5 121 Z M211.5 205 L219 206.5 L220 207.5 L225 207.5 L226 208.5 L265 208.5 L266 209.5 L273.5 211 L267 215.5 L256.5 226 L249.5 238 L249.5 240 L247.5 243 L247.5 247 L246 248.5 L236 242.5 L224.5 232 L216.5 220 L211.5 205 Z M314.5 160 L315.5 160 L315.5 163 L312.5 170 L312.5 173 L309.5 179 L301.5 190 L293 197.5 L290 197.5 L287 195.5 L284 195.5 L279 193.5 L256.5 190 L268 184.5 L292 176.5 L302 171.5 L308 167.5 L314.5 160 Z M243.5 105 L256 104.5 L259 105.5 L266 109.5 L269.5 114 L268 114.5 L265 112.5 L261 112.5 L260 111.5 L254 111.5 L253 112.5 L247 113.5 L242 116.5 L236.5 122 L233.5 128 L232 140.5 L227.5 132 L227.5 120 L229.5 115 L234 109.5 L243.5 105 Z M275.5 95 L284 94.5 L285 95.5 L289 95.5 L298 100.5 L301.5 104 L306.5 113 L306.5 117 L307.5 118 L306.5 120 L306.5 126 L303 135.5 L302.5 128 L301.5 127 L300.5 121 L294.5 111 L290.5 106 L284 100.5 L273.5 96 L275.5 95 Z M244.5 83 L251 82.5 L252 83.5 L255 83.5 L261 86.5 L267 91.5 L268.5 94 L260 93.5 L259 94.5 L255 94.5 L249 96.5 L240 101.5 L239 100.5 L232 100.5 L231 101.5 L223.5 103 L229.5 92 L235 86.5 L241 83.5 L244.5 83 Z M274.5 129 L276.5 129 L275.5 133 L269.5 142 L264 146.5 L258 148.5 L252 148.5 L247 146.5 L241.5 142 L238.5 136 L239 129.5 L246 135.5 L249 136.5 L260 136.5 L272 132.5 L274.5 129 Z M258.5 115 L266 115.5 L270 117.5 L274.5 122 L274.5 127 L269 131.5 L263 133.5 L247 133.5 L245 132.5 L241.5 129 L241.5 124 L247 118.5 L254 115.5 L258.5 115 Z M298.5 312 L300 311.5 L301.5 313 L303.5 317 L309.5 324 L309 324.5 L304 321.5 L296.5 314 L298.5 312 Z";

class RoseAnimationEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.running = false;
    this.startTime = 0;
    this.currentTime = 0;
    this.phase = 'seed';
    
    // Wind & Interaction Physics
    this.windAngle = 0;
    this.windTarget = 0;
    this.mouse = { x: -1000, y: -1000, vx: 0, vy: 0, lastX: 0, lastY: 0 };
    
    // Sub-systems
    this.particles = [];       // Soil splash, growth sparkles, fireflies
    this.dewDrops = [];        // Glistening droplets on side petals
    this.fallingPetals = [];   // Occasional drifting petals
    this.roots = [];           // Underground root branches
    this.rosePath = (typeof Path2D !== 'undefined') ? new Path2D(ROSE_VECTOR_PATH) : null;

    this.initAudio();
    this.handleResize();
    this.bindEvents();
    this.resetAnimation();
  }

  handleResize() {
    this.dpr = window.devicePixelRatio || 1;
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;

    // Responsive scaling based on viewport
    this.scale = Math.min(this.width / 1000, this.height / 900);
    this.scale = Math.max(0.70, Math.min(1.25, this.scale));

    this.groundY = this.height * 0.82;
    this.centerX = this.width / 2;

    // Compact, balanced stem height (leaving ample room for the large rose blossom!)
    this.maxStemHeight = Math.min(275 * this.scale, this.height * 0.36);
  }

  initAudio() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) this.audioCtx = new AudioCtx();
  }

  playTone(freq, type = 'sine', duration = 0.5, volume = 0.05, rampTo = null) {
    if (!this.audioCtx) return;
    try {
      if (this.audioCtx.state === 'suspended') this.audioCtx.resume();
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
      if (rampTo) {
        osc.frequency.exponentialRampToValueAtTime(rampTo, this.audioCtx.currentTime + duration);
      }

      gain.gain.setValueAtTime(volume, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + duration);
    } catch (_) {}
  }

  playImpactSound() {
    this.playTone(85, 'sine', 0.35, 0.08, 40);
  }

  playBloomChime() {
    const notes = [392, 493.88, 587.33, 783.99, 987.77];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playTone(freq, 'sine', 1.4, 0.035);
      }, idx * 180);
    });
  }

  resetAnimation() {
    this.startTime = performance.now();
    this.currentTime = 0;
    this.phase = 'seed';
    this.bloomSoundPlayed = false;

    // Seed Physics
    this.seed = {
      x: this.centerX,
      y: -50,
      vy: 1.5,
      radius: 7 * this.scale,
      rotation: 0,
      embedded: false
    };

    // Growth Parameters
    this.stemProgress = 0;
    this.leafProgress = 0;
    this.budProgress = 0;
    this.bloomProgress = 0;

    // Particle pools
    this.particles = [];
    this.fallingPetals = [];
    this.initRoots();
    this.initDewDrops();
    this.initFireflies();
  }

  initRoots() {
    this.roots = [];
    const rootCount = 7;
    for (let i = 0; i < rootCount; i++) {
      const angle = Math.PI * 0.15 + (i / (rootCount - 1)) * Math.PI * 0.70;
      const length = (55 + Math.random() * 45) * this.scale;
      this.roots.push({
        angle,
        length,
        wiggle: (Math.random() - 0.5) * 0.4,
        branches: [
          { t: 0.45, angle: angle + (Math.random() - 0.5) * 0.7, length: length * 0.5 },
          { t: 0.75, angle: angle + (Math.random() - 0.5) * 0.8, length: length * 0.35 }
        ]
      });
    }
  }

    initDewDrops() {
    // Dew drops positioned on the petals of the botanical rose matching the reference image
    this.dewDrops = [
      { x: 280, y: 55, r: 4.5 },
      { x: 165, y: 115, r: 4.0 },
      { x: 375, y: 125, r: 4.2 },
      { x: 135, y: 215, r: 3.8 },
      { x: 395, y: 215, r: 4.0 },
      { x: 210, y: 245, r: 4.6 },
      { x: 325, y: 245, r: 3.9 }
    ];
  }

  initFireflies() {
    this.fireflies = [];
    for (let i = 0; i < 28; i++) {
      this.fireflies.push({
        x: this.centerX + (Math.random() - 0.5) * 380 * this.scale,
        y: this.groundY - Math.random() * 520 * this.scale,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -0.3 - Math.random() * 0.4,
        size: (1.5 + Math.random() * 2.2) * this.scale,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.03 + Math.random() * 0.04
      });
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => this.handleResize());

    // Mouse interactive breeze
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      this.mouse.vx = mx - this.mouse.lastX;
      this.mouse.vy = my - this.mouse.lastY;
      this.mouse.lastX = mx;
      this.mouse.lastY = my;
      this.mouse.x = mx;
      this.mouse.y = my;

      const roseHeadY = this.groundY - this.maxStemHeight;
      const dx = mx - this.centerX;
      const dy = my - roseHeadY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 280 * this.scale) {
        const force = (this.mouse.vx * 0.0028);
        this.windTarget += Math.max(-0.14, Math.min(0.14, force));
      }
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });

    // Replay button
    const replayBtn = document.getElementById('rose-replay-btn');
    if (replayBtn) {
      replayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.resetAnimation();
      });
    }
  }

  // Smooth Hermite interpolation (zero derivative at endpoints = silky seamless transitions)
  smoothstep(min, max, val) {
    const x = Math.max(0, Math.min(1, (val - min) / (max - min)));
    return x * x * (3 - 2 * x);
  }

  easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  renderLoop() {
    const now = performance.now();
    const elapsed = (now - this.startTime) / 1000;
    this.currentTime = elapsed;

    const ctx = this.ctx;
    const dpr = this.dpr;
    const w = this.width;
    const h = this.height;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Deep Atmospheric Background
    this.drawAtmosphere(ctx, w, h);

    // Update Wind Physics
    this.updateWind(elapsed);

    // Draw Underground & Soil Horizon
    this.drawGround(ctx, w, h, elapsed);

    // ==========================================
    // STAGED PACING TIMELINE:
    // ==========================================
    if (elapsed < 2.0) {
      // 1. Seed Falling & Impact
      this.phase = 'seed';
      this.drawSeedStage(ctx, elapsed);
    } else if (elapsed < 4.5) {
      // 2. Germination underground (Surface remains quiet, roots develop)
      this.phase = 'germinating';
    } else if (elapsed < 7.0) {
      // 3. Tiny sprout breaks through the earth
      this.phase = 'sprouting';
      const t = (elapsed - 4.5) / 2.5;
      this.drawSproutStage(ctx, this.easeOutCubic(t));
    } else if (elapsed < 11.5) {
      // 4. Stem climbs upward, leaves & thorns develop (NO flower yet!)
      this.phase = 'stem_growing';
      const t = (elapsed - 7.0) / 4.5;
      this.stemProgress = 0.15 + this.easeOutCubic(t) * 0.85;
      this.leafProgress = this.easeOutCubic(Math.max(0, (t - 0.15) / 0.85));
      this.drawPlant(ctx, this.stemProgress, this.leafProgress, 0, 0, elapsed, false);
    } else if (elapsed < 14.5) {
      // 5. At full height, a green rosebud forms and slowly swells
      this.phase = 'bud_forming';
      const t = (elapsed - 11.5) / 3.0;
      this.stemProgress = 1.0;
      this.leafProgress = 1.0;
      this.budProgress = this.easeInOutQuad(t);
      this.drawPlant(ctx, 1.0, 1.0, this.budProgress, 0, elapsed, false);
    } else if (elapsed < 20.5) {
      // 6. Seamless Side Profile Blooming
      this.phase = 'blooming';
      const t = (elapsed - 14.5) / 6.0;
      this.stemProgress = 1.0;
      this.leafProgress = 1.0;
      this.budProgress = 1.0;
      this.bloomProgress = this.easeInOutQuad(t);

      if (!this.bloomSoundPlayed && t > 0.15) {
        this.bloomSoundPlayed = true;
        this.playBloomChime();
      }

      this.drawPlant(ctx, 1.0, 1.0, 1.0, this.bloomProgress, elapsed, false);
    } else {
      // 7. Living Rose Idle State (Full side-view bloom, gentle wind, breathing)
      this.phase = 'living';
      this.stemProgress = 1.0;
      this.leafProgress = 1.0;
      this.budProgress = 1.0;
      this.bloomProgress = 1.0;

      if (Math.random() < 0.005 && this.fallingPetals.length < 3) {
        this.spawnFallingPetal();
      }
      this.updateFallingPetals(ctx);
      this.drawPlant(ctx, 1.0, 1.0, 1.0, 1.0, elapsed, true);
    }

    // Render Particles (Dust, growth sparkles, fireflies)
    this.drawParticles(ctx, elapsed);

    if (this.running) {
      requestAnimationFrame(() => this.renderLoop());
    }
  }

  updateWind(elapsed) {
    const naturalSway = Math.sin(elapsed * 1.35) * 0.038 + Math.sin(elapsed * 2.8) * 0.014;
    this.windTarget *= 0.94;
    this.windAngle = naturalSway + this.windTarget;
  }

  drawAtmosphere(ctx, w, h) {
    ctx.fillStyle = '#050608';
    ctx.fillRect(0, 0, w, h);

    const auraY = this.groundY - this.maxStemHeight * 0.75;
    const aura = ctx.createRadialGradient(this.centerX, auraY, 20, this.centerX, auraY, 520 * this.scale);
    aura.addColorStop(0, 'rgba(255, 30, 80, 0.11)');
    aura.addColorStop(0.45, 'rgba(180, 20, 60, 0.035)');
    aura.addColorStop(1, 'transparent');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(this.centerX, auraY, 520 * this.scale, 0, Math.PI * 2);
    ctx.fill();

    // Subtle background stars
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    for (let i = 0; i < 15; i++) {
      const sx = (Math.sin(i * 123.45) * 0.5 + 0.5) * w;
      const sy = (Math.cos(i * 345.67) * 0.5 + 0.5) * (this.groundY - 100);
      const twinkle = Math.sin(this.currentTime * 2 + i) * 0.5 + 0.5;
      ctx.globalAlpha = twinkle * 0.4;
      ctx.fillRect(sx, sy, 1.5, 1.5);
    }
    ctx.globalAlpha = 1.0;
  }

  drawGround(ctx, w, h, elapsed) {
    const gy = this.groundY;

    // Subterranean dark earth gradient
    const earthGrad = ctx.createLinearGradient(0, gy, 0, h);
    earthGrad.addColorStop(0, '#151110');
    earthGrad.addColorStop(0.18, '#0d0a09');
    earthGrad.addColorStop(1, '#050404');
    ctx.fillStyle = earthGrad;
    ctx.fillRect(0, gy, w, h - gy);

    // Soil surface ridge with center mound
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.quadraticCurveTo(this.centerX * 0.6, gy - 2, this.centerX - 60 * this.scale, gy - 5 * this.scale);
    ctx.quadraticCurveTo(this.centerX, gy - 12 * this.scale, this.centerX + 60 * this.scale, gy - 5 * this.scale);
    ctx.quadraticCurveTo(this.centerX * 1.4, gy - 2, w, gy);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = earthGrad;
    ctx.fill();

    // Ground horizon highlight line
    ctx.strokeStyle = 'rgba(80, 65, 55, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.quadraticCurveTo(this.centerX * 0.6, gy - 2, this.centerX - 60 * this.scale, gy - 5 * this.scale);
    ctx.quadraticCurveTo(this.centerX, gy - 12 * this.scale, this.centerX + 60 * this.scale, gy - 5 * this.scale);
    ctx.quadraticCurveTo(this.centerX * 1.4, gy - 2, w, gy);
    ctx.stroke();

    // Draw roots starting during germination phase (elapsed > 2.0s)
    if (elapsed > 2.0) {
      const rootProgress = Math.min(1.0, (elapsed - 2.0) / 4.5);
      this.drawRoots(ctx, rootProgress);
    }
  }

  drawRoots(ctx, progress) {
    ctx.save();
    ctx.strokeStyle = 'rgba(160, 130, 95, 0.55)';
    ctx.lineCap = 'round';

    const originX = this.centerX;
    const originY = this.groundY;

    this.roots.forEach(root => {
      const curLen = root.length * progress;
      const endX = originX + Math.cos(root.angle) * curLen;
      const endY = originY + Math.sin(root.angle) * curLen;

      ctx.lineWidth = Math.max(0.8, 2.2 * (1 - progress * 0.5) * this.scale);
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      
      const midX = originX + Math.cos(root.angle + root.wiggle) * (curLen * 0.5);
      const midY = originY + Math.sin(root.angle + root.wiggle) * (curLen * 0.5);
      ctx.quadraticCurveTo(midX, midY, endX, endY);
      ctx.stroke();

      if (progress > 0.45) {
        root.branches.forEach(br => {
          if (progress > br.t) {
            const brProg = (progress - br.t) / (1 - br.t);
            const startX = originX + Math.cos(root.angle) * (root.length * br.t);
            const startY = originY + Math.sin(root.angle) * (root.length * br.t);
            const brLen = br.length * brProg;

            ctx.lineWidth = Math.max(0.5, 1.2 * this.scale);
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(startX + Math.cos(br.angle) * brLen, startY + Math.sin(br.angle) * brLen);
            ctx.stroke();
          }
        });
      }
    });
    ctx.restore();
  }

  drawSeedStage(ctx, elapsed) {
    const gy = this.groundY - 8 * this.scale;
    const fallDuration = 1.7;

    if (elapsed < fallDuration) {
      const t = elapsed / fallDuration;
      const curY = -30 + (gy + 30) * (t * t);
      this.seed.y = curY;
      this.seed.rotation = t * 1.4;

      if (Math.random() < 0.6) {
        this.particles.push({
          x: this.centerX + (Math.random() - 0.5) * 8,
          y: curY,
          vx: (Math.random() - 0.5) * 0.8,
          vy: -0.4 - Math.random() * 0.5,
          alpha: 0.9,
          size: (1.5 + Math.random() * 2) * this.scale,
          color: '#ffc83b'
        });
      }

      this.drawSeedPod(ctx, this.centerX, curY, this.seed.radius, this.seed.rotation);
    } else {
      if (!this.seed.embedded) {
        this.seed.embedded = true;
        this.playImpactSound();

        for (let i = 0; i < 28; i++) {
          const angle = -Math.PI * 0.85 + Math.random() * Math.PI * 0.70;
          const speed = 2.0 + Math.random() * 4.5;
          this.particles.push({
            x: this.centerX + (Math.random() - 0.5) * 12,
            y: gy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 0.85,
            size: (2.0 + Math.random() * 3.5) * this.scale,
            color: Math.random() > 0.4 ? '#4a3828' : '#e6a122'
          });
        }
      }

      const sinkT = Math.min(1.0, (elapsed - fallDuration) / 0.5);
      const seedY = gy + sinkT * 12 * this.scale;
      ctx.save();
      ctx.globalAlpha = 1.0 - sinkT * 0.85;
      this.drawSeedPod(ctx, this.centerX, seedY, this.seed.radius * (1 - sinkT * 0.3), 1.4);
      ctx.restore();
    }
  }

  drawSeedPod(ctx, x, y, r, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);

    const glow = ctx.createRadialGradient(0, 0, r * 0.3, 0, 0, r * 3.2);
    glow.addColorStop(0, 'rgba(255, 200, 60, 0.45)');
    glow.addColorStop(0.5, 'rgba(255, 140, 20, 0.15)');
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, r * 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, -r * 1.5);
    ctx.bezierCurveTo(r * 1.2, -r * 0.5, r * 1.2, r * 1.2, 0, r * 1.5);
    ctx.bezierCurveTo(-r * 1.2, r * 1.2, -r * 1.2, -r * 0.5, 0, -r * 1.5);
    ctx.closePath();

    const seedGrad = ctx.createLinearGradient(-r, -r, r, r);
    seedGrad.addColorStop(0, '#ffe58f');
    seedGrad.addColorStop(0.4, '#d48806');
    seedGrad.addColorStop(1, '#874d00');
    ctx.fillStyle = seedGrad;
    ctx.fill();

    ctx.strokeStyle = '#fff1b8';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.restore();
  }

  // Phase 3: Tiny sprout just breaking the soil
  drawSproutStage(ctx, t) {
    const gy = this.groundY - 10 * this.scale;
    const sproutH = 34 * this.scale * t;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineWidth = 3.2 * this.scale;
    ctx.strokeStyle = '#2ca84d';

    ctx.beginPath();
    ctx.moveTo(this.centerX, gy);
    ctx.quadraticCurveTo(this.centerX + 3 * this.scale, gy - sproutH * 0.5, this.centerX + 1.5 * this.scale, gy - sproutH);
    ctx.stroke();

    if (t > 0.4) {
      const leafScale = (t - 0.4) / 0.6;
      const tipX = this.centerX + 1.5 * this.scale;
      const tipY = gy - sproutH;

      ctx.fillStyle = '#32cd32';
      ctx.beginPath();
      ctx.ellipse(tipX - 5 * this.scale * leafScale, tipY, 6 * this.scale * leafScale, 3.5 * this.scale * leafScale, -0.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(tipX + 5 * this.scale * leafScale, tipY, 6 * this.scale * leafScale, 3.5 * this.scale * leafScale, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  calculateStemCurve(stemProgress) {
    const gy = this.groundY - 10 * this.scale;
    const totalH = this.maxStemHeight * stemProgress;
    const pts = [];
    const steps = 30;
    const wind = this.windAngle;

    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const y = gy - totalH * u;
      const naturalCurve = Math.sin(u * Math.PI * 0.85) * (15 * this.scale);
      const dynamicSway = Math.pow(u, 1.8) * wind * 200 * this.scale;
      const x = this.centerX + naturalCurve + dynamicSway;
      pts.push({ x, y, u });
    }
    return pts;
  }

    getRoseHeadPosition() {
    const plantBaseScale = Math.min(this.width / 800, this.height / 750) * 0.95;
    return {
      x: this.centerX - 6 * plantBaseScale,
      y: this.groundY - 342 * plantBaseScale
    };
  }

  drawPlant(ctx, stemProg, leafProg, budProg, bloomProg, elapsed, isLiving = false) {
    if (!this.rosePath) return;

    ctx.save();

    // Responsive plant scaling so the full flower + stem fits gracefully above the soil
    const plantBaseScale = Math.min(this.width / 800, this.height / 750) * 0.95;

    // Living breathing expansion
    let breathing = 1.0;
    if (isLiving) {
      breathing = 1.0 + Math.sin(elapsed * 1.5) * 0.016;
    }

    // Anchor plant base at (this.centerX, this.groundY)
    ctx.translate(this.centerX, this.groundY);
    ctx.rotate(this.windAngle * 0.35);
    ctx.scale(plantBaseScale * breathing, plantBaseScale * breathing);
    ctx.translate(-271, -517); // (271, 517) is bottom center of the stem

    // 1. Ambient Rose Glow Aura
    const auraAlpha = 0.15 + budProg * 0.15 + bloomProg * 0.25;
    const auraR = 120 + budProg * 40 + bloomProg * 100;
    const aura = ctx.createRadialGradient(265, 175, 15, 265, 175, auraR);
    aura.addColorStop(0, `rgba(255, 30, 80, ${auraAlpha})`);
    aura.addColorStop(0.55, `rgba(200, 10, 50, ${auraAlpha * 0.35})`);
    aura.addColorStop(1, 'transparent');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(265, 175, auraR, 0, Math.PI * 2);
    ctx.fill();

    // 2. Velvet Crimson Gradient matching the iconic graphic
    const roseGrad = ctx.createLinearGradient(100, 36, 450, 517);
    roseGrad.addColorStop(0, '#ff2a5f');
    roseGrad.addColorStop(0.28, '#e60039');
    roseGrad.addColorStop(0.65, '#b3002a');
    roseGrad.addColorStop(1, '#660015');

    // 3. Growth Masking & Stage Rendering
    ctx.save();

    if (stemProg < 1.0) {
      // Phase 4: Stem climbing upwards from 517 towards 315
      const growthY = 517 - stemProg * (517 - 315);
      ctx.beginPath();
      ctx.rect(0, growthY, 554, 517 - growthY + 10);
      ctx.clip();

      ctx.fillStyle = roseGrad;
      ctx.shadowColor = 'rgba(255, 30, 75, 0.45)';
      ctx.shadowBlur = 12;
      ctx.fill(this.rosePath, 'evenodd');

      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#ff668f';
      ctx.lineWidth = 1.0;
      ctx.stroke(this.rosePath);

    } else if (bloomProg <= 0.001) {
      // Phase 5: Stem fully grown, tight bud swelling at top of stem
      // Draw stem and foliage completely
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 310, 554, 210); // stem and leaves
      ctx.clip();

      ctx.fillStyle = roseGrad;
      ctx.shadowColor = 'rgba(255, 30, 75, 0.45)';
      ctx.shadowBlur = 12;
      ctx.fill(this.rosePath, 'evenodd');

      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#ff668f';
      ctx.lineWidth = 1.0;
      ctx.stroke(this.rosePath);
      ctx.restore();

      // Swelling bud at stem apex (271, 315)
      const budScale = 0.20 + budProg * 0.18;
      ctx.save();
      ctx.translate(271, 315);
      ctx.scale(budScale, budScale);
      ctx.translate(-271, -315);

      ctx.beginPath();
      ctx.arc(265, 230, 95, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = roseGrad;
      ctx.fill(this.rosePath, 'evenodd');
      ctx.strokeStyle = '#ff668f';
      ctx.lineWidth = 1.2;
      ctx.stroke(this.rosePath);
      ctx.restore();

    } else {
      // Phase 6 & 7: The Grand Bloom & Living Idle State
      if (bloomProg < 1.0) {
        // Draw stem and foliage
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 310, 554, 210);
        ctx.clip();
        ctx.fillStyle = roseGrad;
        ctx.shadowColor = 'rgba(255, 30, 75, 0.45)';
        ctx.shadowBlur = 12;
        ctx.fill(this.rosePath, 'evenodd');
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#ff668f';
        ctx.lineWidth = 1.0;
        ctx.stroke(this.rosePath);
        ctx.restore();

        // Bloom flower head with continuous radial opening
        const flowerScale = 0.38 + bloomProg * 0.62;
        ctx.save();
        ctx.translate(271, 315);
        ctx.scale(flowerScale, flowerScale);
        ctx.translate(-271, -315);

        // Circular radial expansion revealing spiral whorls from center (265, 175)
        const bloomR = 40 + bloomProg * 240;
        ctx.beginPath();
        ctx.arc(265, 175, bloomR, 0, Math.PI * 2);
        ctx.clip();

        ctx.fillStyle = roseGrad;
        ctx.shadowColor = 'rgba(255, 30, 75, 0.55)';
        ctx.shadowBlur = 16;
        ctx.fill(this.rosePath, 'evenodd');

        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#ff668f';
        ctx.lineWidth = 1.1;
        ctx.stroke(this.rosePath);
        ctx.restore();

      } else {
        // Full, magnificent, pristine blossom
        ctx.fillStyle = roseGrad;
        ctx.shadowColor = 'rgba(255, 30, 75, 0.55)';
        ctx.shadowBlur = 18;
        ctx.fill(this.rosePath, 'evenodd');

        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#ff668f';
        ctx.lineWidth = 1.1;
        ctx.stroke(this.rosePath);
      }
    }

    ctx.restore();

    // 4. Crystalline Dew Drops on blooming petals
    if (bloomProg > 0.5) {
      this.drawDewDropsOnGraphic(ctx, bloomProg, elapsed);
    }

    ctx.restore();
  }

  drawDewDropsOnGraphic(ctx, bloomProg, elapsed) {
    const dewAlpha = this.smoothstep(0.5, 0.95, bloomProg);
    ctx.save();
    ctx.globalAlpha = dewAlpha;

    this.dewDrops.forEach((drop, idx) => {
      const dx = drop.x;
      const dy = drop.y;
      const r = drop.r;

      // Drop shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.beginPath();
      ctx.arc(dx + 1.2, dy + 1.2, r, 0, Math.PI * 2);
      ctx.fill();

      // Refractive lens gradient
      const dGrad = ctx.createRadialGradient(dx - r * 0.3, dy - r * 0.3, 0.5, dx, dy, r);
      dGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      dGrad.addColorStop(0.4, 'rgba(255, 120, 160, 0.35)');
      dGrad.addColorStop(0.85, 'rgba(150, 0, 40, 0.6)');
      dGrad.addColorStop(1, 'rgba(80, 0, 20, 0.85)');
      ctx.fillStyle = dGrad;
      ctx.beginPath();
      ctx.arc(dx, dy, r, 0, Math.PI * 2);
      ctx.fill();

      // Specular glint
      const twinkle = Math.sin(elapsed * 3 + idx * 2.1) * 0.5 + 0.5;
      ctx.fillStyle = `rgba(255, 255, 255, ${0.7 + twinkle * 0.3})`;
      ctx.beginPath();
      ctx.arc(dx - r * 0.35, dy - r * 0.35, r * 0.32, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  spawnFallingPetal() {
    const roseHead = this.getRoseHeadPosition();
    this.fallingPetals.push({
      x: roseHead.x + (Math.random() - 0.5) * 45 * this.scale,
      y: roseHead.y + 15 * this.scale,
      vx: (Math.random() - 0.5) * 0.6,
      vy: 0.8 + Math.random() * 0.6,
      rot: Math.random() * Math.PI,
      rotSpeed: (Math.random() - 0.5) * 0.03,
      size: (16 + Math.random() * 8) * this.scale,
      alpha: 1.0
    });
  }

  updateFallingPetals(ctx) {
    for (let i = this.fallingPetals.length - 1; i >= 0; i--) {
      const p = this.fallingPetals[i];
      p.x += p.vx + Math.sin(this.currentTime * 2 + i) * 0.5;
      p.y += p.vy;
      p.rot += p.rotSpeed;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;

      const pGrad = ctx.createLinearGradient(0, -p.size, 0, p.size);
      pGrad.addColorStop(0, '#e60039');
      pGrad.addColorStop(1, '#800018');
      ctx.fillStyle = pGrad;

      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 0.6, p.size, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (p.y >= this.groundY - 4) {
        p.vy = 0;
        p.vx = 0;
        p.alpha -= 0.003;
        if (p.alpha <= 0) {
          this.fallingPetals.splice(i, 1);
        }
      }
    }
  }

  drawParticles(ctx, elapsed) {
    ctx.save();

    // 1. Transient particles (impact dust, spore trail)
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.015;

      if (p.alpha <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Living Ambient Fireflies & Golden Pollen
    if (this.phase === 'blooming' || this.phase === 'living') {
      const roseHead = this.getRoseHeadPosition();

      this.fireflies.forEach((f) => {
        f.x += f.vx + Math.sin(elapsed * 1.5 + f.phase) * 0.6;
        f.y += f.vy;

        if (f.y < roseHead.y - 180 * this.scale) {
          f.y = this.groundY - 10;
          f.x = this.centerX + (Math.random() - 0.5) * 380 * this.scale;
        }

        const pulse = Math.sin(elapsed * 3 + f.phase) * 0.5 + 0.5;
        const currentAlpha = 0.25 + pulse * 0.65;

        const fGlow = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.size * 3.5);
        fGlow.addColorStop(0, `rgba(255, 220, 100, ${currentAlpha})`);
        fGlow.addColorStop(0.4, `rgba(255, 120, 50, ${currentAlpha * 0.4})`);
        fGlow.addColorStop(1, 'transparent');

        ctx.fillStyle = fGlow;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size * 3.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 255, 240, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size * 0.8, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    ctx.restore();
  }

  start() {
    this.running = true;
    this.handleResize();
    this.resetAnimation();
    this.renderLoop();
  }

  stop() {
    this.running = false;
  }
}

// Global initialization helper
window.RoseEngine = RoseAnimationEngine;
