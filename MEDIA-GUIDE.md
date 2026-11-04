# 작품과 YouTube 영상 추가

카테고리: All / Poster / Motion Graphics / Branding.
기본 카테고리는 data.js 상단의 workCategories에서 관리합니다.
작품의 tags에 새 카테고리를 쓰면 필터 버튼도 자동으로 추가됩니다.
작품이 없는 카테고리에는 안내 문구가 표시됩니다.

## YouTube 영상

YouTube에 업로드한 뒤 data.js의 posters 배열에 아래 형태로 추가합니다.
기존 작품과 겹치지 않는 id를 사용합니다. 예시 문구와 URL은 실제 자료로 교체합니다.

```js
{
  id: 16,
  title: "작품 제목",
  creator: "Taemok Oh",
  year: "2026",
  medium: "Motion Graphics",
  dimensions: "1920 × 1080px",
  duration: "00:30",
  concept: "작품 콘셉트",
  tool: "Adobe After Effects",
  description: "작품 설명",
  tags: ["Motion Graphics"],
  youtubeUrl: "YouTube 공유 링크"
}
```

- youtubeUrl: watch, youtu.be 공유 링크, Shorts, live, embed 형식 지원.
- thumbnailUrl: 선택 사항. 생략하면 YouTube 썸네일 사용. 기존 imageUrl도 대표 이미지로 사용 가능.
- videoAspectRatio: 선택 사항. 기본 "16 / 9", 세로 영상은 "9 / 16".
- tags: ["Motion Graphics", "Branding"]처럼 여러 카테고리 지정 가능.
- 제목과 카테고리는 수동 작성. YouTube 제목·설명은 자동 수집하지 않음.
- 영상 상세는 기존 제목 / 작품 정보 / 태그 / 플레이어 / 설명 / Concept·Tool 순서.
- 자동 재생 없이 방문자가 재생. 전체 화면과 모바일 페이지 내 재생 지원.
- 공개 또는 일부 공개 영상이며 외부 퍼가기가 허용돼 있어야 사이트 안에서 재생 가능.
- 등록된 첫 영상: love someone (id: 16, Motion Graphics, 9:16). 새 영상은 중복되지 않는 id로 추가.

## 직접 올린 영상 파일

videoUrl: "videos/work.mp4"로 지정하면 HTML 영상 플레이어를 사용합니다.
youtubeUrl과 videoUrl이 모두 있으면 유효한 YouTube 링크를 우선합니다.
YouTube 링크가 잘못되면 영상 대신 안내 문구를 표시합니다.

## 기존 포스터와 브랜딩

기존 포스터는 imageUrl과 tags: ["Poster"] 구조를 유지합니다.
브랜딩 이미지 작업은 imageUrl과 tags: ["Branding"]으로 추가할 수 있습니다.
카테고리 선택 후 상세로 들어갔다가 돌아오면 카테고리가 유지됩니다.
