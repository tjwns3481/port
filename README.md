# 김서준 — Works

[roomy.page](https://roomy.page) 포트폴리오. [Viscose carousel](https://github.com/Yousuf-developer/Viscose-carousel) (MIT) 을 기반으로, 카드가 링 위에서 만나고 실처럼 갈라지는 WebGL 캐러셀입니다.

## 로컬 실행

Node 20+ / npm.

```bash
npm ci
npm run dev
```

[http://localhost:3000](http://localhost:3000)

| 명령 | 역할 |
| --- | --- |
| `npm run dev` | 개발 서버 (핫 리로드, 우측 lil-gui 패널) |
| `npm run lint` | eslint |
| `npm run build` | 정적 export → `out/` (Cloudflare Pages용) |

테스트 스위트는 없습니다.

## 내 작업으로 바꾸기

프로젝트 목록은 `src/components/ring/projects.js` 한 곳입니다.

```js
{ file: "roomy.webp", name: "Roomy", type: "프로덕트", year: "2026", href: "https://…" }
```

이미지를 `public/`에 넣고 행을 추가하면 링, 우측 인덱스, 번호가 같이 움직입니다. 정면 카드를 다시 클릭하면 `href`가 있을 때 새 탭으로 열립니다.

튜닝 값은 `src/components/ring/params.js`입니다. 개발 모드에서 우측 패널로 실시간 조절할 수 있습니다.

## Cloudflare Pages (roomy.page)

이 앱은 `output: "export"` 로 정적 사이트를 만듭니다.

1. Cloudflare Pages 프로젝트를 이 저장소에 연결합니다.
2. 빌드 명령: `npm run build`
3. 출력 디렉터리: `out`
4. 커스텀 도메인에 `roomy.page`를 붙입니다.

기존 roomy.page 배포를 이 프로젝트로 교체하면 이전 포트폴리오가 내려갑니다.

## 라이선스

캐러셀 소스의 원작은 Yousuf Soomro, MIT. 심플렉스 노이즈는 Ashima Arts / Stefan Gustavson, MIT.

Satoshi는 Fontshare(ITF Free Font Licence), Geist는 OFL, Pretendard는 OFL입니다. 상업용 PP Neue Montreal은 포함하지 않았습니다.

카드 이미지는 이 포트폴리오용으로 새로 만든 스틸입니다. Viscose 원본의 Behance 샘플 이미지는 사용하지 않습니다.
