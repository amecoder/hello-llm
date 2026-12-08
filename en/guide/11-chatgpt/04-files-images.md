# Chapter 4. Files, Photos, and Creating Images — Show It, Ask It to Draw

<Badge type="info" text="Optional" /> Read this when you need it. You can skip it and still follow the later chapters.

> **One-line summary**: If something is hard to explain in words, **upload a photo or file** to show it. If you need a picture, **ask ChatGPT to make one**.
> Uploaded files are collected in Library (라이브러리) so you can use them again. On the Free plan, you can only upload a few files per day.

Screenshots are from the web app (Plus plan) as of October 2026. Menu locations may look slightly different on the Free plan or mobile app.

## Uploading Photos and Files

Click the + button on the left side of the message box and choose Add photos & files (사진 및 파일 추가). Then pick a file from your computer.[^files]
Once the file appears above the message box, type what you want to do with it and send your message.

![Screen showing the expanded + menu in the message box. Look at "Add photos & files — Upload from computer" at the top, followed by "Add from library", "Create image", and "Sketch" below it](../../../guide/11-chatgpt/assets/shot-02-plus-menu-marked.png)

Chat titles and the account name in this screenshot were replaced with examples. In this chapter, we use ① the + button, ② Add photos & files, ③ Add from library (라이브러리에서 가져오기), ④ Create image (이미지 생성), and ⑧ Sketch (스케치). The rest, ⑤–⑦ (web search, Work, deep research), are covered in other chapters ([Chapter 2](02-screen-tour.md#the-input-box-and-the-menu)).

### Files You Can Upload

Here is what you can upload.[^files][^video]

| Type | Examples |
|---|---|
| Photos & images | Receipt photos, screenshots, photos of handwritten notes |
| Documents | PDF, Word (DOCX), text (TXT) |
| Spreadsheets | Excel (XLSX, XLS), CSV |
| Presentations | PowerPoint (PPTX) |
| Audio (paid plans only) | WAV, MP3, M4A audio recordings |

You cannot upload Google Docs (`.gdoc`) directly. Download the file from Google Docs as a PDF or Word file first, then upload it.[^files]
When you upload a PDF directly to a chat, ChatGPT reads not only the text but also **the pictures and charts inside it**.[^files]

### Write What You Want Along With It

Instead of just uploading a file and saying "Look at this," write what you want along with it. You will get a much better answer.

```
The attached PDF is my apartment maintenance bill.
Find the three items that went up the most compared to last month and show them in a table. Write one line for each on why it might have gone up.
Mark anything uncertain as "Guess".
```

Summarizing is not the only thing you can do with files. Try uploading a well-written past document as a **model**, and ask ChatGPT to rewrite your draft using the same structure and tone. You can also upload both an original document and your summary to find **facts that differ or details missing from the original**.[^academy-content]
```
The first file is the official notice (original), and the second file is my summary.
Find all facts or numbers in my summary that differ from the original, and anything that is not in the original.
```

::: details What the reply looks like (example — click to expand) (click to expand)
This is an example created for this guide. Actual replies vary by service and situation.

> Comparing it with the original, there are three differences.
>
> | My summary | Original | Difference |
> |---|---|---|
> | "Deadline: Month ○, Day ○" | "Deadline: Month ○, Day △" | Different deadline date |
> | "Fee: ○○ won" | (Not in original) | Content not in original |
> | "Anyone can apply" | "Only ○○ residents can apply" | Different eligibility |
>
> The rest matches the original.

**Check if you got a good answer**: Did it find all the facts and numbers that differ from the original? Did it separately mark content that is not in the original? Compare the places it pointed out against the actual original file once yourself.

:::

### When Uploading Photos

For a photo, you can write like this.

```
The attached photo is the inside of my fridge. Recommend two dinner dishes I can make in 30 minutes using only the ingredients you see.
```

> Before uploading files with personal information—like ID cards, contracts, or medical records—cover or remove those parts first. We covered the basic rules in [Part 1, Chapter 9](../00-common/09-safety.md).

Keep these points in mind when uploading photos.[^image-faq]

- **Korean text in photos may be misread.** Non-Latin scripts like Korean or Japanese are read less accurately than English. Take the photo so the text looks large, and double-check numbers against the original.
- **Do not use it to read medical scans like CT scans or X-rays.** It is not built for that purpose.
- If there is a specific part you want to show, **draw a circle around it** in a photo editing app before uploading. That helps ChatGPT focus on that spot.

<Quiz id="ch104-upload" />

## How Much You Can Upload — Limits by Plan

Files have size and count limits. On the Free plan, the first limit you will bump into is **3 files per day**. If you need to ask about several files, upload the most important ones first.
If you have several photos, stitching them into a single image before uploading is one workaround. That saves your daily upload count.

You will rarely hit the other limits. Check the table below only when your files are very large or numerous.

A **token** in the table is a small piece of text that AI breaks words into when reading. Two million tokens is a huge amount of text. Everyday work documents rarely hit this limit.

Here are the numbers from the official help center.[^files]

| Limit | Value |
|---|---|
| Single file size (documents & presentations) | Up to 512 MB |
| Text length in a single document | Up to 2 million tokens |
| Spreadsheet files (CSV, etc.) | About 50 MB (depends on content) |
| Single photo | Up to 20 MB |
| Number of uploads | Up to 80 every 3 hours (may be lower during busy times) |
| **Free plan** | **Up to 3 per day** |
| Total storage for your account | Up to 25 GB |
| Audio files | **Paid plans only** |

Limit numbers change often, so treat the values above as current as of the checked date.

<Quiz id="ch104-limits" />

## Library — Where Your Uploaded Files Are Kept

Files you upload and files ChatGPT creates are **automatically saved** in one place. What that place is called depends on your plan.[^library]

- **Free · Go**: Library (라이브러리) on the side menu
- **Plus · Pro**: Space (스페이스) on the side menu. It is the new name that replaces Library
- **Company plans**: Space if you see it, otherwise Library

They do the same job. In this section, we call both of them "Library."

If you want to reuse a file you uploaded earlier, click the + button → Add from library (라이브러리에서 가져오기). This menu name stays the same on accounts that switched to Space.[^screen-space] You do not need to upload the file again.[^library-add]

![The "Space (스페이스)" screen. Red numbers mark ① "Space (스페이스)" in the icon column on the left, ② "All (전체)," "My items (내 항목)," and "Shared with me (공유받은 항목)," ③ the "Recommended (추천)," "Pages (페이지)," "Slides (슬라이드)," "Sheets (시트)," "Images (이미지)," and "Sites" tabs, and ④ the "Recent (최근)" file list](../../../guide/11-chatgpt/assets/shot-space-marked.png)

*This is the Plus plan web screen (2026-12-08). File names have been replaced with examples on screen only, and file content previews have been removed.*[^screen-space]

- ① "Space (스페이스)" — Opens this screen
- ② "All," "My items," "Shared with me" — Files you uploaded are in "My items," and things others shared with you are in "Shared with me"
- ③ Type tabs — Show files by type, such as pages, slides, sheets, and images
- ④ "Recent (최근)" — Files you used recently

Deleted files go to "Trash (휴지통)" at the very bottom on the left.[^screen-space]

Here are a few things to know.

- **Deleting a chat does not delete its files from Library.** To remove a file, delete it separately inside Library.[^delete][^library-restore]
- **Deleting a file from Library also removes it from any project that uses it.**[^library] Check first whether a project uses the file as reference material.
- Files uploaded in **Temporary Chat** ([Chapter 3](03-chats.md)) are not saved to Library.[^library]
- **Download links inside a chat expire quickly.** Download files created by ChatGPT right away. If an English message like "Download failed" appears, the link may have expired. In that case, ask ChatGPT to make the file again.[^errors]

::: details Library storage by plan (click to expand)
How much you can store in Library depends on your plan.[^library]

| Plan | Library storage |
|---|---|
| Free | 512 MB |
| Go | 4 GB |
| Plus · Business | 20 GB |
| Pro | 100 GB |
:::

::: details What else you can do in Space (click to expand)
Space replaces Library, while Projects stay as they are.[^space] In Space, besides files, you can also create **pages** (editable documents) to work on together with other people. Use the "Create (생성)" button at the top right to make one.[^space][^screen-space]
When you share a page, choose view, comment, or edit for each person under "Share (공유)."[^space] Anyone who can view a page can read the personal details you write in it, so do not put private information there.[^space]
:::

<Quiz id="ch104-library" />

## Creating Images

ChatGPT can create pictures as well as text. Click the + button → Create image, or click the home screen suggestion "Create an image or sticker" (이미지나 스티커 만들어줘). Then describe the picture you want. Create image is turned off in Temporary Chat, so use a regular chat ([Chapter 3](03-chats.md)).

![Screen showing a side-dish shop illustration made with "Create image". The prompt sent is at the top right, and the watercolor picture with an "Edit" button above it is below](../../../guide/11-chatgpt/assets/shot-25-image-gen.png)

*This screen shows what happened when we sent the example prompt below without the last "Text" line. Because we did not specify the wording, it wrote "Our Neighborhood Side-Dish Shop" (우리동네 반찬가게) on the sign on its own. We deleted the chat and image after taking the screenshot.*[^screen-image]

When asking for a picture, the same prompt rules you learned in Part 1 apply ([Part 1, Chapter 4](../00-common/04-prompt-basics.md)). Try including the four things below. The result will get much closer to what you have in mind.

| What to include | Example |
|---|---|
| Subject | A smiling grandmother standing in front of a side-dish shop |
| Style & mood | Warm watercolor, children's storybook style |
| Layout | Square, person in the center, simple background |
| Text | "Today's Side Dishes" at the top |

```
Create a promotional illustration for a neighborhood side-dish shop.
- Subject: A smiling grandmother holding a plate of side dishes in front of the shop
- Style: Warm watercolor, children's storybook illustration style
- Layout: Square, grandmother in the center, keep the background simple
- Text: "Today's Side Dishes" in large letters at the top
```

It is fine if you do not like the first picture. Just like when editing text, **point out only what you want to change** and ask again. You can say something like, "Change the background to night and keep everything else the same" ([Part 1, Chapter 6](../00-common/06-conversation.md)).

### Using Reference Photos

When a look is hard to describe in words, upload a **reference photo** along with your request. Attach a photo using Add photos & files, and tell ChatGPT what to copy from it.

```
The attached photo is our shop sign. Keeping the colors and lettering style of this sign,
create a Chuseok holiday closure notice poster. Closed: October 5–7.
```

The Settings → Personalization (개인 맞춤 설정) screen also has Reference photo (참고 사진) and Full-body reference photo (전신 참고 사진). This guide does not cover these two items separately. When making a picture, uploading a reference photo straight into the chat as shown above is enough.

For the rights to AI-generated images and what to watch out for when uploading other people's photos or artwork, check [Part 1, Chapter 9](../00-common/09-safety.md).[^faq]

<Quiz id="ch104-image" />

## Sketch — Draw It Yourself to Show What You Mean

The + button → Sketch feature lets you **draw directly on the screen and attach it as an image**. The on-screen description says "Draw a picture to attach as an image" (그림을 그려 이미지로 첨부하세요).

![Screen of the "Sketch Editor". Selection, pen, text, shape, and eraser tools are at the top; color choices and a blue confirm button are at the bottom; three boxes are drawn with the pen](../../../guide/11-chatgpt/assets/shot-26-sketch.png)

*We closed the editor without attaching the drawing. When you close it, it asks once more: "Discard changes?" (변경 사항을 삭제할까요?).*[^screen-sketch]

You do not need to draw well. Just roughly sketch a **layout or shape** that is hard to explain in words.
For example, draw a flyer layout using boxes and arrows, attach it, and ask like this.

```
The attached sketch is a flyer layout. I want the shop name in the big box at the top, a photo of our signature dish in the circle in the middle,
and prices in the three small boxes at the bottom. Create a flyer image following this layout.
```

<Quiz id="ch104-sketch" />

## Watch More on Video

This is an official intro video made by the company. The screens and feature names may differ from what is described in this chapter.

> The video below is in **English**. If you want subtitles in another language, click Settings (the gear icon) on the YouTube video → Subtitles/CC → **Auto-translate** and pick your language. The video plays right inside this page.

**[Introducing ChatGPT Images 2.5](https://www.youtube.com/watch?v=6l7ble9P74o)** · OpenAI · For those who want a quick look at faster, sharper image generation (September 2026, 1 min)

<YouTube id="6l7ble9P74o" title="Introducing ChatGPT Images 2.5" />

## Try It Yourself

1. Take a photo of a receipt or note at home with your phone, move it to your computer, upload it with Add photos & files, and ask: "Organize what is written here into a table" (cover any names or card numbers first).
2. Open Library on the side menu and check that the photo you just uploaded is saved there.
3. Use Create image to make the side-dish shop illustration above, then revise it once by saying: "Change the background to feel like spring and keep everything else the same."
4. Use Sketch to draw three boxes, attach the drawing, and ask: "Make a birthday invitation using this layout."

**Ongoing task** ([Preparing a Book Club](../00-common/practice-kit.md)): Upload the sample file minutes-last-meeting.txt using Add photos & files and send: "Divide this into a table of Decisions Made, Action Items, and Undecided Items. For Action Items, include the person in charge and the due date, and write 'TBD' if there is no due date." Check the reply against the meeting minutes to see if all three action items came out.

## Summary

- Click the + button → Add photos & files to upload photos, documents, spreadsheets, and presentations. Audio files require a paid plan.
- Do not just upload a file—write what you want to do with it.
- The Free plan allows up to 3 file uploads per day. Photos can be up to 20 MB, and documents up to 512 MB.
- Korean text and numbers in photos may be misread, so double-check them against the original.
- Uploaded files are saved automatically in Library (being replaced by "Space") and remain there even if you delete the chat.
- In Create image, ask for a picture by including the subject, style, layout, and text. You can also show what you want using a reference photo or Sketch.

## Glossary

| Term | One-line meaning |
|---|---|
| Upload | Sending a file from your device to a service |
| Token | A small piece of text that AI breaks words into when reading |
| MB · GB | Units of file size. 1 GB is about 1,000 MB |
| Library | The place where files you uploaded or created are kept together |
| Image Generation | A feature where AI draws a picture from your written description |
| Reference Image | A sample photo for the AI to follow when making a picture |
| Sketch | A quick, rough drawing you make yourself |
| Space | A workspace for files and pages that replaces Library |
| C2PA | An international standard tag that records how a photo or image was made |

<ChapterDone :chapter="104" />

Next chapter: [Chapter 5. Memory and Personalization](05-memory.md)

[^files]: OpenAI Help Center, "Uploading files and audio to ChatGPT". "Select + in the prompt area, then Add photos & files." / "You can't upload a .gdoc file directly." / "maximum size of 512 MB per file" / "capped at 2 million tokens per file" / "size limit of approximately 50 MB" / "Images have a limit of 20 MB per image." / "Free users are limited to 3 file uploads per day." / "capped at 25 GB per user" / "Audio uploads are not available on the Free plan at this time." / "ChatGPT can analyze both text and images in PDFs". https://help.openai.com/en/articles/8555545 (checked on 2026-10-23)
[^library]: OpenAI Help Center, "Using Library to manage files in ChatGPT". "On eligible ChatGPT Plus and Pro accounts, Space replaces Library." / "Select Add from library." / Plan table "| Free | Up to 512 MB |" / "Deleting a file from Library also removes it from projects that use it." / "OpenAI schedules deleted files for permanent deletion from its systems within 30 days." / "ChatGPT doesn't save your uploads to Library or Space." https://help.openai.com/en/articles/20001052 (checked on 2026-10-23; Space, storage, and project details checked on 2026-12-08)
[^image-faq]: OpenAI Help Center, "ChatGPT Image Inputs FAQ". "The model does not perform as well handling images with text of non-Latin alphabets, such as Japanese or Korean." / "The model is not suitable for interpreting specialized medical images like CT scans" / "consider using a photo edit markup tool on your image before uploading." / "ChatGPT can accept video files as attachments through supported upload methods, including on Free plans." / "It may not analyze the entire video or accurately interpret its audio." https://help.openai.com/en/articles/8400551 (checked on 2026-10-24)
[^errors]: OpenAI Help Center, "Troubleshooting ChatGPT Error Messages". "Ensure that the file is recently generated, files generated by ChatGPT expire quickly". https://help.openai.com/en/articles/7996703 (checked on 2026-10-24)
[^space]: OpenAI Help Center, "ChatGPT Space: sharing, data, and controls". "It replaces Library, while your Projects stay as they are." / "Pages are editable documents that you can organize inside other pages and work on with other people." / Sharing permissions "view, comment on, or edit" / Personal context written on a page: "people who can view the page can read it." https://help.openai.com/en/articles/20001544 (checked on 2026-10-24; sharing details checked on 2026-12-08)
[^faq]: Pictures made by ChatGPT include **C2PA** (an international standard tag that records how an image was made). You cannot see it on the picture, as it is saved inside the image file itself. Source: OpenAI Help Center, "What is ChatGPT: FAQ". "ChatGPT images include C2PA provenance metadata." https://help.openai.com/en/articles/12677804 (checked on 2026-10-24)
[^video]: You can also attach videos. This works on the Free plan too. However, availability depends on your device and how you upload. Also, ChatGPT might not understand the entire video or its audio. The source is "ChatGPT Image Inputs FAQ" below.
[^library-restore]: If "Trash (휴지통)" is available, you can restore deleted files for up to 30 days after deleting them. They are scheduled to be permanently deleted within 30 days. The original help text is "If **Trash** is available, you can restore a file for up to 30 days after you delete it." and the source is "Using Library to manage files in ChatGPT" (checked on 2026-12-08).
[^library-add]: The help center says that if the menu shows "Recent files" first, choose "Add from library" inside it. Original text: "If you see **Recent files** instead, select **Recent files > Add from library**." https://help.openai.com/en/articles/20001052 (checked on 2026-12-08)
[^screen-space]: Verified directly on the ChatGPT web screen (Plus plan, Korean UI). `chatgpt.com/library` redirects to `chatgpt.com/space` / On the left: "Create (생성)," "All (전체)," "My items (내 항목)," "Shared with me (공유받은 항목)," "Spaces (스페이스)" (make a new space), "Recent (최근)," and "Trash (휴지통)" / In the main area: a "Create (생성)" button and the "Recommended (추천)," "Pages (페이지)," "Slides (슬라이드)," "Sheets (시트)," "Images (이미지)," and "Sites" tabs / "Add from library (라이브러리에서 가져오기)" in the message box + menu keeps its name (checked on 2026-12-08)
[^delete]: OpenAI Help Center, "Deleting and archiving chats in ChatGPT". "Deleting a chat does not delete files saved separately in Library." https://help.openai.com/en/articles/8809935 (checked on 2026-10-23)
[^academy-content]: OpenAI Academy course content (login and registration required). AI Foundations: "Use this template as a model. Rewrite my draft so it follows the same structure and tone." Applied AI Foundations: "Verify" "Check whether a draft is supported by the source" (checked on 2026-10-26)
[^screen-sketch]: Verified directly by opening Sketch Editor (스케치 편집기) via + menu → Sketch and checking the confirmation dialog when closing ("Continue editing" (계속 편집하기) / "Discard changes" (변경 사항 삭제)) (checked on 2026-10-28, Plus account web app)
[^screen-image]: Verified directly by sending the example prompt in this section (excluding the "Text" line) via + menu → Create image. An Edit (편집) button and a share button appeared above the image. Even after deleting the chat, the picture remained under Images (이미지) in Library, so we deleted it separately (checked on 2026-10-28, Plus account web app)
