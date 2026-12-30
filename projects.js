/* Portfolio content: source-audited 2019/2023/2026 projects. */
const projects = [
  {
    "id": "neo",
    "title": "NEO",
    "sub": "차량용 통합 디스플레이 프로토타입",
    "cat": "concept",
    "image": "neo",
    "year": "2026",
    "role": "리서치 · 디자인 · 프로토타이핑 100%",
    "period": "리서치 1주 / 컨셉 2–3주 / 상세·구현 10일",
    "desc": "컨셉을 보는 것에서, 직접 경험하는 것으로.",
    "body": "저가형 차량을 대상으로 회사에 없던 통합형 디자인 데모를 구축했습니다. 클러스터와 IVI를 하나의 경험으로 연결하고, 홈 화면부터 주행 UI와 하드웨어 동작 사양까지 구체화해 해외 고객사에게 시연할 수 있는 HTML 프로토타입으로 제작했습니다.",
    "sections": [
      [
        "왜 NEO인가",
        "새로움에서 출발한 통합 디스플레이 컨셉입니다. 클러스터와 IVI를 하나의 경험으로 설계하고, 레이아웃·컬러 테마·바로가기를 운전자 중심으로 구성했습니다. 3D 화면으로 구현 가능성을 보여주며, 적용 범위는 차량과 목표 사양에 맞춰 조정하는 제안입니다.",
        null,
        null
      ],
      [
        "하나의 경험으로 연결하는 다섯 가지 기능",
        "제안 컨셉은 ① 도어·창문·램프·ADAS의 3D 차량 상태 ② 운전자 프로필·홈 모드·색상·아이콘 개인화 ③ 블루투스 연결 ④ USB·블루투스 오디오·라디오 미디어 ⑤ 4방향 서라운드 뷰와 후방 가이드로 구성했습니다.",
        null,
        null
      ],
      [
        "네 영역으로 정리한 화면 구조",
        "상태 표시 영역은 RPM·기어·주행 가능 거리를, 계기판은 속도·3D 차량·주행 기록을 담습니다. 콘텐츠 영역에는 내비게이션·엔터테인먼트·설정을, 하단 바에는 홈·공조·앱·음량을 배치했습니다.",
        [
          "neo/layout",
          "neo/interior-screen"
        ],
        null
      ],
      [
        "주행 정보와 홈 화면 모드",
        "핵심 주행 정보는 왼쪽에 모아 읽기 쉽게 구성했습니다. 주행 중 내비게이션과 휴식 중 배경화면처럼 상황에 맞는 홈 화면 모드를 제안했습니다.",
        [
          "neo/driving",
          "neo/home"
        ],
        null
      ],
      [
        "운전자에 맞춘 좌우 전환",
        "계기판과 콘텐츠의 좌우를 바꿔 운전자에게 편한 배치를 선택하는 컨셉입니다. 화면 사이의 핸들을 끌어 영역을 전환하도록 설계했습니다.",
        "neo/left-right",
        null
      ],
      [
        "차량의 색을 담는 컬러 테마",
        "차량 색상과 취향에 맞춰 컬러 테마를 바꾸는 개인화 설정입니다. 테마 선택 화면과 적용 결과를 함께 구성했습니다.",
        [
          "neo/settings",
          "neo/theme-red"
        ],
        null
      ],
      [
        "기본·파스텔·다크, 세 가지 앱 아이콘",
        "같은 기능을 서로 다른 시각적 분위기로 표현했습니다. 기본·파스텔·다크 스타일 각각 8개의 아이콘을 제작했습니다.",
        null,
        null
      ],
      [
        "나만의 바로가기",
        "하단 바를 편집해 자주 쓰는 앱에 바로 접근하는 기능을 제안했습니다. 운전자의 사용 패턴에 따라 화면 구성을 조정할 수 있습니다.",
        "neo/shortcut",
        null
      ],
      [
        "서라운드 뷰와 주차 화면",
        "차량의 주변 4방향 화면과 후방 가이드를 확인하는 주차 화면을 구성했습니다. 화면 이미지는 제안 컨셉이며 실차 카메라 연동 완료를 의미하지 않습니다.",
        "neo/surround",
        null
      ],
      [
        "입력에 반응하는 HTML 프로토타입",
        "시연에 필요한 상세 화면과 동작 규칙을 정의하고 AI·MCP를 활용해 HTML 프로토타입으로 구현했습니다. 확인된 시연 동작은 기어·도어 상태에 따른 정차·주행 뷰 전환과 드래그를 통한 차량 회전입니다.",
        "cases/neo-prototype",
        null
      ],
      [
        "리서치에서 구현까지",
        "시장·경쟁 제품 벤치마킹 1주, 대표 화면 컨셉 설계와 피드백 반영 2–3주, 상세 화면 디자인과 HTML/API 구현 10일을 배정했습니다. 리서치·디자인·프로토타이핑을 담당했습니다.",
        null,
        null
      ]
    ],
    "spec": [
      [
        "프로젝트 성격",
        "해외 고객사 시연을 위한 통합형 디스플레이 컨셉"
      ],
      [
        "제안 기능",
        "3D 차량 상태 · 개인화 · 연결성 · 미디어 · 서라운드 뷰"
      ],
      [
        "확인된 시연 동작",
        "기어·도어 상태 전환 · 드래그 차량 회전"
      ],
      [
        "제작 범위",
        "리서치 · 화면 디자인 · HTML/API 프로토타이핑"
      ]
    ],
    "detailImage": "neo/interior",
    "thumb": "thumbs/neo",
    "portrait": false,
    "iconThemes": [
      {
        "title": "기본",
        "images": [
          "neo/icon-00",
          "neo/icon-01",
          "neo/icon-02",
          "neo/icon-03",
          "neo/icon-04",
          "neo/icon-05",
          "neo/icon-06",
          "neo/icon-07"
        ]
      },
      {
        "title": "파스텔",
        "images": [
          "neo/icon-08",
          "neo/icon-09",
          "neo/icon-10",
          "neo/icon-11",
          "neo/icon-12",
          "neo/icon-13",
          "neo/icon-14",
          "neo/icon-15"
        ]
      },
      {
        "title": "다크",
        "images": [
          "neo/icon-16",
          "neo/icon-17",
          "neo/icon-18",
          "neo/icon-19",
          "neo/icon-20",
          "neo/icon-21",
          "neo/icon-22",
          "neo/icon-23"
        ]
      }
    ],
    "links": [
      [
        "NEO 프로토타입 체험 · PC 권장",
        "https://kanavimobility.github.io/neo/"
      ]
    ]
  },
  {
    "id": "shift",
    "title": "Shift+",
    "sub": "차량 인포테인먼트 · UX/UI & Design system",
    "cat": "advanced",
    "image": "shift",
    "year": "2024 — 2025",
    "role": "UT 30% · 컨셉 100% · 디자인 시스템 90%",
    "period": "2024.10 컨셉 / 2025.01–05 상세 화면",
    "desc": "매일의 차량 조작을 더 명확하고 편안하게.",
    "body": "러시아향 디스플레이 제품을 바탕으로 사용성과 시각 언어를 개선한 제안용 UX/UI 프로젝트입니다. HMI 디자이너 1명·GUI 디자이너 2명이 참여했으며, UT 30%·컨셉 디자인 100%·디자인 시스템 90%를 담당했습니다.",
    "sections": [
      [
        "기능은 있지만, 예상한 곳에서 찾기 어렵다",
        "기존 화면의 문제를 기능 인지·탐색 깊이·기능 배치로 구분했습니다. 무채색 라인 아이콘과 불명확한 UI 상태는 기능 식별을 어렵게 했고, 볼륨·공조·연결 기능은 사용자가 예상한 위치에서 찾기 어려웠습니다. 타사 대형 디스플레이와 관련 리서치를 함께 살펴 초기 가설을 세웠습니다.",
        null,
        null
      ],
      [
        "운전자 관찰과 인터뷰로 문제를 확인하다",
        "기기 활용도가 높고 주 2회 이상 운전하는 30–40대 운전자를 대상으로 대표 기능의 조작을 관찰했습니다. 사용 시간·탭 횟수·완료율·이탈·오류·학습성을 분석하고, 조작 후 왜 그렇게 행동했는지 인터뷰했습니다.\n\n개선 전 UT에서 실패율 100%인 기능, 완료했지만 탐색에 64초가 걸린 기능, 탭 13회가 발생한 과제를 확인했습니다. 이는 기존 화면의 문제를 설명하는 관찰 결과이며, 개선 후의 성과 수치로 제시하지 않았습니다.",
        null,
        null
      ],
      [
        "정보 표시 영역을 직접 조작하는 컨트롤로",
        "Status·Navigation Bar·Drop Menu에서 주요 기능을 바로 제어하도록 구성했습니다. Bluetooth와 볼륨은 팝업 안에서 조정하고, 별도 설정 화면으로 이동하던 흐름에는 ON/OFF 토글을 제공했습니다. 차량 조작은 드롭 메뉴로 모으고 트렁크 동작은 길게 누르기로 구분했습니다.",
        [
          "cases/shift-status",
          "cases/shift-controls"
        ],
        null
      ],
      [
        "정보 선택과 위젯 편집을 분리한 홈",
        "홈 중앙 영역은 Wallpaper·Navigation·Car status & ADAS 중 선택하도록 했습니다. 위젯 크기를 줄이고 제목을 표시해 현재 설정된 정보를 구분했습니다.\n\n편집 화면에서는 이미 추가된 위젯의 이동·삭제만 수행하고, 새 위젯은 Add Widget으로 추가하도록 분리했습니다. 현재 항목과 추가 가능한 항목이 한 화면에 섞이던 혼란을 줄이기 위한 구조입니다.",
        [
          "cases/shift-home",
          "cases/shift-edit"
        ],
        null
      ],
      [
        "폴더 탐색에서 콘텐츠 중심 미디어로",
        "원하는 음악을 찾기 위해 여러 단계를 이동하던 폴더 중심 구조를 앨범·아티스트·장르 등 콘텐츠 유형 중심으로 재구성했습니다. 탐색 상황에 맞춰 리스트형과 카드형을 사용하고, 하단 Now Playing에서 볼륨과 재생을 제어하도록 했습니다.",
        "cases/shift-media",
        null
      ],
      [
        "다른 크기의 화면에서도 이어지는 규칙",
        "1920×1080을 기준으로 주요 컴포넌트의 크기와 비율을 유지하고 정렬 위치와 여백을 조정하는 레이아웃을 설계했습니다. 네이밍과 프로퍼티를 확장 가능하게 구성해 여러 디스플레이에 적용할 디자인 시스템을 만들었습니다.",
        "cases/shift-system",
        null
      ],
      [
        "테마와 3D 리소스를 구현 단계까지",
        "주황·파랑의 메인 색상과 라이트·다크 테마를 구성했습니다. 차량 상태를 전달하는 3D 애니메이션은 스토리보드와 리깅을 거쳐 제작하고, Blender에서 리소스를 분리해 Android Filament 라이브러리에서 적용할 수 있도록 정리했습니다.",
        [
          "shift-light",
          "cases/shift-rigging"
        ],
        null
      ]
    ],
    "links": [
      [
        "루틴 · 기능 사양",
        "#project/routine"
      ],
      [
        "드라이빙 · 기능 사양",
        "#project/driving"
      ],
      [
        "AI 캐릭터 제작",
        "#project/ai"
      ]
    ],
    "spec": [
      [
        "팀 구성",
        "HMI 디자이너 1명 · GUI 디자이너 2명"
      ],
      [
        "개인 기여",
        "UT 30% · 컨셉 디자인 100% · 디자인 시스템 90%"
      ],
      [
        "프로젝트 개요 기준 일정",
        "2024.10 컨셉 · 2025.01–05 IVI 전체 기능 화면"
      ],
      [
        "레이아웃",
        "1920×1080 기준 · 화면별 정렬/여백 조정"
      ],
      [
        "기능 확장",
        "My Routines · Driving Experience · AI Companion"
      ]
    ],
    "presentation": "kanavi-shift",
    "reference": "https://kanaviauto1.creatorlink.net/Reference-Project/view/5735385",
    "thumb": "thumbs/shift",
    "portrait": false
  },
  {
    "id": "routine",
    "title": "My Routines",
    "sub": "개인화 루틴 · 기능 사양 · 등록 특허",
    "cat": "advanced",
    "image": "routine",
    "year": "2025",
    "role": "기능 UX/UI · 상세 사양 설계 · 공동발명",
    "period": "2025 · Shift+ 개인화 기능",
    "desc": "반복되는 차량 조작을, 나만의 루틴으로.",
    "body": "반복하는 차량 조작을 실행 조건과 동작의 조합으로 저장하는 기능입니다. 초기 기획을 바탕으로 개인화 추천을 발견하고, 실행 조건과 결과를 확인·수정하는 UX/UI와 상세 사양을 구체화했습니다. 등록 특허의 공동발명자로 참여했습니다.",
    "sections": [
      [
        "추천과 기본 템플릿을 구분한 탐색",
        "탐색 화면을 Suggested for You와 Starter Routines로 구분했습니다. 운전 데이터가 없으면 개인화 추천 대신 기본 템플릿만 표시하도록 예외를 정의했습니다. 출근·귀가·주말 이동 등 익숙한 상황을 루틴으로 발견하도록 구성했습니다.",
        "cases/routine-explore",
        null
      ],
      [
        "When과 Then으로 실행 조건·결과를 명확하게",
        "상세 화면에서는 실행 조건(When)과 동작(Then)을 별도 카드로 나눴습니다. When에는 출발·도착 위치, 시간·요일·일출·일몰, 실내·외 온도를 설정하고, Then에는 길 안내·미디어·공조·시트 등의 차량 기능을 연결합니다.",
        "cases/routine-editor",
        null
      ],
      [
        "이름 생성과 실행 범위를 사양으로 정리하다",
        "자동 생성 루틴은 조건과 동작 특성을 조합해 이름을 만듭니다. 조건의 우선순위는 위치 → 일정 → 기후, 동작의 우선순위는 공조 → 편의 기능 → 미디어로 정의했습니다. 실행 범위는 Run once per trip 옵션으로 확인할 수 있도록 구성했습니다.",
        null,
        null
      ]
    ],
    "spec": [
      [
        "When · 실행 조건",
        "위치: 출발·도착 / 일정: 시간·요일·일출·일몰 / 기후: 실내·외 온도"
      ],
      [
        "Then · 실행 동작",
        "길 안내, 미디어 재생, 공조, 시트 등 차량 기능"
      ],
      [
        "추천 예외",
        "운전 데이터가 없으면 기본 템플릿만 표시"
      ],
      [
        "이름 생성 규칙",
        "When: 위치 → 일정 → 기후 / Then: 공조 → 편의 기능 → 미디어"
      ],
      [
        "등록 특허",
        "공동발명 · 등록번호 10-2961459 / 출원번호 10-2025-0117027"
      ]
    ],
    "heroImages": [
      "cases/routine-explore",
      "cases/routine-editor"
    ],
    "thumb": "thumbs/routine",
    "portrait": false
  },
  {
    "id": "driving",
    "title": "Driving Experience",
    "sub": "개인화 주행 분석 · Journal · Badge",
    "cat": "advanced",
    "image": "driving-feature",
    "year": "2025",
    "role": "신규 기능 기획 · UX/UI 제안",
    "period": "2025년 상반기 IP R&D 사업 참여",
    "desc": "주행 데이터를, 더 나은 습관의 계기로.",
    "body": "2025년 상반기 한국특허전략개발원 IP R&D 사업을 통해 Driving Style·Driving Journal·Badge를 신규 기획했습니다. 주행 데이터를 개인 피드백과 기록·참여 경험으로 연결하는 UX/UI를 제안했습니다. 기능 기반 특허는 출원 중입니다.",
    "sections": [
      [
        "주행 성향을 개인 피드백으로",
        "Driving Style Analysis에서 주행 점수와 운전 성향을 확인하도록 구성했습니다. 주행 기록을 단순한 수치 나열로 제시하기보다, 자신의 운전 습관을 돌아볼 수 있는 피드백 경험으로 연결하는 것을 목표로 했습니다.",
        null,
        null
      ],
      [
        "시간과 위치 맥락을 담는 주행 기록",
        "Driving Journal은 날짜별 점수와 Steering·Acceleration·Anticipation 정보를 함께 보여줍니다. 주행 타임라인 위에 이벤트를 표시해 발생 시점과 위치 맥락을 살펴볼 수 있도록 구성했습니다.",
        "cases/driving-journal-ui",
        null
      ],
      [
        "기록을 참여로 연결하는 배지",
        "Badge는 Daily·Mission·Moments·Community 등으로 탐색하도록 구성했습니다. 수집한 배지와 등급 진행 상황을 함께 보여 주고, 등급 상승 시에는 별도 축하 화면으로 피드백을 제공합니다.",
        [
          "cases/driving-badge-ui",
          "cases/driving-reward-ui"
        ],
        null
      ],
      [
        "AI로 제작한 배지 그래픽",
        "GPT를 활용해 미션·기념일·커뮤니티·주행 성향에 따른 배지 그래픽을 제작했습니다. 기능의 상태와 성취를 서로 구분할 수 있도록 형태·재질·상징을 확장했습니다.",
        "cases/driving-badges",
        null
      ]
    ],
    "spec": [
      [
        "Driving Style",
        "주행 데이터에 기반한 개인 피드백과 점수 시각화"
      ],
      [
        "Driving Journal",
        "주행 이벤트를 시간 흐름에 따라 확인하는 기록"
      ],
      [
        "Badge",
        "주행 이력과 참여를 배지 컬렉션으로 표현"
      ],
      [
        "특허",
        "특허 출원 중"
      ]
    ],
    "heroImages": [
      "cases/driving-journal-ui",
      "cases/driving-badge-ui"
    ],
    "thumb": "thumbs/driving",
    "portrait": false
  },
  {
    "id": "ai",
    "title": "AI Companion",
    "sub": "캐릭터 제작 · 능동형 차량 AI 에이전트",
    "cat": "concept",
    "image": "ai",
    "year": "2025",
    "role": "AI 캐릭터 애니메이션 · UX/UI 컨셉",
    "period": "Shift+ 신규 기능",
    "desc": "탑승자의 일상과 연결되는 작은 동반자.",
    "body": "탑승자의 일상과 주행 맥락에 맞는 콘텐츠를 먼저 제안하는 능동형 AI 에이전트 컨셉입니다. 음성 대화와 캐릭터의 반응을 연결하고, Midjourney를 활용해 캐릭터 애니메이션을 제작했습니다.",
    "sections": [
      [
        "주행 정보에서 라이프스타일 제안으로",
        "주행 관련 정보 외에도 오늘의 운세·여행 예산 등 생활과 연결되는 콘텐츠를 제안합니다. 화면에는 대화 내용과 제안한 작업을 함께 배치해 사용자가 다음 행동을 선택하도록 구성했습니다.",
        "cases/ai-screen",
        null
      ],
      [
        "대화에 반응하는 캐릭터를 제작하다",
        "정적인 인터페이스 대신 대화 맥락에 따라 달라지는 캐릭터의 반응을 구성했습니다. AI 이미지 생성 도구로 캐릭터 애니메이션을 제작하고, 화면 안에서 음성 대화와 함께 보이도록 제안했습니다.",
        null,
        null
      ],
      [
        "Shift+ 안의 독립된 기능 경험",
        "AI 에이전트는 Shift+의 신규 기능 제안입니다. 차량 기능 및 콘텐츠 제안에 대한 대화 흐름과 캐릭터 제작 작업을 별도 프로젝트로 정리했습니다.",
        null,
        null
      ]
    ],
    "spec": [
      [
        "담당 작업",
        "캐릭터 애니메이션 제작 · AI 에이전트 UX/UI 제안"
      ],
      [
        "제작 도구",
        "Midjourney"
      ],
      [
        "화면 구성",
        "대화 맥락 · 콘텐츠 제안 · 캐릭터 반응"
      ],
      [
        "프로젝트 맥락",
        "Shift+ 신규 기능 컨셉"
      ]
    ],
    "detailImage": "cases/ai-screen",
    "thumb": "thumbs/ai",
    "portrait": false
  },
  {
    "id": "cluster",
    "title": "Shift+ Cluster",
    "sub": "디지털 클러스터 · 정보 구조와 테마",
    "cat": "advanced",
    "image": "cluster",
    "year": "2025",
    "role": "컨셉 디자인 100% · 디자인 시스템 100%",
    "period": "2025.06 컨셉 2주 / 2025.08 전체 화면",
    "desc": "운전에 필요한 정보를, 한눈에.",
    "body": "러시아향 디스플레이 제품을 바탕으로 디지털 계기판의 정보 구조와 테마를 제안한 프로젝트입니다. HMI 디자이너 1명·GUI 디자이너 1명으로 진행했으며, 컨셉 디자인과 디자인 시스템을 담당했습니다.",
    "sections": [
      [
        "시야 중심을 기준으로 나눈 정보의 우선순위",
        "중앙에는 속도와 ADAS 등 빠른 인지가 필요한 핵심 주행 정보를 배치했습니다. 오디오·내비게이션 등 보조 정보와 즉시 인지가 필요하지 않은 정보는 주변 영역으로 구분해 시선 이동과 정보 계층을 정리했습니다.",
        "cases/cluster-layout",
        null
      ],
      [
        "형태와 색상으로 일관성을 갖춘 표시등",
        "UNECE R121·AIS-071·ISO 2575를 설계 참고로 삼아 아이콘의 형태와 색상을 정리했습니다. ICE·HEV·EV 차량에 맞는 경고 표시등과 PRND·주행 거리·온도·연료 등 공통 정보를 구성했습니다.",
        "cases/cluster-icons",
        null
      ],
      [
        "중요도에 따라 달라지는 알림 규칙",
        "계기판 팝업은 정보 중요도에 따라 두 유형으로 구분했습니다. 주행 안전과 직접 연결되는 High-Priority 알림은 운전자가 필요한 조치를 하기 전까지 자동으로 종료되지 않는 동작으로 정의했습니다.",
        null,
        null
      ],
      [
        "익숙함과 디지털 표현을 연결하는 세 가지 테마",
        "Analogue·Gauge·ADAS 테마를 구성했습니다. 전통적인 계기 표현, 게이지 중심의 표현, ADAS와 차량 상태 중심의 표현으로 정보 비중을 달리하고 동일한 주행 정보를 각 테마에 맞게 배치했습니다.",
        [
          "cases/cluster-gauge",
          "cases/cluster-adas"
        ],
        null
      ],
      [
        "차량 안에서 확인하는 다크 테마",
        "주행 화면·내비게이션·차량 상태를 디스플레이와 실내의 맥락 안에서 검토했습니다. 라이트·다크 테마에서도 핵심 정보의 우선순위와 레이아웃 규칙이 이어지도록 구성했습니다.",
        [
          "cases/cluster-dark",
          "cases/cluster-driving"
        ],
        null
      ]
    ],
    "spec": [
      [
        "팀 구성",
        "HMI 1명 · GUI 1명"
      ],
      [
        "개인 기여",
        "컨셉 디자인 100% · 디자인 시스템 100%"
      ],
      [
        "차량 유형",
        "ICE · HEV · EV"
      ],
      [
        "테마",
        "Analogue · Gauge · ADAS"
      ],
      [
        "알림",
        "중요도별 2유형 · High-Priority는 필요한 조치 전 자동 종료하지 않음"
      ]
    ],
    "thumb": "thumbs/cluster",
    "portrait": false
  },
  {
    "id": "react",
    "title": "React",
    "sub": "애프터마켓 차량 디스플레이",
    "cat": "advanced",
    "image": "react",
    "year": "2023 — 2024",
    "role": "컨셉 디자인 100% · 디자인 시스템 100%",
    "period": "2023.10 컨셉 / 2023.11 전체 화면 / 2024.03 개발 대응",
    "desc": "다양한 사용자에게 익숙하고 유연한 홈.",
    "body": "인도향 Display Audio와 기존 차량 디스플레이의 사용성을 개선해 애프터마켓용 UX/UI를 제안한 프로젝트입니다. HMI 디자이너 1명·GUI 디자이너 1명으로 진행했으며, 컨셉 디자인과 디자인 시스템을 담당했습니다.\n\nAndroid Auto·CarPlay의 유·무선 연결 인증 사양을 검토하고 멀티 해상도에 대응하는 Figma 디자인 시스템으로 정리했습니다.",
    "sections": [
      [
        "앱에 들어가야만 정보를 알 수 있는 홈",
        "기존 홈은 앱 중심 캐러셀 구조로 전체 기능을 살펴보기 어려웠고, 미디어 소스도 개별 앱으로 분리돼 있었습니다. 작은 화면의 텍스트 리스트는 정보 구분이 어렵고, 앱을 실행하기 전에는 상태나 콘텐츠를 확인하기 어려웠습니다. OEM 소형 AVN과 애프터마켓 제품을 비교해 개선 방향을 정리했습니다.",
        null,
        null
      ],
      [
        "자주 쓰는 정보가 먼저 보이는 홈 위젯",
        "Media·Android Auto·Apple CarPlay 등 사용 빈도가 높은 기능을 중심으로 홈 위젯을 도입했습니다. 사용자가 자주 쓰는 앱과 필요한 정보를 홈에 모아 볼 수 있도록 개인화 구성을 제안했습니다.",
        "cases/react-home",
        null
      ],
      [
        "한 페이지 안에서 탐색하는 통합 미디어",
        "상하·좌우의 카테고리 탭을 활용해 미디어 소스를 바꾸고 콘텐츠를 탐색하도록 구성했습니다. 이미지 중심 카드와 리스트를 사용해 원하는 음악을 찾을 수 있도록 하고, 분산된 개별 앱의 접근 경로를 통합했습니다.",
        "cases/react-media",
        null
      ],
      [
        "연결 기능과 콘텐츠를 위한 유연한 화면",
        "멀티폰 연결과 무선 Android Auto·CarPlay를 중심 기능으로 검토했습니다. 기능 확장 시 전체 화면을 반복해서 바꾸기보다 페이지 모달과 카드 구조를 활용하는 방향을 제안했습니다.",
        "cases/react-features",
        null
      ],
      [
        "고객사별 스타일 전환을 위한 디자인 시스템",
        "색상·형태·컴포넌트의 프로퍼티를 구조화해 스타일을 변경할 수 있도록 구성했습니다. 7·9인치와 더 큰 디스플레이에 대응할 수 있는 반응형 위젯·컴포넌트 체계를 제안했습니다.",
        null,
        null
      ],
      [
        "한눈에 구분되는 내비게이션 TBT 아이콘",
        "Android Auto와 Apple CarPlay의 Navigation TBT 정보를 위한 맞춤형 아이콘을 제작했습니다. 주행 중 방향과 안내 상태를 구분하도록 형태와 그래픽 스타일을 일관되게 정리했습니다.",
        "cases/react-tbt",
        null
      ]
    ],
    "spec": [
      [
        "팀 구성",
        "HMI 1명 · GUI 1명"
      ],
      [
        "개인 기여",
        "컨셉 디자인 100% · 디자인 시스템 100%"
      ],
      [
        "일정",
        "2023.10 컨셉 → 2023.11 전체 화면 → 2024.03 개발 대응"
      ],
      [
        "주요 구조",
        "홈 위젯 · 통합 미디어 · 멀티폰/AA·CP 연결"
      ],
      [
        "확장 체계",
        "고객사별 색상·형태·컴포넌트 전환"
      ]
    ],
    "thumb": "thumbs/react",
    "portrait": false
  },
  {
    "id": "cradle",
    "title": "Smart Cradle",
    "sub": "차량 스마트폰 연동 앱",
    "cat": "advanced",
    "image": "cradle",
    "year": "2021",
    "role": "GUI 디자인 · 앱 테마 리디자인",
    "period": "2021.11 전체 화면 완료 · 1개월",
    "desc": "스마트폰과 차량을 연결하는 또 하나의 인터페이스.",
    "body": "쌍용과 함께 진행했던 차량·스마트폰 연동 Cradle App의 테마 리디자인 프로젝트입니다. HMI 디자이너 1명·GUI 디자이너 1명으로 진행했으며, 차량 인포테인먼트의 기능과 모바일 사용 경험을 연결하는 화면을 디자인했습니다.",
    "sections": [
      [
        "익숙한 앱을 차량에서도 이어 쓰도록",
        "Cradle App 설정에서 운전자가 이용하던 서드파티 내비게이션 앱을 선택하도록 했습니다. 차량 UI의 버튼 스타일과 레이아웃을 모바일 맥락에 맞게 바꾸고 아이콘의 식별성을 개선하는 방향으로 구성했습니다.",
        [
          "cases/cradle-home",
          "cases/cradle-navigation"
        ],
        null
      ],
      [
        "스마트폰 기능과 차량 조작을 연결하다",
        "전화·메시지 등 스마트폰의 주요 기능을 차량 UI에 통합했습니다. 통화 목록·연락처·메시지 등 필요한 정보를 기능별로 구분하고 공통된 버튼과 목록 체계로 구성했습니다.",
        "cases/cradle-phone",
        null
      ],
      [
        "차량의 사운드 설정을 스마트폰에서",
        "차량 시스템의 사운드 상태를 확인하고 설정할 수 있도록 이미지와 슬라이더를 활용했습니다. 휴대폰 화면에서도 차량 내 위치와 조절 항목을 연결해 이해하도록 제안했습니다.",
        "cases/cradle-settings",
        null
      ]
    ],
    "spec": [
      [
        "팀 구성",
        "HMI 1명 · GUI 1명"
      ],
      [
        "작업 기간",
        "2021.11 · 전체 화면 디자인 1개월"
      ],
      [
        "앱 연동",
        "사용자가 이용하던 서드파티 내비게이션 선택"
      ],
      [
        "주요 기능",
        "홈 · 전화 · 메시지 · 차량 사운드 설정"
      ]
    ],
    "thumb": "thumbs/cradle",
    "portrait": false
  },
  {
    "id": "bigbox",
    "title": "BiGBOX Car Wash",
    "sub": "모바일 세차 서비스의 차량 연동 · 협업 PoC",
    "cat": "poc",
    "image": "bigbox",
    "year": "BUSINESS / PoC",
    "role": "차량 연동 GUI 디자인",
    "period": "차량 인포테인먼트 연동 PoC",
    "desc": "세차장 탐색부터 결제와 세차 모드 전환까지.",
    "body": "중국 모바일 세차 서비스 BiGBOX를 차량 인포테인먼트에 추가하기 위한 PoC입니다. 차량 내에서 주변 세차장을 찾고 결제하며, 세차 모드로 전환하는 GUI와 진행 상태 피드백을 디자인했습니다.",
    "sections": [
      [
        "차량 주변의 세차장을 탐색하다",
        "차량 주변 최대 50km의 세차장을 표시하고, 차량 화면에서 세차 서비스를 이용하도록 구성했습니다. 모바일 서비스의 정보를 인포테인먼트 안에서 탐색하는 흐름을 검토했습니다.",
        null,
        null
      ],
      [
        "결제 다음의 차량 상태까지 연결하다",
        "차내 결제를 지원하고, 세차 모드로 전환하기 위한 안내와 전환 버튼을 제공합니다. 서비스 예약·결제만 끝내는 것이 아니라 세차에 필요한 차량의 상태 변경까지 흐름으로 연결했습니다.",
        "cases/bigbox-flow",
        null
      ],
      [
        "세차 중·완료 상태를 시각적으로 전달하다",
        "세차 진행 중과 완료 시 애니메이션으로 상태를 전달하도록 구성했습니다. 이 프로젝트는 양산 프로젝트와 구분되는 모바일 서비스 연동 PoC입니다.",
        null,
        null
      ]
    ],
    "spec": [
      [
        "서비스 연계",
        "BiGBOX 모바일 세차 서비스"
      ],
      [
        "탐색",
        "차량 주변 최대 50km 세차장 표시"
      ],
      [
        "차량 전환",
        "세차 모드 안내 및 전환 버튼"
      ],
      [
        "결제·피드백",
        "차내 결제, 세차 진행·완료 상태 애니메이션"
      ]
    ],
    "thumb": "thumbs/bigbox",
    "portrait": false
  },
  {
    "id": "avtovaz",
    "title": "AvtoVAZ Cluster",
    "sub": "Semi cockpit 제안 · 클러스터 컨셉",
    "cat": "concept",
    "image": "avtovaz",
    "year": "2020 — 2021",
    "role": "Design 100% · 데모 애니메이션",
    "period": "2020.12 — 2021.04",
    "desc": "운전에 집중하는 세 가지 클러스터 경험.",
    "body": "신규 고객사 유치를 위한 Semi cockpit PoC에서 클러스터 컨셉을 디자인했습니다. 기존 AvtoVAZ 계기판과 타사 사례를 비교해 테마를 도출하고, 최종 선정된 A안의 데모 애니메이션과 레퍼런스 페이지 디자인을 진행했습니다.",
    "sections": [
      [
        "계기판 비교에서 세 가지 테마를 도출하다",
        "기존 AvtoVAZ 계기판과 자동차 회사의 클러스터 디자인을 비교하고 트렌드를 분석했습니다. Classic·Advanced·Sports의 세 방향으로 시각적 위계와 화면 표현을 검토했습니다.",
        null,
        null
      ],
      [
        "제품 형태에 맞춰 정보를 구성하다",
        "디스플레이의 형태와 크기에 맞춰 운전 정보를 배치하고, 투명도·배경 블러·사실적인 차량 이미지를 활용하는 방향을 제안했습니다. 중앙과 주변 정보의 위계를 달리해 주의가 필요한 항목을 구분했습니다.",
        "cases/avtovaz-detail",
        null
      ],
      [
        "선정된 컨셉을 데모 애니메이션으로",
        "최종 A안을 바탕으로 러시아 테크데이 데모용 프로토타입 애니메이션을 제작했습니다. 회사 사이트의 프로젝트 레퍼런스 상세 페이지 디자인도 함께 진행했습니다. NAMI 양산의 디자인 검토·사양 관리 업무와는 별개인 제안 컨셉 작업입니다.",
        null,
        null
      ]
    ],
    "spec": [
      [
        "작업 맥락",
        "신규 고객사 제안 · Semi cockpit PoC"
      ],
      [
        "담당 범위",
        "컨셉 디자인 100% · 데모 애니메이션 · 레퍼런스 상세 디자인"
      ],
      [
        "기간",
        "2020.12–2021.04"
      ],
      [
        "결과물",
        "3개 테마 검토 · 최종 A안 데모"
      ]
    ],
    "thumb": "thumbs/avtovaz",
    "portrait": false
  },
  {
    "id": "mahindra-concept",
    "title": "Mahindra Wide IVI",
    "sub": "8″ · 12.3″ 차량 디스플레이 제안",
    "cat": "concept",
    "image": "mahindra-concept",
    "year": "CONCEPT / IVI",
    "role": "GUI 디자인 100%",
    "period": "2주",
    "desc": "크기가 달라도 빠르게 찾는 차량 기능.",
    "body": "기존 고객사 마힌드라에 대화면 IVI를 제안하기 위한 GUI 컨셉 작업입니다. 전기차를 고려한 8인치·12.3인치 두 형태로, Z101 모델의 기능을 바탕으로 Widget·All Menu·Music 대표 화면을 디자인했습니다.",
    "sections": [
      [
        "8인치에서 가로형 12.3인치까지",
        "화면 비율과 해상도에 맞춰 정보의 배치를 제안했습니다. 큰 텍스트·버튼 중심의 구성을 이미지 중심으로 바꾸고, 기존 하드키 기능은 화면의 내비게이션 버튼으로 제공하도록 구성했습니다.",
        "cases/mahindra-wide-flow",
        null
      ],
      [
        "화면 전환 없이 찾는 All Apps",
        "기존 세로형 All Apps를 두 줄로 배치해 한 화면에서 원하는 기능을 찾도록 제안했습니다. 장치 양쪽이나 하단에 있던 조작 기능을 내비게이션 버튼으로 옮겨 접근 경로를 정리했습니다.",
        "cases/mahindra-wide-apps",
        null
      ],
      [
        "양산과 구분되는 제안 범위",
        "이 작업은 마힌드라 양산 Display Audio와 별개의 대화면 제안 컨셉입니다. 대표 기능의 GUI 시안과 디스플레이 확장 방향을 제시한 작업이며, 개인 GUI 디자인 기여도는 100%입니다.",
        null,
        null
      ]
    ],
    "spec": [
      [
        "개인 기여",
        "GUI 디자인 100%"
      ],
      [
        "기간",
        "2주"
      ],
      [
        "디스플레이",
        "8인치 · 가로형 12.3인치"
      ],
      [
        "대표 화면",
        "Widget · All Menu · Music"
      ]
    ],
    "thumb": "thumbs/mahindra-concept",
    "portrait": false
  },
  {
    "id": "bhmc",
    "title": "Beijing Hyundai · Kia",
    "sub": "북경현대·기아 · 양산 인포테인먼트",
    "cat": "production",
    "year": "BIZ / PRODUCTION",
    "role": "Design 10% · Screen variation · Guideline",
    "period": "2019 — 2022",
    "desc": "글로벌 양산 환경에서 쌓은 인포테인먼트 경험.",
    "body": "베이징 현대 DN8C(Sonata)의 개발 단계부터 양산·파생까지 총 7종 차량의 디자인 검토와 디자인 시스템 제작·관리를 수행했습니다. 디자인 10%·화면 파생 작업·가이드라인을 담당했으며, DL3C의 Tuan You 주유 서비스와 모바일 서비스 연동 PoC의 GUI 디자인에도 참여했습니다.\n\n12.8인치 AVNT 디스플레이 사양을 분석하고 대표 화면을 기준으로 Screen Variation·Theme 작업을 진행했습니다. 개발 단계의 GUI 검수와 UI 컴포넌트 오류 대응, 주유·세차 연동 앱의 양산 적용을 수행했습니다.",
    "brand": "HYUNDAI / KIA",
    "spec": [
      [
        "플랫폼",
        "Android 9 (Pie), 12.3″ / 10.25″ 디스플레이"
      ],
      [
        "연결",
        "4G LTE, Baidu CarLife, 운전자 프로파일"
      ],
      [
        "주요 기능",
        "Baidu 내비게이션·음성인식, 차량 내 결제, SVM"
      ],
      [
        "적용 차종 · 공개 자료",
        "Sonata / Avante / Mistra / K5 / K3 / Sportage / Sonet"
      ]
    ],
    "links": [
      [
        "공개 제품 레퍼런스",
        "https://kanaviauto1.creatorlink.net/Reference-Project/view/3673909"
      ]
    ],
    "image": "bhmc",
    "sections": [
      [
        "개발 단계부터 양산·파생 화면까지",
        "신규 화면만 만드는 것에 그치지 않고 차량 모델별 파생 화면과 디자인 가이드를 관리했습니다. 양산 개발 과정에서 디자인을 검토하고 일관된 화면 체계가 이어지도록 디자인 시스템을 제작·관리했습니다.",
        null,
        null
      ],
      [
        "주유소 탐색에서 예약·결제까지",
        "Tuan You 주유 서비스의 차량 연동 화면을 디자인했습니다. 차량 주변 최대 50km의 주유소, 브랜드·가격 정보와 예약·결제 흐름을 차량 디스플레이 안에서 구성했습니다.",
        "cases/bhmc-fuel",
        null
      ],
      [
        "차량 인포테인먼트로 확장한 모바일 서비스",
        "BiGBOX 세차 서비스와 V2X 등 PoC에서 GUI 디자인을 진행했습니다. 양산 프로젝트의 업무와 서비스 연동 PoC의 범위를 구분해 정리했습니다.",
        null,
        null
      ]
    ],
    "thumb": "thumbs/bhmc",
    "portrait": false
  },
  {
    "id": "mahindra",
    "title": "Mahindra",
    "sub": "인도 마힌드라 · 양산 인포테인먼트",
    "cat": "production",
    "year": "BIZ / PRODUCTION",
    "role": "인포테인먼트 UI 디자인",
    "period": "양산 프로젝트",
    "brand": "MAHINDRA",
    "desc": "차량에 탑재된 8인치 Display Audio 경험.",
    "body": "마힌드라 양산 인포테인먼트 프로젝트에서 파생 모델 화면과 다국어·좌우 반전 가이드를 작성했습니다. 8인치 Display Audio는 터치 화면과 물리 버튼을 함께 사용하며 미디어·스마트폰 연결·주행 정보·후방 확인 기능을 제공합니다. 아래 제품 사진과 GUI는 공급사의 공개 레퍼런스입니다.\n\n마힌드라의 파생 모델인 닛산 화면 작업에도 참여했습니다. 파생 모델의 디자인 기준과 다국어 레이아웃을 함께 관리하고, 아랍어 RTL 반전 화면과 개발 구현을 검토했습니다.",
    "links": [
      [
        "카네비 오토모티브 · 제품/화면 원문",
        "https://kanaviauto1.creatorlink.net/Reference-Project/view/3673565"
      ],
      [
        "별도 프로젝트 · 대화면 제안 컨셉",
        "#project/mahindra-concept"
      ]
    ],
    "image": "mahindra-production",
    "imageAlt": "카네비 오토모티브가 공개한 마힌드라 8인치 Display Audio 제품 사진",
    "imageCaption": "공급사 공개 제품 레퍼런스 · 카네비 오토모티브. 개인 담당 범위와 구분되는 제품 사진입니다.",
    "sections": [
      [
        "차량에서 만나는 연결과 미디어",
        "홈 화면에서 미디어, 라디오, 주행 정보, Android Auto와 Apple CarPlay에 접근하는 구성을 확인할 수 있습니다.",
        "mahindra-home",
        "공급사 공개 화면 · Mahindra & Mahindra Display Audio"
      ],
      [
        "주행 정보를 확인하는 화면",
        "공급사 자료에는 Adventure Statistics의 주행 정보 화면과 Ecosense의 주행 요약 화면이 소개돼 있습니다.",
        "mahindra-adventure",
        "공급사 공개 화면 · Adventure Statistics"
      ],
      [
        "차량 후방을 확인하는 화면",
        "Reverse Assist 화면의 차량 이미지와 거리 표시를 통해 후방 상태를 확인하는 제품 구성을 볼 수 있습니다.",
        "mahindra-reverse",
        "공급사 공개 화면 · Reverse Assist"
      ]
    ],
    "spec": [
      [
        "디스플레이",
        "8″ Color TFT LCD · 정전식 터치 · WVGA 800×480"
      ],
      [
        "입력 방식",
        "물리 버튼 8개 · 노브 2개"
      ],
      [
        "미디어 소스",
        "AM / FM / USB / iPod / Bluetooth / AUX"
      ],
      [
        "연결",
        "Apple CarPlay / Android Auto / CAN"
      ],
      [
        "차량 기능",
        "후방 카메라 · USB 오디오/비디오 재생"
      ]
    ],
    "thumb": "thumbs/mahindra",
    "portrait": false
  },
  {
    "id": "nami",
    "title": "NAMI",
    "sub": "러시아 NAMI · 양산 인포테인먼트",
    "cat": "production",
    "year": "BIZ / PRODUCTION",
    "role": "디자인 검토 · 사양 관리",
    "period": "양산 프로젝트",
    "brand": "NAMI",
    "desc": "실제 차량 안에서 이어지는 디지털 경험.",
    "body": "NAMI 양산 프로젝트에서 디자인 검토와 사양 관리를 담당했습니다. 아래는 2024년 공개된 AURUS Senat 개선 모델의 제품 레퍼런스입니다. 차량 실내의 디스플레이 배치와 디지털 클러스터의 정보 표현을 소개합니다.\n\nIC·FIU·Passenger·Rear 등 5개 디스플레이의 사양과 Wireframe을 검토하고 개발 가능성을 정리했습니다. 담당 범위는 디자인 검토와 사양 관리입니다.",
    "links": [
      [
        "모델·사진 출처 · Авторевю / NAMI, 2024.05.07",
        "https://autoreview.ru/news/obnovlennyy-aurus-senat-sedan-i-limuzin"
      ]
    ],
    "image": "nami-production",
    "imageAlt": "NAMI가 제공한 2024 AURUS Senat 개선 모델 공개 자료의 실내 이미지",
    "imageCaption": "2024 AURUS 개선 모델 공개 자료 · 사진 NAMI / 게재 Авторевю, 2024.05.07. 개인 담당 양산 버전과 구분되는 제품 레퍼런스입니다.",
    "sections": [
      [
        "차량 실내와 연결되는 디스플레이",
        "2024년 개선 모델 공개 자료에는 새로운 멀티미디어 시스템과 디지털 계기판이 소개돼 있습니다. 차량의 물리 조작부와 함께 배치되는 디스플레이 구성을 보여줍니다."
      ],
      [
        "개선 모델의 디지털 클러스터",
        "공개 자료는 속도·회전수 정보와 중앙 콘텐츠를 구성하는 계기판 디자인을 보여줍니다.",
        "nami-cluster",
        "2024 개선 모델 공개 자료 · 사진 NAMI / 게재 Авторевю"
      ],
      [
        "같은 디스플레이, 다른 정보 표현",
        "공개 갤러리에는 스포티한 계기 표현과 콘텐츠 중심의 간결한 표현이 함께 소개돼 있습니다.",
        "nami-cluster-sport",
        "2024 개선 모델 공개 자료 · 사진 NAMI / 게재 Авторевю"
      ]
    ],
    "spec": [
      [
        "공개 모델",
        "AURUS Senat 개선 모델"
      ],
      [
        "자료 시점",
        "2024년 5월 7일 · 개선 모델 공개 자료"
      ]
    ],
    "thumb": "thumbs/nami",
    "portrait": false
  },
  {
    "id": "kiosk",
    "title": "함께 주문하는 키오스크",
    "sub": "McDonald’s 키오스크 리디자인 · 개인 작업",
    "cat": "personal",
    "image": "2019/kiosk-cover",
    "year": "2019",
    "role": "UI 기획 100% · 디자인 100%",
    "period": "2019.03 — 05",
    "desc": "처음 이용하는 사람도, 익숙하게 주문하도록.",
    "body": "디지털 기기 사용에 익숙하지 않은 사용자가 맥도날드 무인 주문기로 주문하는 영상을 보고 시작한 개인 리디자인 프로젝트입니다. 처음 주문하는 사람을 위한 함께 주문하기 가이드와 기프트콘 상품 바로 주문 기능을 제안했습니다. UI 기획과 디자인은 각각 100% 담당했습니다.",
    "sections": [
      [
        "기존 주문 경험과 디자인 방향",
        "가독성이 낮은 카테고리·서체·아이콘 간격, 잦은 화면 전환과 한정된 결제 방식을 개선 대상으로 정리했습니다. 가로형 카테고리, 친근한 브랜드 색상, 함께 주문하기와 기프트콘 바로 주문을 제안했습니다.",
        [
          "2019/kiosk-before-a",
          "2019/kiosk-before-b"
        ],
        null
      ],
      [
        "메뉴 구성과 주문 상태의 화면 전개",
        "메뉴를 고르고 제품 구성과 크기를 설정하는 화면, 함께 주문하기의 안내·강조 상태를 디자인했습니다.",
        [
          "2019/kiosk-state-00",
          "2019/kiosk-state-01",
          "2019/kiosk-state-02",
          "2019/kiosk-state-03",
          "2019/kiosk-state-04",
          "2019/kiosk-state-05",
          "2019/kiosk-state-06",
          "2019/kiosk-state-07",
          "2019/kiosk-state-08"
        ],
        null
      ],
      [
        "읽기 어렵고 자주 전환되는 주문 화면",
        "기존 무인 주문기의 카테고리·폰트·아이콘 간격과 잦은 화면 전환, 제한적인 결제 방식을 분석했습니다. 한 화면 안에서 메뉴를 구성하고 읽기 쉬운 가로형 카테고리와 브랜드 색상을 사용하는 방향을 정했습니다.",
        null,
        null
      ],
      [
        "처음 이용하는 사람을 위한 함께 주문하기",
        "가이드의 설명과 화면 명도 차이로 현재 조작할 영역을 강조했습니다. 실제 사람과 함께 주문하는 것처럼 순서를 따라갈 수 있도록 처음 이용하는 사람의 주문 흐름을 디자인했습니다.",
        "cases/kiosk-guide",
        null
      ],
      [
        "화면 전환을 줄인 메뉴 구성과 옵션 선택",
        "메뉴 상세와 사이즈·제품 구성을 현재 화면에서 설정하도록 구성했습니다. 광고와 일러스트도 직접 제작해 맥도날드의 친근한 브랜드 표현을 연결했습니다.",
        [
          "cases/kiosk-menu",
          "cases/kiosk-size"
        ],
        null
      ],
      [
        "기프트콘 주문과 결제 흐름",
        "기프트콘에 있는 상품을 바로 주문할 수 있는 기능을 추가하고, 주문 내역 확인과 결제 수단 선택 화면을 디자인했습니다. 해당 브랜드의 의뢰와 무관한 개인 프로젝트입니다.",
        [
          "cases/kiosk-pay",
          "cases/kiosk-payment-options",
          "cases/kiosk-order-summary"
        ],
        null
      ]
    ],
    "spec": [
      [
        "기간",
        "2019.03–05"
      ],
      [
        "개인 기여",
        "UI 기획 100% · 디자인 100%"
      ],
      [
        "주요 제안",
        "함께 주문하기 · 기프트콘 상품 바로 주문 · 화면 내 옵션 설정"
      ],
      [
        "화면 크기",
        "1200×2060"
      ]
    ],
    "collection": "2019",
    "sourcePages": [
      1,
      2,
      3,
      4,
      5
    ],
    "kind": "personal",
    "thumb": "thumbs/kiosk",
    "portrait": true,
    "imageStory": [
      "2019/kiosk-cover",
      "2019/kiosk-before-a",
      "2019/kiosk-before-b",
      "2019/kiosk-state-00",
      "2019/kiosk-state-01",
      "2019/kiosk-state-02",
      "2019/kiosk-state-03",
      "2019/kiosk-state-04",
      "2019/kiosk-state-05",
      "2019/kiosk-state-06",
      "2019/kiosk-state-07",
      "2019/kiosk-state-08",
      "cases/kiosk-guide",
      "cases/kiosk-menu",
      "cases/kiosk-size",
      "cases/kiosk-pay",
      "cases/kiosk-payment-options",
      "cases/kiosk-order-summary"
    ],
    "imageOnly": true
  },
  {
    "id": "petchew",
    "title": "PETCHEW",
    "sub": "반려동물 케어 서비스 · 대학 프로젝트",
    "cat": "personal",
    "image": "2019/petchew-cover",
    "year": "2014",
    "role": "팀장 · 핵심 아이디어 100% · UI 기획/디자인 각 33.3% · 영상 100%",
    "period": "2014.09 — 12",
    "desc": "반려동물과 돌봄을 연결하는 서비스.",
    "body": "반려동물 호텔을 대신해 반려견을 돌볼 펫시터와 돌봄이 필요한 사용자를 연결하는 중개 앱을 기획했습니다. 대학 팀 프로젝트의 팀장을 맡아 핵심 아이디어와 앱 구동 영상을 단독으로 제작했고, UI 기획과 디자인에 각각 33.3% 참여했습니다.",
    "sections": [
      [
        "돌봄을 주고받는 사용자를 연결하다",
        "당시 반려동물 산업의 확대에 비해 돌봄 서비스의 선택지가 부족하다는 문제의식에서 시작했습니다. 반려견을 맡기는 사람과 돌보는 사람의 상황을 함께 다루는 서비스로 방향을 정했습니다.",
        "cases/petchew-product",
        null
      ],
      [
        "리서치에서 서비스 흐름을 구체화하다",
        "린 캔버스·인터뷰·어피니티 노트·고객 여정 지도와 페르소나를 거쳐 핵심 아이디어를 도출했습니다. Flow model과 Sequence model로 사용자 행동을 살펴보고 UI Flow·스토리보드·와이어프레임으로 연결했습니다.",
        [
          "cases/petchew-flow",
          "cases/petchew-journey"
        ],
        null
      ],
      [
        "프로토타이핑과 앱 구동 영상",
        "화면 흐름을 프로토타입으로 확인하고 서비스의 이용 과정을 앱 구동 영상으로 정리했습니다. 핵심 아이디어와 영상은 단독 작업이며, 기획·디자인의 나머지 과정은 팀으로 함께 진행했습니다.",
        "cases/petchew-prototype",
        null
      ],
      [
        "리서치부터 브랜딩까지의 전체 과정",
        "Lean Canvas, Interview, Affinity Note, Customer Journey Map, Persona, Flow Model, Sequence Model, Key Idea, UI Flow, Prototyping, Storyboard·Wireframe, Branding, Concept Product의 순서로 서비스를 구체화했습니다.",
        [
          "2019/petchew-process-00",
          "2019/petchew-process-01",
          "2019/petchew-process-02",
          "2019/petchew-process-03",
          "2019/petchew-process-04",
          "2019/petchew-process-05",
          "2019/petchew-process-06",
          "2019/petchew-process-07",
          "2019/petchew-process-08",
          "2019/petchew-process-09",
          "2019/petchew-process-10",
          "2019/petchew-process-11",
          "2019/petchew-process-12",
          "2019/petchew-process-13",
          "2019/petchew-process-14",
          "2019/petchew-process-15",
          "2019/petchew-process-16",
          "2019/petchew-process-17",
          "2019/petchew-process-18",
          "2019/petchew-process-19"
        ],
        null
      ]
    ],
    "spec": [
      [
        "기간",
        "2014.09–12 · 대학 팀 프로젝트"
      ],
      [
        "역할",
        "팀장"
      ],
      [
        "핵심 아이디어",
        "100%"
      ],
      [
        "UI 기획 / 디자인",
        "각 33.3%"
      ],
      [
        "앱 구동 영상",
        "100%"
      ]
    ],
    "collection": "2019",
    "sourcePages": [
      6,
      7
    ],
    "kind": "university",
    "thumb": "thumbs/petchew",
    "portrait": true,
    "imageStory": [
      "2019/petchew-cover",
      "cases/petchew-product",
      "cases/petchew-flow",
      "cases/petchew-journey",
      "cases/petchew-prototype",
      "2019/petchew-process-00",
      "2019/petchew-process-01",
      "2019/petchew-process-02",
      "2019/petchew-process-03",
      "2019/petchew-process-04",
      "2019/petchew-process-05",
      "2019/petchew-process-06",
      "2019/petchew-process-07",
      "2019/petchew-process-08",
      "2019/petchew-process-09",
      "2019/petchew-process-10",
      "2019/petchew-process-11",
      "2019/petchew-process-12",
      "2019/petchew-process-13",
      "2019/petchew-process-14",
      "2019/petchew-process-15",
      "2019/petchew-process-16",
      "2019/petchew-process-17",
      "2019/petchew-process-18",
      "2019/petchew-process-19"
    ],
    "imageOnly": true
  },
  {
    "id": "gachon-language",
    "title": "국제어학원 웹사이트",
    "cat": "visual",
    "sub": "가천대학교 국제어학원 · 웹 UI 디자인",
    "year": "2018",
    "period": "2018.04–05",
    "role": "UI 기획 33.3% · 디자인 100% · HTML 33.3%",
    "desc": "학교의 정보를 명확하게 탐색하는 웹사이트.",
    "body": "가천대학교 국제어학원 웹사이트 제작 프로젝트입니다. 전체 폭을 활용한 레이아웃, 이미지 소스 제작과 간단한 HTML 작업을 맡았습니다. 학교의 로고 색상을 메뉴와 강조 요소에 적용했습니다.",
    "image": "2019/gachon-language-cover",
    "sections": [
      [
        "전체 폭을 활용한 정보 구성",
        "화면을 100% 폭으로 구성하고, 상단 메뉴와 메인 이미지를 기준으로 페이지의 정보를 정리했습니다.",
        null,
        null
      ],
      [
        "브랜드 색상으로 메뉴 상태를 구분하다",
        "가천대학교 로고 색상을 카테고리에 적용하고, 마우스를 올린 항목의 색상을 바꿔 현재 탐색 대상을 구분하도록 디자인했습니다.",
        [
          "2019/gachon-language-page-a",
          "2019/gachon-language-page-b"
        ],
        null
      ],
      [
        "같은 구조로 이어지는 상세 페이지",
        "상단 메뉴 아래에는 카테고리별 이미지를, 왼쪽에는 하위 메뉴를 배치했습니다. 중앙의 설명 영역으로 각 카테고리 내용을 강조했습니다.",
        null,
        null
      ]
    ],
    "spec": [
      [
        "작업 유형",
        "실무 웹사이트 제작"
      ],
      [
        "기여 범위",
        "UI 기획 33.3% · 디자인 100% · HTML 33.3%"
      ],
      [
        "서체",
        "나눔스퀘어 · 나눔바른고딕"
      ]
    ],
    "collection": "2019",
    "sourcePages": [
      8,
      9
    ],
    "kind": "business",
    "thumb": "thumbs/gachon-language",
    "portrait": false,
    "imageStory": [
      "2019/gachon-language-cover",
      "2019/gachon-language-page-a",
      "2019/gachon-language-page-b"
    ],
    "imageOnly": true
  },
  {
    "id": "tomorrow-infographic",
    "title": "내일 뭐하지",
    "cat": "personal",
    "sub": "청년실업 인포그래픽 · 포스터",
    "year": "2019",
    "period": "2019.03",
    "role": "디자인 100%",
    "desc": "복잡한 사회 현상을 일러스트와 데이터로.",
    "body": "청년실업률과 체감실업률이 차이 나는 이유를 설명하는 기사·카드뉴스를 바탕으로 제작한 개인 인포그래픽입니다. 청년실업의 개념과 사회 변화를 그래프와 일러스트로 표현했습니다.",
    "image": "2019/tomorrow-cover",
    "sections": [
      [
        "청년실업을 설명하는 하나의 이야기",
        "할 일 없는 청년을 나타내는 제목 아래에 실업자의 개념, 실업률의 차이, 청년실업 증가에 따른 사회 변화를 묶었습니다.",
        null,
        null
      ],
      [
        "숫자와 일러스트를 함께 읽다",
        "증가 추이와 비율은 그래프로 표현하고, 청년의 상황을 인물과 사물 일러스트로 연결했습니다.",
        "2019/tomorrow-poster",
        null
      ]
    ],
    "spec": [
      [
        "작업 유형",
        "개인 인포그래픽"
      ],
      [
        "기여도",
        "디자인 100%"
      ],
      [
        "서체",
        "Sandoll 격동고딕 · 고딕 Neo 1 · 배달의민족 주아"
      ]
    ],
    "collection": "2019",
    "sourcePages": [
      10,
      11
    ],
    "kind": "personal",
    "thumb": "thumbs/tomorrow-infographic",
    "portrait": false,
    "imageStory": [
      "2019/tomorrow-cover",
      "2019/tomorrow-poster"
    ],
    "imageOnly": true
  },
  {
    "id": "sinjeon-poster",
    "title": "신전의 맛 · 매운맛 신전",
    "cat": "visual",
    "sub": "신전떡볶이 · 포스터 및 웹 광고",
    "year": "2018",
    "period": "2018.04.23–25",
    "role": "디자인 100%",
    "desc": "매운맛을 강하게 전달하는 광고 포스터.",
    "body": "신전떡볶이의 매운맛을 홍보하기 위해 제작한 실무 포스터 디자인입니다. 두 가지 포스터와 웹 버전으로 전개했습니다.",
    "image": "2019/sinjeon-cover",
    "sections": [
      [
        "같은 메시지, 두 가지 시각 표현",
        "신전의 맛과 매운맛 신전이라는 메시지를 각각의 포스터로 구성했습니다.",
        [
          "2019/sinjeon-poster-b"
        ],
        null
      ],
      [
        "웹에서 이어지는 광고",
        "포스터의 메시지와 이미지를 가로형 웹 광고로 확장했습니다.",
        [
          "2019/sinjeon-web-a",
          "2019/sinjeon-web-b"
        ],
        null
      ]
    ],
    "spec": [
      [
        "작업 유형",
        "실무 포스터 · 웹 광고"
      ],
      [
        "기여도",
        "디자인 100%"
      ],
      [
        "서체",
        "Sandoll 격동고딕 · 고딕 Neo 1 · 안단테"
      ]
    ],
    "collection": "2019",
    "sourcePages": [
      12
    ],
    "kind": "business",
    "thumb": "thumbs/sinjeon-poster",
    "portrait": true,
    "imageStory": [
      "2019/sinjeon-cover",
      "2019/sinjeon-poster-b",
      "2019/sinjeon-web-a",
      "2019/sinjeon-web-b"
    ],
    "imageOnly": true
  },
  {
    "id": "aloha-hawaii",
    "title": "알로하와이 어학연수",
    "cat": "visual",
    "sub": "가천대학교 국제어학원 · 프로그램 포스터",
    "year": "2019",
    "period": "2019.04",
    "role": "디자인 100%",
    "desc": "하와이로 떠나는 모습을 상상하다.",
    "body": "가천대학교 국제어학원의 하와이 어학연수 프로그램을 알리는 실무 포스터입니다. 하와이로 떠나는 학생의 모습을 일러스트로 제작했습니다.",
    "image": "2019/aloha-hawaii-cover",
    "sections": [
      [
        "프로그램의 경험을 일러스트로",
        "해외 어학연수를 떠나는 자신의 모습을 상상할 수 있도록 학생과 하와이의 이미지를 연결했습니다.",
        null,
        null
      ],
      [
        "정보와 분위기를 함께 전달하다",
        "프로그램 안내를 읽을 수 있는 정보 영역과 하와이의 분위기를 전달하는 일러스트를 한 장의 포스터에 배치했습니다.",
        null,
        null
      ]
    ],
    "spec": [
      [
        "작업 유형",
        "실무 홍보 포스터"
      ],
      [
        "기여도",
        "디자인 100%"
      ],
      [
        "서체",
        "Sandoll 호요요 · 격동굴림 · 고딕 Neo Cond"
      ]
    ],
    "collection": "2019",
    "sourcePages": [
      13
    ],
    "kind": "business",
    "thumb": "thumbs/aloha-hawaii",
    "portrait": false,
    "imageStory": [
      "2019/aloha-hawaii-cover"
    ],
    "imageOnly": true
  },
  {
    "id": "hawaii-gachon",
    "title": "하와이 가천 프로그램",
    "cat": "visual",
    "sub": "가천대학교 국제어학원 · 프로그램 포스터",
    "year": "2019",
    "period": "2019.04",
    "role": "디자인 100%",
    "desc": "두 프로그램을 하나의 장면으로 연결하다.",
    "body": "국제어학원의 하와이 프로그램 포스터 두 개를 하나로 합쳐 디자인한 실무 작업입니다. 야자수와 바다, 가천 하와이 센터를 일러스트로 표현했습니다.",
    "image": "2019/hawaii-gachon-cover",
    "sections": [
      [
        "서로 다른 프로그램의 안내를 함께",
        "두 프로그램의 정보를 나란히 읽을 수 있도록 구성하면서 하나의 시각적 주제로 연결했습니다.",
        null,
        null
      ],
      [
        "하와이의 장소성을 표현하다",
        "야자수와 바다, 현지 센터를 통해 프로그램이 진행되는 장소의 분위기를 전달했습니다.",
        null,
        null
      ]
    ],
    "spec": [
      [
        "작업 유형",
        "실무 프로그램 포스터"
      ],
      [
        "기여도",
        "디자인 100%"
      ],
      [
        "서체",
        "Tmon 몬소리체 · 나눔스퀘어"
      ]
    ],
    "collection": "2019",
    "sourcePages": [
      14
    ],
    "kind": "business",
    "thumb": "thumbs/hawaii-gachon",
    "portrait": false,
    "imageStory": [
      "2019/hawaii-gachon-cover"
    ],
    "imageOnly": true
  },
  {
    "id": "english-goldenbell",
    "title": "영어 골든벨 9·10회",
    "cat": "visual",
    "sub": "가천대학교 국제어학원 · 행사 포스터",
    "year": "2019",
    "period": "2019.04",
    "role": "디자인 100%",
    "desc": "퀴즈대회를 알리는 골든벨의 이미지.",
    "body": "국제어학원에서 진행한 제9회·제10회 영어 골든벨 퀴즈대회 홍보 포스터입니다. 골든벨을 상징하는 종을 활용해 행사 포스터를 디자인했습니다.",
    "image": "2019/goldenbell-cover",
    "sections": [
      [
        "행사의 이름을 시각적 상징으로",
        "대회의 이름을 나타내는 종을 중심으로 행사 안내를 구성했습니다.",
        "2019/goldenbell-poster-9",
        null
      ],
      [
        "회차별 행사 안내",
        "제9회와 제10회 행사의 포스터를 각각 제작했습니다.",
        null,
        null
      ]
    ],
    "spec": [
      [
        "작업 유형",
        "실무 행사 홍보 포스터"
      ],
      [
        "기여도",
        "디자인 100%"
      ]
    ],
    "collection": "2019",
    "sourcePages": [
      15
    ],
    "kind": "business",
    "thumb": "thumbs/english-goldenbell",
    "portrait": true,
    "imageStory": [
      "2019/goldenbell-cover",
      "2019/goldenbell-poster-9"
    ],
    "imageOnly": true
  },
  {
    "id": "bongousse",
    "title": "봉구스 밥버거 BI",
    "cat": "personal",
    "sub": "BI 리디자인 · 브랜드 매뉴얼",
    "year": "2015",
    "period": "2015.07–12",
    "role": "디자인 100%",
    "desc": "맛있는 한입거리라는 의미를 브랜드로.",
    "body": "봉구스 밥버거의 BI를 리디자인하고 브랜드 매뉴얼을 제작한 대학 프로젝트입니다. 밥버거를 한입에 먹는 사람을 심벌로 표현해 브랜드 이름의 의미를 전달했습니다.",
    "image": "2019/bongousse-cover",
    "sections": [
      [
        "브랜드의 의미를 심벌에 담다",
        "맛있는 한입거리라는 이름의 의미와 원조 밥버거의 맛을 연결하는 방향으로 심벌을 디자인했습니다.",
        [
          "2019/bongousse-sketch",
          "2019/bongousse-card"
        ],
        null
      ],
      [
        "Basic System",
        "브랜드 마크, 한·영 로고타입, 전용 색상, 시그니처, 사용 금지·최소 공간 규정, 주소 배열과 전용 서체를 매뉴얼로 정리했습니다.",
        "2019/bongousse-manual-cover",
        null
      ],
      [
        "Application System · Advertisement",
        "그래픽 모티브, 명함, 스티커, 캐리어 백, 포장 용기, 유니폼, 냉동차, 간판과 마스코트, 리뉴얼 광고 포스터로 브랜드를 전개했습니다.",
        [
          "2019/bongousse-manual-01",
          "2019/bongousse-manual-02",
          "2019/bongousse-manual-03",
          "2019/bongousse-manual-04",
          "2019/bongousse-manual-05",
          "2019/bongousse-manual-06",
          "2019/bongousse-manual-07",
          "2019/bongousse-manual-08",
          "2019/bongousse-manual-09",
          "2019/bongousse-manual-10",
          "2019/bongousse-manual-11"
        ],
        null
      ]
    ],
    "spec": [
      [
        "작업 유형",
        "대학 프로젝트 · BI 리디자인"
      ],
      [
        "기여도",
        "디자인 100%"
      ],
      [
        "구성",
        "Basic System · Application System · Advertisement"
      ]
    ],
    "collection": "2019",
    "sourcePages": [
      16,
      17
    ],
    "kind": "university",
    "thumb": "thumbs/bongousse",
    "portrait": false,
    "imageStory": [
      "2019/bongousse-cover",
      "2019/bongousse-sketch",
      "2019/bongousse-card",
      "2019/bongousse-manual-cover",
      "2019/bongousse-manual-01",
      "2019/bongousse-manual-02",
      "2019/bongousse-manual-03",
      "2019/bongousse-manual-04",
      "2019/bongousse-manual-05",
      "2019/bongousse-manual-06",
      "2019/bongousse-manual-07",
      "2019/bongousse-manual-08",
      "2019/bongousse-manual-09",
      "2019/bongousse-manual-10",
      "2019/bongousse-manual-11"
    ],
    "imageOnly": true
  },
  {
    "id": "honeybomb",
    "title": "Honey Bomb",
    "sub": "캐릭터 브랜드 · 대학 프로젝트",
    "cat": "personal",
    "image": "2019/honeybomb-cover",
    "year": "2015",
    "role": "브랜드·캐릭터 디자인 100%",
    "period": "2015.07 — 12",
    "desc": "바쁜 일상에 전하는 작은 즐거움.",
    "body": "바쁜 생활에 지친 성인들에게 달콤한 즐거움을 전하는 캐릭터 브랜드를 디자인했습니다. 행복을 주제로 한 일러스트를 제작하고 캐릭터 상품으로 확장한 대학 프로젝트이며, 디자인은 100% 담당했습니다.",
    "sections": [
      [
        "행복을 전하는 캐릭터와 장면",
        "캐릭터가 함께 머물고 여행하는 장면을 일러스트로 제작했습니다. 색상과 캐릭터의 표정·동작으로 브랜드가 전하려는 즐거움을 표현했습니다.",
        [
          "2019/honey-illustration-00",
          "2019/honey-illustration-01",
          "2019/honey-illustration-02",
          "2019/honey-illustration-03",
          "2019/honey-illustration-04",
          "2019/honey-illustration-05",
          "2019/honey-illustration-06",
          "2019/honey-illustration-07",
          "2019/honey-illustration-08",
          "2019/honey-illustration-09",
          "2019/honey-illustration-10",
          "2019/honey-illustration-11"
        ],
        null
      ],
      [
        "일러스트를 일상에서 사용하는 상품으로",
        "캐릭터 이미지를 캔버스백·달력·쿠션·인형·파우치·휴대폰 거치대·방향제로 확장했습니다. 평면 일러스트가 제품의 크기와 사용 방식에 맞게 보이도록 응용했습니다.",
        [
          "2019/honey-goods-00",
          "2019/honey-goods-01",
          "2019/honey-goods-02",
          "2019/honey-goods-03",
          "2019/honey-goods-04",
          "2019/honey-goods-05",
          "2019/honey-goods-06",
          "2019/honey-goods-07"
        ],
        null
      ]
    ],
    "spec": [
      [
        "기간",
        "2015.07–12 · 대학 프로젝트"
      ],
      [
        "개인 기여",
        "디자인 100%"
      ],
      [
        "브랜드 작업",
        "캐릭터 · 일러스트 · 상품 응용"
      ],
      [
        "상품",
        "캔버스백 · 달력 · 쿠션 · 인형 · 파우치 · 거치대 · 방향제"
      ]
    ],
    "collection": "2019",
    "sourcePages": [
      18,
      19,
      20
    ],
    "kind": "university",
    "thumb": "thumbs/honeybomb",
    "portrait": false,
    "imageStory": [
      "2019/honeybomb-cover",
      "2019/honey-illustration-00",
      "2019/honey-illustration-01",
      "2019/honey-illustration-02",
      "2019/honey-illustration-03",
      "2019/honey-illustration-04",
      "2019/honey-illustration-05",
      "2019/honey-illustration-06",
      "2019/honey-illustration-07",
      "2019/honey-illustration-08",
      "2019/honey-illustration-09",
      "2019/honey-illustration-10",
      "2019/honey-illustration-11",
      "2019/honey-goods-00",
      "2019/honey-goods-01",
      "2019/honey-goods-02",
      "2019/honey-goods-03",
      "2019/honey-goods-04",
      "2019/honey-goods-05",
      "2019/honey-goods-06",
      "2019/honey-goods-07"
    ],
    "imageOnly": true
  },
  {
    "id": "dodo",
    "title": "DODO",
    "cat": "personal",
    "sub": "멸종 동식물 · 패턴 및 휴대폰 케이스",
    "year": "2014",
    "period": "2014.03–06",
    "role": "디자인 100%",
    "desc": "사라지는 동식물을 일상의 패턴으로.",
    "body": "인간에 의해 멸종하거나 위기에 놓인 동식물을 주제로 한 대학 프로젝트입니다. 도도새와 바오밥나무, 용혈수, 올레미 소나무를 패턴으로 만들어 휴대폰 케이스에 적용했습니다.",
    "image": "2019/dodo-cover",
    "sections": [
      [
        "멸종 동식물에서 출발한 패턴",
        "빠르게 멸종한 도도새와 원문에서 선정한 식물을 일러스트의 소재로 삼았습니다.",
        null,
        null
      ],
      [
        "휴대폰 케이스로 전개하다",
        "동식물의 형태를 반복 패턴과 장면으로 구성해 케이스 디자인으로 제작했습니다.",
        [
          "2019/dodo-case-a",
          "2019/dodo-case-b"
        ],
        null
      ]
    ],
    "spec": [
      [
        "작업 유형",
        "대학 프로젝트 · 캐릭터/패턴"
      ],
      [
        "기여도",
        "디자인 100%"
      ],
      [
        "결과물",
        "휴대폰 케이스 디자인"
      ]
    ],
    "collection": "2019",
    "sourcePages": [
      21
    ],
    "kind": "university",
    "thumb": "thumbs/dodo",
    "portrait": true,
    "imageStory": [
      "2019/dodo-cover",
      "2019/dodo-case-a",
      "2019/dodo-case-b"
    ],
    "imageOnly": true
  },
  {
    "id": "halla",
    "title": "Halla",
    "cat": "personal",
    "sub": "제주도 캐릭터 공모전",
    "year": "2016",
    "period": "2016.05",
    "role": "디자인 100%",
    "desc": "현무암과 흑돼지로 표현한 따뜻한 제주.",
    "body": "제주도의 현무암과 흑돼지를 결합해 제작한 캐릭터 디자인입니다. 머리의 이끼로 제주 섬을 나타내고, 부드러운 곡선으로 편안하고 푸근한 인상을 표현했습니다.",
    "image": "2019/halla-cover",
    "sections": [
      [
        "제주의 요소를 하나의 캐릭터로",
        "현무암의 형태와 흑돼지의 특징을 결합하고 이끼를 머리에 표현했습니다.",
        "2019/halla-poster",
        null
      ],
      [
        "캐릭터 응용 일러스트",
        "캐릭터의 성격과 장면을 응용 일러스트로 전개했습니다.",
        [
          "2019/halla-illustration-a",
          "2019/halla-illustration-b"
        ],
        null
      ]
    ],
    "spec": [
      [
        "작업 유형",
        "개인 캐릭터 공모전 작업"
      ],
      [
        "기여도",
        "디자인 100%"
      ]
    ],
    "collection": "2019",
    "sourcePages": [
      22,
      23
    ],
    "kind": "personal",
    "thumb": "thumbs/halla",
    "portrait": false,
    "imageStory": [
      "2019/halla-cover",
      "2019/halla-poster",
      "2019/halla-illustration-a",
      "2019/halla-illustration-b"
    ],
    "imageOnly": true
  },
  {
    "id": "mistertime",
    "title": "Rainbow trip · MR.TIME",
    "cat": "personal",
    "sub": "스마트워치 앱 · 배너 광고",
    "year": "2018",
    "period": "2018.03",
    "role": "디자인 100%",
    "desc": "시계를 보는 순간, 일상에서 여행으로.",
    "body": "스마트워치 인터페이스 제작 앱 MR.TIME의 개인 광고 작업입니다. 애플워치를 비행기의 창문처럼 표현해, 일상에 생기를 더하고 원하는 화면을 디자인한다는 의미를 담았습니다.",
    "image": "2019/mistertime-cover",
    "sections": [
      [
        "시계 화면을 여행의 창문으로",
        "항상 지니고 다니는 시계를 창문처럼 바라보는 시각적 비유로 광고를 구성했습니다.",
        null,
        null
      ],
      [
        "하나의 컨셉을 여러 장면으로",
        "다양한 풍경과 색상의 화면을 연속된 배너 장면으로 제작했습니다.",
        [
          "2019/mistertime-scene-01",
          "2019/mistertime-scene-02",
          "2019/mistertime-scene-03",
          "2019/mistertime-scene-04",
          "2019/mistertime-scene-05",
          "2019/mistertime-scene-06",
          "2019/mistertime-scene-07",
          "2019/mistertime-scene-08"
        ],
        null
      ]
    ],
    "spec": [
      [
        "작업 유형",
        "개인 배너 광고"
      ],
      [
        "기여도",
        "디자인 100%"
      ],
      [
        "서체",
        "Futura Lt BT · Sandoll Gothic Neo"
      ]
    ],
    "collection": "2019",
    "sourcePages": [
      24
    ],
    "kind": "personal",
    "thumb": "thumbs/mistertime",
    "portrait": false,
    "imageStory": [
      "2019/mistertime-cover",
      "2019/mistertime-scene-01",
      "2019/mistertime-scene-02",
      "2019/mistertime-scene-03",
      "2019/mistertime-scene-04",
      "2019/mistertime-scene-05",
      "2019/mistertime-scene-06",
      "2019/mistertime-scene-07",
      "2019/mistertime-scene-08"
    ],
    "imageOnly": true
  },
  {
    "id": "locknlock",
    "title": "Lock&Lock 매거진 광고",
    "cat": "personal",
    "sub": "지면을 넘기는 인터랙션 · 광고",
    "year": "2014",
    "period": "2014.03–04",
    "role": "아이디어 100% · 디자인 100%",
    "desc": "페이지를 넘기면 반찬이 용기 안으로.",
    "body": "식탁 위 반찬을 그대로 보관한다는 메시지를 지면의 동작으로 표현한 대학 광고 프로젝트입니다. OHP 필름에 인쇄한 반찬이 페이지를 넘길 때 용기에 맞춰 들어가도록 구성했습니다.",
    "image": "2019/locknlock-cover",
    "sections": [
      [
        "제품의 메시지를 지면의 행동으로",
        "식탁 위 반찬과 보관 용기를 연결해 제품의 쓰임을 전달하고자 했습니다.",
        null,
        null
      ],
      [
        "OHP 필름을 넘기는 경험",
        "투명한 필름을 넘기면서 반찬이 용기 안으로 들어가는 장면이 만들어지도록 디자인했습니다.",
        "2019/locknlock-page-turn",
        null
      ]
    ],
    "spec": [
      [
        "작업 유형",
        "대학 프로젝트 · 매거진 광고"
      ],
      [
        "기여도",
        "아이디어 100% · 디자인 100%"
      ],
      [
        "제작 방식",
        "OHP 필름 인쇄 · 페이지 넘김"
      ]
    ],
    "collection": "2019",
    "sourcePages": [
      25
    ],
    "kind": "university",
    "thumb": "thumbs/locknlock",
    "portrait": false,
    "imageStory": [
      "2019/locknlock-cover",
      "2019/locknlock-page-turn"
    ],
    "imageOnly": true
  }
];
