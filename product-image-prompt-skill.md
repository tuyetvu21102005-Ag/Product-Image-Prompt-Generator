### **Description**

Tạo prompt ảnh quảng cáo sản phẩm chuyên nghiệp, tối ưu cho AI image generation (ChatGPT Image, Midjourney, DALL·E, SDXL). LUÔN dùng skill này khi user muốn: tạo ảnh quảng cáo sản phẩm, tạo prompt cho AI vẽ ảnh sản phẩm, tạo creative ads image, tạo ảnh mỹ phẩm/thực phẩm/công nghệ cho Facebook/TikTok/Landing page, kết hợp ảnh người mẫu với sản phẩm, tạo before-after transformation image, tạo lifestyle product photo. Đầu vào có thể là: ảnh sản phẩm, ảnh người mẫu, text mô tả, hoặc file PDF công dụng sản phẩm. Đầu ra là prompt tiếng Anh chất lượng cao sẵn sàng copy vào ChatGPT Image / Midjourney.

# Product Image Prompt Generator — Ads-Focused

Biến thông tin sản phẩm thành prompt ảnh quảng cáo chuyển đổi cao.  
Nguyên tắc cốt lõi: Ads ≠ Artwork — Ưu tiên rõ ràng hơn sáng tạo. Sản phẩm phải nhìn thấy trong 2 giây. Cảm xúc \> Thẩm mỹ.  
---

## BƯỚC 1 — THU THẬP INPUT

### Input bắt buộc (hỏi nếu thiếu):

product\_name:       (Tên sản phẩm)  
product\_type:       (mỹ phẩm / thực phẩm / công nghệ / tài chính / thời trang / etc.)  
key\_benefit:        (Lợi ích chính — 1 câu)  
pain\_point:         (Nỗi đau khách hàng)  
target\_customer:    (Giới tính, độ tuổi, insight ngắn)  
platform:           (TikTok / Facebook / Landing page / Instagram)

### Input tuỳ chọn (nếu user cung cấp):

style\_preference:   (luxury / minimal / cinematic / 3D / real-life / vibrant)  
context\_usage:      (sáng / tối / văn phòng / ngoài trời / spa / gym / etc.)  
before\_after:       (yes / no)  
emotion:            (happy / confident / relieved / surprised / empowered)  
model\_image:        (user upload ảnh người mẫu)  
product\_image:      (user upload ảnh sản phẩm)

### Nếu user cung cấp file PDF hoặc text mô tả:

→ Trích xuất: tên sản phẩm, công dụng chính, thành phần nổi bật, đối tượng dùng, cam kết kết quả  
→ Dùng thông tin này để tự điền vào key\_benefit và pain\_point  
---

## BƯỚC 2 — XÁC ĐỊNH HOOK TYPE

IF before\_after \= yes  
  → Hook: TRANSFORMATION (trước-sau)

ELSE IF pain\_point mạnh/cụ thể  
  → Hook: PROBLEM-SOLUTION (vấn đề → giải pháp)

ELSE  
  → Hook: ASPIRATIONAL / LIFESTYLE (khát vọng / lối sống)  
---

## BƯỚC 3 — CHỌN VISUAL STYLE

| Product Type | Recommended Style | Lighting | Color Tone |
| ----- | ----- | ----- | ----- |
| Mỹ phẩm / skincare | Clean, soft, skin-focus | Soft diffused light | Warm white / rose / beige |
| Thực phẩm / TPBVSK | Vibrant, fresh, macro | Natural daylight | Warm saturated |
| Công nghệ / app | Dark, futuristic | Neon / rim light | Cool blue / purple / black |
| Tài chính / bảo hiểm | Real-life, emotional | Warm indoor | Neutral / gold |
| Thời trang / lifestyle | Editorial, bold | Studio or golden hour | On-brand palette |
| Y tế / dược phẩm | Clean, clinical, trust | Bright white | White / green / blue |

## BƯỚC 4 — COMPOSITION RULES (áp dụng mọi prompt)

* Rule of thirds — subject lệch trái hoặc phải, không chính giữa  
* Focal point rõ: sản phẩm HOẶC khuôn mặt khách hàng  
* Depth: foreground \+ subject \+ background (không flat)  
* Không cluttered — tối đa 3 yếu tố chính trong frame  
* Sản phẩm phải visible, không bị che, không bị mờ  
* Nếu có người mẫu: thể hiện đúng emotion được chọn

---

## BƯỚC 5 — EMOTION → VISUAL MAPPING

| Emotion | Lighting | Posture / Expression | Color Grade |
| ----- | ----- | ----- | ----- |
| Happy | Bright, warm | Smile, open posture | Warm golden |
| Confident | Sharp rim light | Strong, upright | Cool crisp |
| Relieved | Soft, diffused | Relaxed, eyes closed / gentle smile | Pastel soft |
| Surprised | Mixed light | Wide eyes, hand to face | Vibrant contrast |
| Empowered | Dramatic backlight | Power pose, chin up | Bold deep tones |
| Stressed (before) | Low key, shadow | Tense, frown | Desaturated / blue |

## BƯỚC 6 — PLATFORM OPTIMIZATION

| Platform | Aspect Ratio | Key Rules |
| ----- | ----- | ----- |
| TikTok / Reels | 9:16 vertical | Dynamic, eye-catching, text-safe top & bottom |
| Facebook Feed | 1:1 square | Bold subject, high contrast, message clear at small size |
| Facebook Story | 9:16 vertical | Full-bleed, centered subject |
| Landing Page Hero | 16:9 hoặc 3:2 | Clean, premium, minimal distraction |
| Instagram Feed | 1:1 hoặc 4:5 | Aesthetic, on-brand |

## PROMPT TEMPLATES

### Template A — STANDARD PRODUCT AD (không before-after)

A high-converting advertising photograph of \[TARGET\_CUSTOMER — age, gender, appearance\],   
featuring \[PRODUCT\_NAME\] prominently in frame.

Scene: \[CONTEXT\_USAGE — describe environment, time of day, setting\].  
Emotion: \[EMOTION\] — \[specific visual cue: posture, expression, micro-expression\].  
Visual hook: \[HOOK\_TYPE — aspirational / problem-solution\].

Product placement: \[PRODUCT\_NAME\] clearly visible, \[position: held / on surface / in focus foreground\].  
Lighting: \[LIGHTING\_TYPE based on style \+ emotion\].  
Color grading: \[TONE based on product type \+ style\_preference\].

Composition: rule of thirds, strong focal point on \[product / face\],   
shallow depth of field, foreground-subject-background depth.

Quality: ultra realistic, highly detailed skin texture, professional commercial photography,   
shot on 85mm lens, f/1.8 aperture, cinematic color grade.  
Aspect ratio: \[RATIO based on platform\].  
No text, no watermark, no logo overlay.  
---

### Template B — BEFORE / AFTER TRANSFORMATION

Split-frame commercial advertising image showing product transformation.

LEFT SIDE — Before:  
\[PAIN\_POINT visual state\]: \[describe negative condition — dull skin / bloated / tired / messy / etc.\].  
Lighting: low key, slightly desaturated, cool shadow.  
Expression: \[negative emotion — worried / tired / frustrated\].  
Background: muted, slightly blurred.

RIGHT SIDE — After:  
\[KEY\_BENEFIT visual state\]: \[describe positive result — glowing skin / energized / confident / clear / etc.\].  
Using / holding: \[PRODUCT\_NAME\] clearly visible.  
Lighting: bright, warm, radiant glow on \[skin / face / body\].  
Expression: \[positive emotion — confident / relieved / happy\].  
Background: clean, bright, airy.

Center divider: subtle line or natural transition.  
Quality: highly detailed, commercial advertising photography, ultra realistic,   
professional retouching, cinematic composition.  
Aspect ratio: \[RATIO\].  
No text overlay.  
---

### Template C — PRODUCT \+ MODEL INTEGRATION (khi có ảnh người mẫu upload)

Khi user cung cấp ảnh người mẫu, thêm đoạn sau vào Template A hoặc B:  
\[Sau khi mô tả scene và emotion\]

IMPORTANT: Use the provided model photo as reference for the person's appearance,   
face, and physical characteristics. Maintain their exact facial features, skin tone,   
hair, and body type. Only change: outfit if needed, environment/background,   
lighting conditions, and emotional expression to match \[EMOTION\].  
The model should appear natural, not artificially altered.  
---

### Template D — PRODUCT-ONLY / HERO SHOT (không có người mẫu)

A premium commercial product photograph of \[PRODUCT\_NAME\].

Style: \[STYLE — clean studio / lifestyle flat lay / dramatic dark / etc.\].  
Surface: \[material — marble / white acrylic / wooden / fabric / etc.\].  
Props: \[complementary props relevant to product — flowers / leaves / ingredients / etc.\].  
Lighting: \[LIGHTING — soft box / single source dramatic / ring light / natural window\].  
Reflections: \[subtle surface reflection / matte / glossy\].  
Color palette: \[2-3 colors that match brand\].

Composition: centered or rule of thirds,   
\[close-up texture detail / mid shot showing full product / wide lifestyle context\].  
Quality: ultra-detailed product photography, commercial grade,   
sharp focus on product label/texture, professional studio lighting.  
Aspect ratio: \[RATIO\].  
No people, no text overlays.  
---

## OUTPUT FORMAT

Trả về theo cấu trúc này mỗi khi generate:  
\#\# 🎯 HOOK STRATEGY  
Hook type: \[transformation / problem-solution / aspirational\]  
Lý do chọn: \[1-2 câu giải thích tại sao hook này phù hợp với pain point và platform\]

\#\# 📸 PROMPT (copy vào ChatGPT Image / Midjourney)  
\[Prompt tiếng Anh hoàn chỉnh, sẵn sàng copy\]

\#\# ❌ NEGATIVE PROMPT (nếu dùng Midjourney / SDXL)  
blurry, low quality, distorted face, extra limbs, watermark, text artifacts,   
overexposed, flat lighting, cartoon, illustration, painting style

\#\# 💡 WHY THIS WORKS  
\[2-3 câu giải thích tại sao concept này có khả năng chuyển đổi cao\]

\#\# 🔄 BIẾN THỂ GỢI Ý (tuỳ chọn)  
Variant 2: \[thay đổi 1 yếu tố — context / emotion / composition\]  
Variant 3: \[thay đổi platform hoặc style\]  
---

## NEGATIVE PROMPTS CHUẨN

Luôn thêm vào output nếu user dùng Midjourney / SDXL / ComfyUI:  
blurry, low resolution, distorted face, deformed hands, extra fingers,   
extra limbs, watermark, signature, text overlay, logo, banner,   
overexposed, flat lighting, bad anatomy, plastic skin,   
unrealistic proportions, cartoon, anime, illustration, painting,   
cluttered background, busy composition, low quality  
---

## QUY TẮC BẮT BUỘC

1. Sản phẩm phải nhìn thấy trong 2 giây — không để sản phẩm bị che, mờ, hoặc quá nhỏ  
2. Emotion trước Aesthetics — cảm xúc người dùng \> vẻ đẹp hình ảnh  
3. Rõ ràng hơn sáng tạo — quảng cáo cần clarity, không cần mystery  
4. Luôn viết prompt bằng tiếng Anh — AI image tools hoạt động tốt nhất với English  
5. Không thêm text trong ảnh — text sẽ do designer thêm sau, không nhờ AI render  
6. Một focal point duy nhất — không để viewer phân vân nhìn đâu

---

## VÍ DỤ THỰC TẾ

### Input:

product\_name: Serum Vitamin C Glow X10  
product\_type: mỹ phẩm / skincare  
key\_benefit: Da sáng đều màu sau 7 ngày  
pain\_point: Da xỉn màu, lỗ chân lông to, không đều màu  
target\_customer: Nữ 25-35, văn phòng, lo lão hoá sớm  
platform: Facebook  
style\_preference: clean, soft luxury  
emotion: confident  
before\_after: no

### Output:

\#\# 🎯 HOOK STRATEGY  
Hook type: Aspirational / Lifestyle  
Lý do: Khách đã biết vấn đề da xỉn, cần thấy kết quả họ SẼ đạt được —   
show confident woman với làn da sáng tạo aspirational pull mạnh hơn problem-focus.

\#\# 📸 PROMPT  
A high-converting advertising photograph of a confident Vietnamese woman,   
late 20s, professional appearance, wearing minimal makeup,   
holding Serum Vitamin C Glow X10 bottle elegantly near her glowing face.

Scene: Bright minimal office setting, morning light, clean white-beige interior.  
Emotion: Confident and radiant — slight smile, bright wide eyes,   
perfect posture, chin slightly lifted.  
Visual hook: Aspirational lifestyle — she has achieved the result.

Product placement: Serum bottle clearly visible in her hand,   
label facing camera, sharp focus.  
Lighting: Soft diffused natural light from left window,   
subtle warm fill light, skin-flattering glow on cheekbones.  
Color grading: Warm ivory, soft rose, clean white — luxury skincare palette.

Composition: rule of thirds, woman positioned left,   
product right-center, shallow depth of field,   
soft bokeh background, foreground-subject-background depth.

Quality: ultra realistic, highly detailed smooth glowing skin texture,   
professional commercial beauty photography,   
shot on 85mm lens, f/1.8, cinematic color grade.  
Aspect ratio: 1:1. No text, no watermark.

\#\# ❌ NEGATIVE PROMPT  
blurry, low quality, distorted face, extra limbs, watermark,   
text artifacts, plastic skin, overexposed, flat lighting

\#\# 💡 WHY THIS WORKS  
Khách hàng mục tiêu là phụ nữ văn phòng lo lão hoá — image này cho thấy   
"phiên bản họ muốn trở thành" với setting office quen thuộc, tạo aspirational   
connection. Sản phẩm visible \+ glow skin \= visual proof không cần lời giải thích.  
