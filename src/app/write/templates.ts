// 스튜던트 레코드 작성 규칙(먼데이 인포허브 「스튜던트 레코드 안내」)의 A·B·C 타입 양식.
// A. 신규 - 웰컴 썸네일 / B. 단계종강 - 웰던 썸네일 + 스크린샷 4장 / C. 코스종료 - 컴플리트 썸네일 + 수료증

export type TemplateKey = "A" | "B" | "C";

export const TEMPLATES: { key: TemplateKey; label: string; thumb: string }[] = [
  { key: "A", label: "A 신규 · 웰컴", thumb: "/record/welcome.jpg" },
  { key: "B", label: "B 단계종강 · 웰던", thumb: "/record/welldone.jpg" },
  { key: "C", label: "C 코스종료 · 컴플리트", thumb: "/record/complete.jpg" },
];

// 작성자가 채워야 할 자리. 등록 전에 남아 있으면 막는다.
export const PLACEHOLDER_ATTR = "data-tpl-ph";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const P = (text: string, size = 16, bold = false) =>
  `<p><span style="font-size:${size}px;">${bold ? `<strong>${text}</strong>` : text}</span></p>`;
const BR = `<p><br></p>`;
const IMG = (src: string) =>
  `<p><img src="${src}" style="max-width:100%;height:auto;display:block;margin:8px 0;"></p>`;
const SLOT = (text: string) =>
  `<p ${PLACEHOLDER_ATTR}="1" style="padding:14px;border:2px dashed #9db8f5;border-radius:8px;background:#f3f7ff;color:#3247e9;text-align:center;">${text}</p>`;
// 맺음 문구: 본문보다 한 단계 약하게. 화면에서 한 줄에 맞게 자동으로 더 줄어든다(page.html fitTagline).
const TAGLINE = `<p><span style="font-size:18px;">- 한 사람의 잠재력에 진심으로 몰입하는 곳, 어피니티 유니버스 -</span></p>`;
const FOOTER =
  `<p><br></p><hr>` +
  `<p style="text-align:center;line-height:1;"><br></p>` +
  `<p style="text-align:center;line-height:1;"><span style="font-size:16px;"><strong><span style="color:rgb(50,71,233);">Affinity Universe</span></strong></span></p>` +
  `<p style="text-align:center;line-height:1;"><span style="font-size:14px;">UNIVERSAL LEARNING PLATFORM</span></p>`;

export function buildTemplate(key: TemplateKey, rawName: string): { title: string; body: string; thumb: string } {
  const name = esc(rawName.trim() || "[이름]");
  const who = `${name} 님`;
  const thumb = TEMPLATES.find((t) => t.key === key)!.thumb;

  if (key === "A") {
    return {
      thumb,
      title: "어피니티 유니버스에 오신 것을 환영합니다!",
      body:
        IMG(thumb) +
        BR +
        P("안녕하세요! 한 사람의 잠재력에 진심으로 몰입하는 곳, 어피니티 유니버스입니다.", 16, true) +
        P(`${who}과 새로운 배움의 여정을 함께 시작하게 되어 진심으로 기쁘고 감사합니다.`) +
        P("본 게시판은 수강생분의 학습 과정을 투명하고 체계적으로 관리하는 개별 포트폴리오 공간입니다. 앞으로 다음과 같이 운영될 예정입니다.") +
        BR +
        P("진도 업데이트:", 16, true) +
        P("각 단계가 끝날 때마다 배움의 과정이 담긴 강의실 스냅샷이 업데이트 됩니다.") +
        P("차곡차곡 쌓이는 스냅샷을 통해 눈에 보이는 성장의 즐거움을 느껴보세요.") +
        BR +
        P("최종 수료 안내:", 16, true) +
        P("코스의 모든 과정을 성공적으로 마치면, 그간의 노력을 증명하는 공식 수료증이 이곳에 최종 업로드됩니다.") +
        P("저희 어피니티 유니버스는 수강생분들이 최선의 결과를 낼 수 있도록 세심하고 친절한 가이드로 보답하겠습니다.") +
        BR +
        P(`${who}의 멋진 시작을 진심으로 응원합니다!`) +
        FOOTER,
    };
  }

  if (key === "B") {
    return {
      thumb,
      title: "이번 단계 완료! 다음 성장을 향해 나아갑니다. 🚀",
      body:
        IMG(thumb) +
        SLOT("📷 위 「이미지 추가(여러 장)」로 1·3·6·10강 스크린샷 4장을 올리면 이 칸 자리에 들어갑니다") +
        BR +
        P(`한 뼘 더 성장한 ${who}은 이제 더 깊은 배움을 위해 다음 단계로 진입합니다. 새로운 변화를 맞이할 다음 여정도 정성을 다해 함께하겠습니다.`, 18) +
        TAGLINE +
        FOOTER,
    };
  }

  return {
    thumb,
    title: `축하합니다! ${rawName.trim() || "[이름]"} 님의 소중한 배움이 마침내 빛나는 결실을 맺었습니다.`,
    body:
      IMG(thumb) +
      SLOT("🎓 위 「이미지 추가(여러 장)」로 수료증 이미지를 올리면 이 칸 자리에 들어갑니다 (수료증 만들기: https://affinityuniverse.github.io/certificate/)") +
      BR +
      P(`첫 발을 내디뎠던 날부터 오늘 수료증을 받기까지, ${who}이 보여준 열정과 성실함을 곁에서 지켜볼 수 있어 어피니티 유니버스도 참 행복했습니다.`, 18) +
      P(`포기하지 않고 끝까지 완주해낸 ${who}의 멋진 도전을 칭찬하며, 정성껏 준비한 수료증을 이곳에 남겨둡니다. 이 수료증이 앞으로 ${who}이 나아갈 길에 든든한 자신감이 되길 바랍니다. 💖`, 18) +
      TAGLINE +
      FOOTER,
  };
}
