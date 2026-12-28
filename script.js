
const STORAGE_KEY = "myDataSearch";
const MEMO_STORAGE_KEY = "myMemoPads";

const PHOTO_DB_NAME = "happyTalkMemoDB";
const PHOTO_STORE_NAME = "photos";
const PHOTO_KEY = "memo2Photo";

// 3번 기본 내용
const DEFAULT_MEMO3 = `☑️ 상담 내용 정리 ☑️

🟦 [유지] 추천

- A 보험

🟩 [조정 후 유지] 추천 메모 남기기

- C 보험

🟥 [해지] 추천

- E 보험


☑️ 보완이 필요한 보장 ☑️

🔽 실손보험(갱신형)

🔽 종합보험 (청년보험)

1. 진단비 (암 5천 + 뇌혈관질환 2천 + 허혈성 심장질환 2천 + 확대심장 1천)

2. 수술비 (질병/상해 + 1~5종 + 뇌, 심장 수술비)

3. 3대 주요치료비 (암 / 2대(순환계) 주요치료비)

4. 일상생활 배상책임

🔽 운전자, 치아, 간병보험

※ 기존 보험의 해지(및 조정)는 보완 이후 진행하시길 권장해 드립니다.`;

// 4번 기본 내용
const DEFAULT_MEMO4 = `📌 안내드린 내용 정리드립니다!
━━━━━━━━━━━━━━
⚠️ 현재 상황 및 문제점

✔️ 보험금 지급이 까다로운 CI 보장!
✔️ 평생 납입하는 갱신형 보장!
✔️ 만기(보장기간)가 짧은 보험!
✔️ 보장 대비 과도한 보험료 부담!
✔️ 3대 진단비, 수술비, 주요치료비 부재&부족!
━━━━━━━━━━━━━━
❗ 꼭 확인해주세요

✔ 청년보험: 젊을 때 가입하면 더 저렴하게 준비 가능
✔ 건강고지 할인형 보험: 건강상태에 따라 보험료 할인
위 조건으로 비교견적 받아보시면 보험료 부담을 줄이실 수 있어요.

바로 안내드려볼까요? 😊`;

// HTML 요소 연결
const searchInput = document.querySelector("#searchInput");
const titleInput = document.querySelector("#titleInput");
const contentInput = document.querySelector("#contentInput");

const saveButton = document.querySelector("#saveButton");
const cancelButton = document.querySelector("#cancelButton");
const closeModalButton = document.querySelector("#closeModalButton");

const dataList = document.querySelector("#dataList");
const titleList = document.querySelector("#titleList");

const registerModal = document.querySelector("#registerModal");
const modalTitle = document.querySelector("#modalTitle");

const photoArea = document.querySelector("#memo2Photo");
const photoImage = document.querySelector("#memo2Image");
const photoPlaceholder = document.querySelector("#photoPlaceholder");

const resetAllMemosButton = document.querySelector("#resetAllMemosButton");

// 사진 미리보기 팝업 요소
const photoPreviewModal = document.querySelector("#photoPreviewModal");
const photoPreviewImage = document.querySelector("#photoPreviewImage");
const closePhotoPreview = document.querySelector("#closePhotoPreview");

// 반응형 화면 확인
function isMobileView() {
  return window.matchMedia("(max-width: 700px)").matches;
}

// 전체 자료
const sampleData = [
  {
    id: "final-summary",
    title: "최종정리하겠습니다 ( 청년 / 실손 / 운전자 확인!!)",
    content: `☑️ 상담 내용 정리 ☑️

🟦 [유지] 추천

- A 보험

🟩 [조정 후 유지] 추천 메모 남기기

- C 보험

🟥 [해지] 추천

- E 보험


☑️ 보완이 필요한 보장 ☑️

🔽 실손보험(갱신형)

🔽 종합보험 (청년보험)

1. 진단비 (암 5천 + 뇌혈관질환 2천 + 허혈성 심장질환 2천 + 확대심장 1천)

2. 수술비 (질병/상해 + 1~5종 + 뇌, 심장 수술비)

3. 3대 주요치료비 (암 / 2대(순환계) 주요치료비)

4. 일상생활 배상책임

🔽 운전자, 치아, 간병보험

※ 기존 보험의 해지(및 조정)는 보완 이후 진행하시길 권장해 드립니다.`
  },
  {
    id: "first-consult-final",
    title: "1차 상담 최종정리",
    content: `📌 안내드린 내용 정리드립니다!
━━━━━━━━━━━━━━
⚠️ 현재 상황 및 문제점

✔️ 보험금 지급이 까다로운 CI 보장!
✔️ 평생 납입하는 갱신형 보장!
✔️ 만기(보장기간)가 짧은 보험!
✔️ 보장 대비 과도한 보험료 부담!
✔️ 3대 진단비, 수술비, 주요치료비 부재&부족!
━━━━━━━━━━━━━━
❗ 꼭 확인해주세요

✔ 청년보험: 젊을 때 가입하면 더 저렴하게 준비 가능
✔ 건강고지 할인형 보험: 건강상태에 따라 보험료 할인
위 조건으로 비교견적 받아보시면 보험료 부담을 줄이실 수 있어요.

바로 안내드려볼까요? 😊`
  },
  {
    id: "material-5",
    title: "실손",
    content: `실손은 고객님께서 지출하신 병원비에서 본인부담분을 제외하고 돌려받는 가장 넓은 범위를 보장하는 보장입니다.
전 보험사 갱신형인 점 인지해주시고 꼭 유지 부탁드립니다.`
  },
  {
    id: "test-1",
    title: "CI보장",
    content: `해당 보험은 건강 목적으로 가입하신 종합보험입니다.
주요 보장으로는 각종 진단비, 수술비 등으로 준비해주셨는데요,
다만 아쉽게도 해당 보험은 CI보장으로 준비하셨습니다.

CI보장은
1. 중대한 질병 시 최초 1회 지급된다는 점
2. 약관상 중대한 요건에 해당하기가 어려워 보험금 지급이 매우 까다롭다는 점
3. 뇌혈관, 허혈성 같은 범위가 넓은 진단으로 각각 준비가 필요하다는 점으로 인하여
건강보장의 기능을 하기가 어렵습니다.
해당 보험은 건강 목적에 맞지 않아 해지 추천 드립니다.`
  },
  {
    id: "test-2",
    title: "GI보험",
    content: `GI보험은
1. 사망보험금의 일부를 선지급하는 보험으로 진단 시 최초 1회 지급 후 소멸된다는 점
2. 뇌혈관, 허혈성 같은 범위가 넓은 진단으로 각각 준비가 필요하다는 점으로 인하여
건강보장의 기능을 하기가 어렵습니다.`
  },
  {
    id: "test-3",
    title: "갱신형 보장",
    content: `갱신형 보장은
1. 보장을 받기 위해 평생 보험료를 납입하셔야 한다는 점
2. 추후 퇴직 시나 노년기에 인상된 보험료로 인해 유지가 어렵다는 점으로
비갱신형으로 우선 준비하시는 것을 추천 드립니다.`
  },
  {
    id: "material-12",
    title: "운전자보험",
    content: `해당 상품은 운전자 보험입니다.
운전자 보험은 자동차보험에서 보장하지 않는 형사적, 행정적 책임을 보장합니다.
주요 보장으로는 자동차사고처리지원금, 변호사선임비용, 벌금이 있습니다.
고객님께서도 이 세 가지 특약 잘 준비해주셨는데요,
아쉽게도 고객님께서 가지고 계신 운전자 보험의 경우 최신 도로교통법의 적용이 불가합니다.
1. 교통사고 처리지원금 한도 낮음🔻
2. 변호사선임비용을 경찰조사단계 이용 ❌
3. 비탑승 중 사고 보장 ❌
4. 민식이법 적용 ❌
하여 해지 후 새로 가입하시는 걸 추천해 드립니다.
단, 상해 관련 담보는 종합보험으로 구성하심이 장기적 유지에 더 유리합니다.`
  },
  {
    id: "material-10",
    title: "유병자보험",
    content: `고객님 아쉽게도 유병자 보험으로 준비해 주셨기 때문에
고객님께서 가입 당시 표준체로 가입이 가능하셨을 수도 있고,
지금 현재는 할인된 유형의 유병자 보험으로도 가입하실 수 있기에
해당 보험은 해지를 가정하고 새롭게 비교 견적 받아 보세요.
(단, 암주요치료비 비례형의 경우 현재 가입 불가능한 상품인 점 참고해주세요.)`
  },
  {
    id: "material-11",
    title: "건강고지 할인형",
    content: `단, 고객님께서 건강하시다면 더 저렴한 보험료로 가입 가능하신지 보장분석 받아보시겠어요?`
  },
  {
    id: "material-15",
    title: "알종신(유병자 포함)",
    content: `위 보험은 사망 목적으로 가입한 종신보험으로
사망을 목적으로 준비하신 게 맞으시다면 유지 추천 드립니다.`
  },
  {
    id: "material-13",
    title: "치아",
    content: `해당 보험은 고가의 치아치료를 보장받기 위해 준비하신 치아보험인데요,
주요 보장으로는 보존 / 보철 치료 각 20만 원으로,
보존치료란 최대한 치아를 살려가는 치료를 말하며, 대표적으로는 크라운이 있습니다.
보철치료란 영구치를 제거하여 치료하는 것을 말하며, 대표적으로는 임플란트가 있습니다.
현재 고객님의 보험은 이미 감액기간(보존 1년 / 보철 2년)이 지났기 때문에
주요 보장 대비 보험료가 과다하여 치과 치료받으실 것 모두 받으신 이후
더 이상 필요 없다 판단되시면 해당 보험은 해지 추천드립니다.`
  },
  {
    id: "material-14",
    title: "납입완료 보험(생보)",
    content: `이미 납입을 완료하셨네요.
너무 축하드리구요!
추가 보험료 납입 없이도 보장받길 원하신다면 유지 추천드립니다.
단, 환급금은 추가 보험료의 재원으로 사용 가능하신 점 꼭 참고해주세요!`
  },
    {
    id: "add-1",
    title: "납입완료 보험(손보)",
    content: `이미 납입을 완료하셨네요.
너무 축하드리구요!
추가 보험료 납입 없이도 보장받길 원하신다면 유지 추천드립니다.`
  },
  {
    id: "material-9",
    title: "80세 만기 / 90세 만기",
    content: `다만, 80세 만기로 보장기간이 짧아 100세 만기로 준비하시는 것을 추천해 드립니다.`
  },
  {
    id: "material-16",
    title: "30년납",
    content: `해당 보험은 30년납으로, 총 보험료를 더 많이 납부하셔야 한다는 점 참고 부탁 드리며
20년납으로 보완하시는 것을 추천 드립니다.`
  },
  {
    id: "material-4",
    title: "갱신형 + 실손 있을경우",
    content: `실손 특약을 제외한 갱신형 특약 조정 후`
  },
  {
    id: "material-6",
    title: "실손 없을 때",
    content: `고객님 현재 실손이 없으신 걸로 보여지시는데 실손이 없으신 게 맞으실까요?
실손의료비 보장은 고객님께서 지출하신 병원비에서 본인부담금을 제외하고 돌려받는,
가장 넓은 범위를 보장하는 중요한 보험입니다.
반드시 우선적으로 준비하셔야 합니다.`
  },
  {
    id: "material-7",
    title: "실손(상해의료비)",
    content: `상해의료비는 자동차, 산재보험과 중복으로 보장받을 수 있는 중요한 특약으로
발생한 의료비의 50%를 추가로 받을 수 있어 아주 잘 가입하셨습니다!.`
  },
  {
    id: "material-8",
    title: "실손 중복 (한도 확인)",
    content: `중복가입되어 있는 것을 알고 계신지 한 번 언급해주기
중복가입 여부와 보장 한도를 확인하기`
  },
  {
    id: "material-17",
    title: "심장 코드 / 뇌혈관 코드",
    content: `확대심장 I47~50 | 허혈성 I20~25 | 급성심근경색 I21, 22, 23 | 협심증 I20
뇌혈관 I60~69 | 뇌졸중 I60~63,65~66 | 뇌출혈 I60~62 | 뇌경색 I63`
  }
];

// 기본 자료인지 확인
function isSampleItem(item) {
  return sampleData.some(sample => sample.id === item.id);
}

// 빈 줄과 줄바꿈 유지
function cleanContent(text) {
  return String(text)
    .split(/\r?\n/)
    .map(line => line.trim())
    .join("\n")
    .trim();
}

// 최종정리 자료인지 확인
function isFinalSummary(item) {
  return item.id === "final-summary" ||
    item.title === "최종정리하겠습니다 ( 청년 / 실손 / 운전자 확인!!)";
}

// 자료 불러오기
let data = [];

try {
  const savedData = localStorage.getItem(STORAGE_KEY);

  if (savedData) {
    data = JSON.parse(savedData);

    if (!Array.isArray(data)) {
      data = [...sampleData];
    }
  } else {
    data = [...sampleData];
  }

  sampleData.forEach(newItem => {
    const existingItem = data.find(
      item =>
        item.id === newItem.id ||
        item.title === newItem.title ||
        (
          newItem.id === "test-3" &&
          item.title === "갱신형 특약"
        )
    );

    if (existingItem) {
      existingItem.title = newItem.title;
      existingItem.content = newItem.content;
      existingItem.id = newItem.id;
    } else {
      data.push({ ...newItem });
    }
  });

  data = data.map(item => ({
    ...item,
    content: cleanContent(item.content || "")
  }));

  const sampleIds = sampleData.map(item => item.id);

  const orderedSampleData = sampleData.map(sample => {
    return data.find(item => item.id === sample.id);
  }).filter(Boolean);

  const customData = data.filter(item => !sampleIds.includes(item.id));

  data = [...orderedSampleData, ...customData];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

} catch (error) {
  data = sampleData.map(item => ({
    ...item,
    content: cleanContent(item.content)
  }));

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// IndexedDB 열기
function openPhotoDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(PHOTO_DB_NAME, 1);

    request.onupgradeneeded = event => {
      const db = event.target.result;

      if (!db.objectStoreNames.contains(PHOTO_STORE_NAME)) {
        db.createObjectStore(PHOTO_STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// 사진 저장
async function savePhoto(dataUrl) {
  const db = await openPhotoDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(PHOTO_STORE_NAME, "readwrite");
    const store = transaction.objectStore(PHOTO_STORE_NAME);

    store.put(dataUrl, PHOTO_KEY);

    transaction.oncomplete = () => {
      db.close();
      resolve();
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

// 사진 불러오기
async function loadPhoto() {
  try {
    const db = await openPhotoDB();

    const savedPhoto = await new Promise((resolve, reject) => {
      const transaction = db.transaction(PHOTO_STORE_NAME, "readonly");
      const request = transaction.objectStore(PHOTO_STORE_NAME).get(PHOTO_KEY);

      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);

      transaction.oncomplete = () => db.close();
    });

    if (savedPhoto) {
      displayPhoto(savedPhoto);
    }

  } catch (error) {
    console.error("사진을 불러오지 못했습니다.", error);
  }
}

// 사진 삭제
async function deletePhoto() {
  const db = await openPhotoDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(PHOTO_STORE_NAME, "readwrite");

    transaction.objectStore(PHOTO_STORE_NAME).delete(PHOTO_KEY);

    transaction.oncomplete = () => {
      db.close();
      resolve();
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

// 사진 화면에 표시
function displayPhoto(dataUrl) {
  photoImage.src = dataUrl;
  photoImage.hidden = false;
  photoPlaceholder.hidden = true;
}

// 사진 화면에서 제거
function clearPhotoDisplay() {
  photoImage.removeAttribute("src");
  photoImage.hidden = true;
  photoPlaceholder.hidden = false;
}

// 이미지 파일을 Data URL로 변환
function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);

    reader.readAsDataURL(file);
  });
}

// 사진 붙여넣기
photoArea.addEventListener("paste", async event => {
  const items = event.clipboardData?.items;

  if (!items) return;

  let imageFile = null;

  for (const item of items) {
    if (item.type.startsWith("image/")) {
      imageFile = item.getAsFile();
      break;
    }
  }

  if (!imageFile) {
    event.preventDefault();
    alert("사진만 붙여넣을 수 있습니다.");
    return;
  }

  event.preventDefault();

  try {
    const dataUrl = await fileToDataURL(imageFile);

    await savePhoto(dataUrl);
    displayPhoto(dataUrl);

  } catch (error) {
    console.error(error);
    alert("사진 저장에 실패했습니다. 다른 사진으로 다시 시도해 주세요.");
  }
});

// 사진 영역 클릭 시 미리보기
photoArea.addEventListener("click", () => {
  if (!photoImage.hidden && photoImage.src) {
    photoPreviewImage.src = photoImage.src;
    photoPreviewModal.classList.add("show");
    return;
  }

  photoArea.focus();
});

// 메모장 높이 자동 조절
// 입력 전 화면 위치를 저장하고 높이 조절 후 복원
function resizeMemo(memo) {
  const previousScrollX = window.scrollX;
  const previousScrollY = window.scrollY;

  // 브라우저의 자동 스크롤 위치 보정 방지
  memo.style.overflowAnchor = "none";

  memo.style.height = "auto";
  memo.style.height = Math.max(180, memo.scrollHeight) + "px";

  // 즉시 스크롤 위치 복원
  window.scrollTo(previousScrollX, previousScrollY);

  // 브라우저의 화면 위치 보정이 끝난 후 한 번 더 복원
  requestAnimationFrame(() => {
    window.scrollTo(previousScrollX, previousScrollY);
  });
}

// 메모장 불러오기
function loadMemos() {
  let savedMemos = {};

  try {
    savedMemos = JSON.parse(
      localStorage.getItem(MEMO_STORAGE_KEY) || "{}"
    );

    if (!savedMemos || typeof savedMemos !== "object") {
      savedMemos = {};
    }
  } catch (error) {
    savedMemos = {};
  }

  const memo1 = document.getElementById("memo1");
  memo1.value = savedMemos.memo1 || "";
  resizeMemo(memo1);

  const memo3 = document.getElementById("memo3");
  memo3.value = savedMemos.memo3?.trim()
    ? savedMemos.memo3
    : DEFAULT_MEMO3;
  resizeMemo(memo3);

  const memo4 = document.getElementById("memo4");
  memo4.value = savedMemos.memo4?.trim()
    ? savedMemos.memo4
    : DEFAULT_MEMO4;
  resizeMemo(memo4);

  saveMemos();
}

// 메모장 저장
function saveMemos() {
  const memos = {};

  ["memo1", "memo3", "memo4"].forEach(id => {
    memos[id] = document.getElementById(id).value;
  });

  localStorage.setItem(MEMO_STORAGE_KEY, JSON.stringify(memos));
}

// 메모장 입력 시 자동 저장 및 높이 조절
document.querySelectorAll(".memo-item textarea").forEach(memo => {
  memo.addEventListener("input", () => {
    resizeMemo(memo);
    saveMemos();
  });
});

// 메모장 전체 초기화
resetAllMemosButton.addEventListener("click", async () => {
  const confirmed = confirm(
    "메모장 4개 영역을 모두 초기화하시겠습니까?\n\n" +
    "1번: 작성한 내용 삭제\n" +
    "2번: 저장된 사진 삭제\n" +
    "3번: 기본 상담 내용으로 복원\n" +
    "4번: 기본 마무리 내용으로 복원"
  );

  if (!confirmed) return;

  try {
    await deletePhoto();

    const memo1 = document.getElementById("memo1");
    memo1.value = "";
    resizeMemo(memo1);

    clearPhotoDisplay();
    closePhotoPreviewModal();

    const memo3 = document.getElementById("memo3");
    memo3.value = DEFAULT_MEMO3;
    resizeMemo(memo3);

    const memo4 = document.getElementById("memo4");
    memo4.value = DEFAULT_MEMO4;
    resizeMemo(memo4);

    saveMemos();

  } catch (error) {
    console.error(error);
    alert("전체 초기화에 실패했습니다. 다시 시도해 주세요.");
  }
});

// 사진을 클립보드에 복사
async function copyPhoto() {
  if (photoImage.hidden || !photoImage.src) {
    alert("복사할 사진이 없습니다.");
    return false;
  }

  try {
    if (!navigator.clipboard || !window.ClipboardItem) {
      throw new Error("이미지 복사를 지원하지 않는 브라우저입니다.");
    }

    const response = await fetch(photoImage.src);
    const blob = await response.blob();

    const pngBlob = blob.type === "image/png"
      ? blob
      : await convertImageToPNG(blob);

    await navigator.clipboard.write([
      new ClipboardItem({
        "image/png": pngBlob
      })
    ]);

    return true;

  } catch (error) {
    console.error(error);
    alert("사진 복사에 실패했습니다. 브라우저 권한을 확인해 주세요.");
    return false;
  }
}

// 이미지를 PNG로 변환
function convertImageToPNG(blob) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(blob);

    image.onload = () => {
      const canvas = document.createElement("canvas");

      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;

      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0);

      canvas.toBlob(result => {
        URL.revokeObjectURL(objectUrl);

        if (result) {
          resolve(result);
        } else {
          reject(new Error("이미지 변환 실패"));
        }
      }, "image/png");
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("이미지 읽기 실패"));
    };

    image.src = objectUrl;
  });
}

// 메모장 버튼
document.querySelector("#memoList").addEventListener("click", async event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;

  // 두 번째 메모장: 사진 전용
  if (id === "memo2") {
    if (action === "memo-copy") {
      const success = await copyPhoto();

      if (success) {
        button.textContent = "복사 완료";

        setTimeout(() => {
          if (button.isConnected) {
            button.textContent = "복사";
          }
        }, 1500);
      }

      return;
    }

    if (action === "memo-clear") {
      if (photoImage.hidden) {
        alert("초기화할 사진이 없습니다.");
        return;
      }

      if (!confirm("보관 중인 사진을 초기화하시겠습니까?")) {
        return;
      }

      try {
        await deletePhoto();
        clearPhotoDisplay();
      } catch (error) {
        console.error(error);
        alert("사진 초기화에 실패했습니다.");
      }

      return;
    }
  }

  // 나머지 텍스트 메모장
  const memo = document.getElementById(id);
  if (!memo) return;

  // 메모 복사
  if (action === "memo-copy") {
    if (!memo.value.trim()) {
      alert("복사할 내용이 없습니다.");
      return;
    }

    const success = await copyText(memo.value);

    if (success) {
      button.textContent = "복사 완료";

      setTimeout(() => {
        if (button.isConnected) {
          button.textContent = "복사";
        }
      }, 1500);
    }
  }

  // 메모장 초기화
  if (action === "memo-clear") {
    const message = id === "memo3" || id === "memo4"
      ? "기본 내용으로 초기화하시겠습니까?"
      : "이 메모장의 내용을 초기화하시겠습니까?";

    if (!confirm(message)) {
      return;
    }

    if (id === "memo1") {
      memo.value = "";
    }

    if (id === "memo3") {
      memo.value = DEFAULT_MEMO3;
    }

    if (id === "memo4") {
      memo.value = DEFAULT_MEMO4;
    }

    resizeMemo(memo);
    saveMemos();
  }
});

// 현재 수정 중인 자료 ID
let editingId = null;

// 현재 선택한 자료 ID
let selectedId = null;

// 검색 결과 닫힘 상태
let resultsClosed = false;

// 자료 저장
function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// HTML 특수문자 처리
function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

// 정규식 특수문자 처리
function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// 검색어 강조
function highlightText(text, keyword) {
  const safeText = escapeHTML(text);

  if (!keyword) return safeText;

  const regex = new RegExp(
    `(${escapeRegExp(keyword)})`,
    "gi"
  );

  return safeText.replace(regex, "<mark>$1</mark>");
}

// 클립보드 복사
async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");

      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";

      document.body.appendChild(textarea);
      textarea.select();

      const success = document.execCommand("copy");

      textarea.remove();

      if (!success) {
        throw new Error("복사 실패");
      }
    }

    return true;

  } catch (error) {
    alert("복사에 실패했습니다. 다시 시도해 주세요.");
    return false;
  }
}

// 복사 완료 표시
async function handleCopy(button, item) {
  const success = await copyText(item.content);

  if (success) {
    button.textContent = "복사 완료";
    button.classList.add("copied");

    setTimeout(() => {
      if (button.isConnected) {
        button.textContent = "복사";
        button.classList.remove("copied");
      }
    }, 1500);
  }
}

// 팝업 열기
function openModal(item = null) {
  if (item) {
    editingId = item.id;
    titleInput.value = item.title;
    contentInput.value = item.content;

    modalTitle.textContent = "자료 수정";
    saveButton.textContent = "수정 완료";
  } else {
    editingId = null;
    titleInput.value = "";
    contentInput.value = "";

    modalTitle.textContent = "자료 등록";
    saveButton.textContent = "자료 등록";
  }

  registerModal.classList.add("show");
  titleInput.focus();
}

// 팝업 닫기
function closeModal() {
  registerModal.classList.remove("show");

  titleInput.value = "";
  contentInput.value = "";

  editingId = null;
}

// 등록 버튼
function openRegisterModal() {
  openModal();
}

// 자료 등록 및 수정
saveButton.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const content = cleanContent(contentInput.value);

  if (!title || !content) {
    alert("제목과 내용을 입력해 주세요.");
    return;
  }

  if (editingId !== null) {
    const index = data.findIndex(
      item => item.id === editingId
    );

    if (index !== -1) {
      data[index] = {
        id: editingId,
        title,
        content
      };
    }

    selectedId = editingId;

  } else {
    const newItem = {
      id: String(Date.now()) + Math.random(),
      title,
      content
    };

    data.push(newItem);
    selectedId = newItem.id;
  }

  saveData();
  closeModal();

  searchInput.value = "";
  resultsClosed = false;

  renderData();
});

// 취소 버튼
cancelButton.addEventListener("click", closeModal);

// 팝업 닫기 버튼
closeModalButton.addEventListener("click", closeModal);

// 팝업 바깥쪽 클릭 시 닫기
registerModal.addEventListener("click", event => {
  if (event.target === registerModal) {
    closeModal();
  }
});

// 검색 점수 계산
function getScore(item, keyword) {
  const search = keyword.toLowerCase();
  const title = item.title.toLowerCase();
  const content = item.content.toLowerCase();

  let score = 0;

  if (title.includes(search)) score += 100;
  if (content.includes(search)) score += 10;

  return score;
}

// 복사 버튼 HTML
function createCopyButton(id) {
  return `
    <button
      class="copy-button"
      data-action="copy"
      data-id="${escapeHTML(id)}"
      type="button"
    >
      복사
    </button>
  `;
}

// 수정 및 삭제 버튼 HTML
function createItemButtons(item) {
  return `
    <div class="item-buttons">
      <button data-action="edit" data-id="${escapeHTML(item.id)}">수정</button>
      ${
        !isSampleItem(item)
          ? `<button data-action="delete" data-id="${escapeHTML(item.id)}">삭제</button>`
          : ""
      }
    </div>
  `;
}

// 왼쪽 검색 결과 출력
function renderResults() {
  if (resultsClosed) {
    dataList.innerHTML = "";
    return;
  }

  const keyword = searchInput.value.trim();

  if (!keyword) {
    if (!selectedId) {
      dataList.innerHTML = "";
      return;
    }

    if (isMobileView()) {
      dataList.innerHTML = "";
      return;
    }

    const selectedItem = data.find(
      item => item.id === selectedId
    );

    if (!selectedItem) {
      dataList.innerHTML = "";
      return;
    }

    dataList.innerHTML = `
      <div class="data-item">
        ${createCopyButton(selectedItem.id)}
        <h3>${escapeHTML(selectedItem.title)}</h3>
        <div class="data-content">${escapeHTML(selectedItem.content)}</div>
        ${createItemButtons(selectedItem)}
      </div>
    `;

    return;
  }

  let results = data
    .map((item, index) => ({
      ...item,
      originalIndex: index,
      score: getScore(item, keyword)
    }))
    .filter(item => !isFinalSummary(item))
    .filter(item => item.score > 0);

  results.sort((a, b) =>
    b.score - a.score ||
    a.originalIndex - b.originalIndex
  );

  if (results.length === 0) {
    dataList.innerHTML = `
      <p style="text-align:center; color:#999; margin:0; padding:0;">
        검색 결과가 없습니다.
      </p>
    `;
    return;
  }

  dataList.innerHTML = results.map(item => `
    <div class="data-item">
      ${createCopyButton(item.id)}
      <h3>${highlightText(item.title, keyword)}</h3>
      <div class="data-content">${highlightText(item.content, keyword)}</div>
      ${createItemButtons(item)}
    </div>
  `).join("");
}

// 오른쪽 전체 자료 제목 출력
function renderTitles() {
  titleList.innerHTML = data.map(item => {
    const isSelected = selectedId === item.id;

    return `
      <button
        class="title-item ${isSelected ? "active" : ""}"
        data-id="${escapeHTML(item.id)}"
        type="button"
      >
        ${escapeHTML(item.title)}
      </button>

      ${
        isSelected && isMobileView()
          ? `
            <div class="mobile-title-detail">
              ${createCopyButton(item.id)}
              <div class="data-content">${escapeHTML(item.content)}</div>
              ${createItemButtons(item)}
            </div>
          `
          : ""
      }
    `;
  }).join("");

  titleList.insertAdjacentHTML("beforeend", `
    <button
      id="openRegisterButton"
      class="register-list-button"
      type="button"
    >
      등록
    </button>
  `);
}

// 오른쪽 제목 클릭
titleList.addEventListener("click", event => {
  if (event.target.closest("#openRegisterButton")) {
    openRegisterModal();
    return;
  }

  const copyButton = event.target.closest(
    'button[data-action="copy"]'
  );

  if (copyButton) {
    const id = copyButton.dataset.id;
    const item = data.find(item => item.id === id);

    if (item) {
      handleCopy(copyButton, item);
    }

    return;
  }

  const actionButton = event.target.closest("button[data-action]");

  if (actionButton) {
    handleItemAction(actionButton);
    return;
  }

  const button = event.target.closest(".title-item");
  if (!button) return;

  const id = button.dataset.id;

  const item = data.find(item => item.id === id);
  if (!item) return;

  if (selectedId === id) {
    selectedId = null;
    searchInput.value = "";
    resultsClosed = false;

    dataList.innerHTML = "";

    renderTitles();
    renderResults();
    return;
  }

  selectedId = id;
  searchInput.value = "";
  resultsClosed = false;

  renderData();
});

// 검색창 입력
searchInput.addEventListener("input", () => {
  selectedId = null;
  resultsClosed = false;
  renderData();
});

// 수정 및 삭제 공통 처리
function handleItemAction(button) {
  const id = button.dataset.id;
  const action = button.dataset.action;

  const item = data.find(item => item.id === id);
  if (!item) return;

  if (action === "edit") {
    openModal(item);
    return;
  }

  if (action === "delete") {
    if (isSampleItem(item)) {
      alert("기본 자료는 삭제할 수 없습니다.");
      return;
    }

    if (!confirm("이 자료를 삭제하시겠습니까?")) return;

    data = data.filter(item => item.id !== id);

    if (editingId === id) {
      closeModal();
    }

    if (selectedId === id) {
      selectedId = null;
    }

    saveData();
    renderData();
  }
}

// 검색 결과의 수정, 삭제 및 복사
dataList.addEventListener("click", async event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const action = button.dataset.action;

  if (action === "copy") {
    const item = data.find(
      item => item.id === button.dataset.id
    );

    if (item) {
      await handleCopy(button, item);
    }

    return;
  }

  handleItemAction(button);
});

// 검색 결과 닫기 버튼 생성
function createResultControls() {
  const resultHeader = document.querySelector(".list-section h2");

  if (!resultHeader) return;

  const headerContainer = document.createElement("div");
  headerContainer.className = "result-header";

  const controls = document.createElement("div");
  controls.className = "result-controls";

  controls.innerHTML = `
    <button type="button" id="closeResultsButton">닫기</button>
  `;

  resultHeader.parentNode.insertBefore(headerContainer, resultHeader);
  headerContainer.appendChild(resultHeader);
  headerContainer.appendChild(controls);

  document.querySelector("#closeResultsButton").addEventListener("click", () => {
    resultsClosed = true;

    searchInput.value = "";
    dataList.innerHTML = "";

    document.querySelectorAll(".title-item.active").forEach(item => {
      item.classList.remove("active");
    });
  });
}

// 화면 크기 변경 시 PC/반응형 표시 전환
window.matchMedia("(max-width: 700px)")
  .addEventListener("change", () => {
    renderData();
  });

// 전체 화면 갱신
function renderData() {
  renderResults();
  renderTitles();
}

// 사진 미리보기 닫기
function closePhotoPreviewModal() {
  photoPreviewModal.classList.remove("show");
  photoPreviewImage.removeAttribute("src");
}

// X 버튼 클릭 시 닫기
closePhotoPreview.addEventListener("click", closePhotoPreviewModal);

// 사진 바깥 배경 클릭 시 닫기
photoPreviewModal.addEventListener("click", event => {
  if (event.target === photoPreviewModal) {
    closePhotoPreviewModal();
  }
});

// ESC 키로 팝업 닫기
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (photoPreviewModal.classList.contains("show")) {
      closePhotoPreviewModal();
    } else {
      closeModal();
    }
  }
});

// 처음 화면 출력
loadMemos();
loadPhoto();
createResultControls();
renderData();
