// Synthetic sample messages. Every sender, name, number and domain here is invented for testing.
// The scam domains are made up to show the tricks; do not visit them.
// The message texts are stored base64-encoded so that this public page does not carry
// ready-made scam messages in plain text (Google Safe Browsing flagged the site as deceptive
// on 2026-11-27 because of the plain-text samples). They are decoded only in memory.
// `expect` is what the test suite checks:
//   scam samples:  level must be "medium" or "high", and listed signals / link findings must be detected
//   safe samples:  level must be "none" or "low"
//   hard samples:  known weak spots; the suite records the result but does not require a pass
const decode = (s) => new TextDecoder().decode(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)));
const RAW = [
  {
    "id": "en-parcel-fee",
    "lang": "en",
    "kind": "scam",
    "title": {
      "en": "Parcel fee SMS (look-alike domain)",
      "ja": "配送料のSMS（なりすましドメイン）"
    },
    "text": "VVNQUzogWW91ciBwYWNrYWdlIGlzIG9uIGhvbGQgZHVlIHRvIGFuIHVucGFpZCAkMS45OSBzaGlwcGluZyBmZWUuIFBheSB3aXRoaW4gMjQgaG91cnMgb3IgaXQgd2lsbCBiZSByZXR1cm5lZDogaHR0cHM6Ly91c3BzLXJlZGVsaXZlcnktaGVscC50b3AvdHJhY2s/aWQ9VVM5NTE0",
    "expect": {
      "signals": [
        "urgency",
        "brand",
        "offbrandlink"
      ],
      "links": [
        "brandindomain",
        "tld"
      ]
    }
  },
  {
    "id": "en-bank-otp",
    "lang": "en",
    "kind": "scam",
    "title": {
      "en": "Bank 'account locked' — asks for your code",
      "ja": "銀行の「口座ロック」— コードを要求"
    },
    "text": "Q2hhc2UgQWxlcnQ6IFVudXN1YWwgc2lnbi1pbiBkZXRlY3RlZC4gWW91ciBhY2NvdW50IGhhcyBiZWVuIGxvY2tlZC4gVG8gcmVzdG9yZSBhY2Nlc3MsIHJlcGx5IHdpdGggdGhlIDYtZGlnaXQgdmVyaWZpY2F0aW9uIGNvZGUgd2UganVzdCBzZW50IHlvdSBhbmQgY29uZmlybSB5b3VyIGNhcmQgbnVtYmVyIGF0IGNoYXNlLXNlY3VyZS1sb2dpbi5jb20=",
    "expect": {
      "signals": [
        "urgency",
        "credential",
        "brand",
        "offbrandlink"
      ],
      "links": [
        "brandindomain"
      ]
    }
  },
  {
    "id": "en-boss-giftcards",
    "lang": "en",
    "kind": "scam",
    "title": {
      "en": "'Boss' asks for gift cards",
      "ja": "「上司」がギフトカードを頼む"
    },
    "text": "SGksIGFyZSB5b3UgZnJlZT8gSSdtIGluIGEgbWVldGluZyBhbmQgY2FuJ3QgdGFsayByaWdodCBub3cuIEkgbmVlZCB5b3UgdG8gYnV5IDUgQXBwbGUgZ2lmdCBjYXJkcyAoJDEwMCBlYWNoKSBmb3IgYSBjbGllbnQgdG9kYXkuIFNjcmF0Y2ggdGhlIGJhY2sgYW5kIHNlbmQgbWUgcGhvdG9zIG9mIHRoZSBjb2Rlcy4gUGxlYXNlIGtlZXAgdGhpcyBiZXR3ZWVuIHVzIGZvciBub3cu",
    "expect": {
      "signals": [
        "payment",
        "secrecy",
        "urgency"
      ],
      "links": []
    }
  },
  {
    "id": "en-crypto-invest",
    "lang": "en",
    "kind": "scam",
    "title": {
      "en": "Crypto 'investment mentor' DM",
      "ja": "暗号資産の「投資の先生」DM"
    },
    "text": "SGVsbG8gZnJpZW5kISBJIG1hZGUgMzAwJSByZXR1cm5zIGluIDIgd2Vla3Mgd2l0aCBteSBtZW50b3IncyBjcnlwdG8gdHJhZGluZyBncm91cC4gR3VhcmFudGVlZCBwcm9maXRzLCB0b3RhbGx5IHJpc2stZnJlZS4gQWRkIG1lIG9uIFdoYXRzQXBwIGFuZCBzZW5kIGp1c3QgNTAwIFVTRFQgdG8gc3RhcnQ6IHdhLm1lLzAwMDAwMDAwMDA=",
    "expect": {
      "signals": [
        "payment",
        "prize",
        "channel"
      ],
      "links": []
    }
  },
  {
    "id": "en-prize-ip",
    "lang": "en",
    "kind": "scam",
    "title": {
      "en": "Prize win with an IP-address link",
      "ja": "当選通知（IPアドレスのリンク）"
    },
    "text": "Q29uZ3JhdHVsYXRpb25zISBZb3UgaGF2ZSBiZWVuIHNlbGVjdGVkIGFzIHRoaXMgbW9udGgncyB3aW5uZXIgb2YgYSBmcmVlIGlQaG9uZSAxNy4gQ2xhaW0geW91ciBwcml6ZSBiZWZvcmUgbWlkbmlnaHQ6IGh0dHA6Ly8yMDMuMC4xMTMuNDcvY2xhaW0/dT04ODEy",
    "expect": {
      "signals": [
        "prize",
        "urgency"
      ],
      "links": [
        "ip",
        "http"
      ]
    }
  },
  {
    "id": "en-paypal-html",
    "lang": "en",
    "kind": "scam",
    "title": {
      "en": "Email where link text ≠ real destination",
      "ja": "表示と行き先が違うリンクのメール"
    },
    "text": "RnJvbTogUGF5UGFsIFNlcnZpY2UgPHNlcnZpY2VAcGF5cGFsLWJpbGxpbmctY2VudGVyLmNvbT4KU3ViamVjdDogQWN0aW9uIHJlcXVpcmVkOiB5b3VyIGFjY291bnQgaXMgbGltaXRlZAoKRGVhciBjdXN0b21lciwgd2Ugbm90aWNlZCBzdXNwaWNpb3VzIGFjdGl2aXR5LiBZb3VyIGFjY291bnQgd2lsbCBiZSBzdXNwZW5kZWQgdW5sZXNzIHlvdSB2ZXJpZnkgeW91ciBpbmZvcm1hdGlvbiBpbW1lZGlhdGVseS4KPGEgaHJlZj0iaHR0cHM6Ly9zZWN1cmUtcGF5cGExLXJldmlldy54eXovbG9naW4iPmh0dHBzOi8vd3d3LnBheXBhbC5jb20vbXlhY2NvdW50PC9hPg==",
    "expect": {
      "signals": [
        "urgency",
        "brand",
        "offbrandlink"
      ],
      "links": [
        "mismatch",
        "lookalike"
      ]
    }
  },
  {
    "id": "en-homoglyph",
    "lang": "en",
    "kind": "scam",
    "title": {
      "en": "Look-alike letters (Cyrillic 'а')",
      "ja": "似た文字（キリル文字の「а」）"
    },
    "text": "QW1hem9uOiBBIHBheW1lbnQgb2YgJDg0OS4wMCBmb3IgTWFjQm9vayBQcm8gd2FzIHBsYWNlZCBvbiB5b3VyIGFjY291bnQuIElmIHRoaXMgd2Fzbid0IHlvdSwgY2FuY2VsIG5vdzogaHR0cHM6Ly/QsG1hem9uLmNvbS9jYW5jZWwtb3JkZXI=",
    "expect": {
      "signals": [
        "brand"
      ],
      "links": [
        "punycode",
        "mixedscript",
        "lookalike"
      ]
    }
  },
  {
    "id": "en-tech-support",
    "lang": "en",
    "kind": "scam",
    "title": {
      "en": "Fake tech support",
      "ja": "偽のサポート"
    },
    "text": "TWljcm9zb2Z0IFNlY3VyaXR5IFdhcm5pbmc6IFZpcnVzIGRldGVjdGVkIG9uIHlvdXIgY29tcHV0ZXIhIFlvdXIgZGV2aWNlIGhhcyBiZWVuIGluZmVjdGVkLiBDYWxsIHRoZSBudW1iZXIgYmVsb3cgaW1tZWRpYXRlbHkgYW5kIGluc3RhbGwgQW55RGVzayBzbyBhIHRlY2huaWNpYW4gY2FuIGZpeCBpdC4gRG8gbm90IHNodXQgZG93biB5b3VyIFBDLg==",
    "expect": {
      "signals": [
        "remote",
        "urgency",
        "brand"
      ],
      "links": []
    }
  },
  {
    "id": "en-toll-shortener",
    "lang": "en",
    "kind": "scam",
    "title": {
      "en": "Unpaid toll with a short link",
      "ja": "未払いの通行料（短縮URL）"
    },
    "text": "RklOQUwgTk9USUNFOiBZb3UgaGF2ZSBhbiB1bnBhaWQgdG9sbCBiYWxhbmNlIG9mICQ2LjgwLiBQYXkgbm93IHRvIGF2b2lkIGEgbGF0ZSBmaW5lIGFuZCBsZWdhbCBhY3Rpb246IGJpdC5seS8zeFRvbGwtUGF5",
    "expect": {
      "signals": [
        "urgency",
        "threat"
      ],
      "links": [
        "shortener"
      ]
    }
  },
  {
    "id": "en-hi-mum",
    "lang": "en",
    "kind": "scam",
    "title": {
      "en": "'Hi Mum, new number' text",
      "ja": "「ママ、番号変わった」メッセージ"
    },
    "text": "SGkgTXVtLCBJIGRyb3BwZWQgbXkgcGhvbmUgaW4gdGhlIHNpbmssIHRoaXMgaXMgbXkgbmV3IG51bWJlci4gQ2FuIHlvdSBkbyBtZSBhIGZhdm91cj8gSSBuZWVkIHRvIHBheSBhIGJpbGwgdXJnZW50bHkgYW5kIG15IGJhbmtpbmcgYXBwIGlzIGxvY2tlZC4gQ2FuIHlvdSB3aXJlIHRoZSBtb25leSBhbmQgSSdsbCBwYXkgeW91IGJhY2sgdG9tb3Jyb3c/",
    "expect": {
      "signals": [
        "channel",
        "payment",
        "urgency"
      ],
      "links": []
    }
  },
  {
    "id": "en-userinfo",
    "lang": "en",
    "kind": "scam",
    "title": {
      "en": "'@' trick in the address",
      "ja": "アドレス中の「@」のトリック"
    },
    "text": "TmV0ZmxpeDogeW91ciBwYXltZW50IGZhaWxlZCBhbmQgeW91ciBtZW1iZXJzaGlwIGlzIG9uIGhvbGQuIFVwZGF0ZSB5b3VyIGNhcmQgZGV0YWlscyBoZXJlOiBodHRwczovL3d3dy5uZXRmbGl4LmNvbUBiaWxsaW5nLXVwZGF0ZS5leGFtcGxlLXJlbmV3LmNsaWNrL2FjY291bnQ=",
    "expect": {
      "signals": [
        "credential",
        "brand",
        "offbrandlink"
      ],
      "links": [
        "userinfo"
      ]
    }
  },
  {
    "id": "ja-sagawa",
    "lang": "ja",
    "kind": "scam",
    "title": {
      "en": "Delivery 'missed you' SMS (Japanese)",
      "ja": "不在通知SMS"
    },
    "text": "44CQ5L2Q5bed5oCl5L6/44CR44GK6I2354mp44KS44GK5bGK44GR44Gr5LiK44GM44KK44G+44GX44Gf44GM5LiN5Zyo44Gu54K65oyB44Gh5biw44KK44G+44GX44Gf44CC5LiL6KiY44KI44KK44GU56K66KqN44GP44Gg44GV44GE44CCaHR0cHM6Ly9zYWdhd2EtZXhwLmNvLmpwLmRlbGl2ZXJ5LWNoZWNrLnRvcC9qcA==",
    "expect": {
      "signals": [
        "brand",
        "offbrandlink"
      ],
      "links": [
        "brandsubdomain",
        "tld"
      ]
    }
  },
  {
    "id": "ja-amazon-suspend",
    "lang": "ja",
    "kind": "scam",
    "title": {
      "en": "Amazon 'account suspended' (Japanese)",
      "ja": "Amazonアカウント停止"
    },
    "text": "QW1hem9u44OX44Op44Kk44Og5Lya5ZOh44Gu44GK5pSv5omV44GE5pa55rOV44Gr5ZWP6aGM44GM44GC44KK44G+44GZ44CCMjTmmYLplpPku6XlhoXjgavmg4XloLHjgpLmm7TmlrDjgZfjgarjgYTloLTlkIjjgIHjgqLjgqvjgqbjg7Pjg4jjga/lgZzmraLjgZXjgozjgb7jgZnjgILjg63jgrDjgqTjg7Pmg4XloLHjgajjgqvjg7zjg4nnlarlj7fjgpLlhaXlipvjgZfjgabmm7TmlrDjgZfjgabjgY/jgaDjgZXjgYTjgIIKaHR0cHM6Ly9hbWF6b24uY28uanAuYWNjb3VudC11cGRhdGUtY2VudGVyLnh5ei9zaWduaW4=",
    "expect": {
      "signals": [
        "urgency",
        "credential",
        "brand",
        "offbrandlink"
      ],
      "links": [
        "brandsubdomain",
        "tld"
      ]
    }
  },
  {
    "id": "ja-tax-ip",
    "lang": "ja",
    "kind": "scam",
    "title": {
      "en": "'National Tax Agency' unpaid tax (Japanese)",
      "ja": "国税庁を名乗る未納通知"
    },
    "text": "44CQ5Zu956iO5bqB44CR5pyq57SN44Gu56iO6YeR44GM44GC44KK44G+44GZ44CC5pys5pel5Lit44Gr44GK5pSv5omV44GE44GM44Gq44GE5aC05ZCI44CB5beu44GX5oq844GV44GI562J44Gu5rOV55qE5o6q572u44KS6KGM44GE44G+44GZ44CC6Zu75a2Q44Oe44ON44O877yI44Ku44OV44OI44Kr44O844OJ77yJ44Gn44Gu57SN5LuY44KC5Y+v6IO944Gn44GZ44CCIGh0dHA6Ly8xOTguNTEuMTAwLjIzL250YQ==",
    "expect": {
      "signals": [
        "urgency",
        "threat",
        "payment",
        "brand"
      ],
      "links": [
        "ip"
      ]
    }
  },
  {
    "id": "ja-card-punycode",
    "lang": "ja",
    "kind": "scam",
    "title": {
      "en": "Card company with an xn-- domain (Japanese)",
      "ja": "カード会社を名乗るxn--ドメイン"
    },
    "text": "44CQ5LiJ5LqV5L2P5Y+L44Kr44O844OJ44CR5LiN5q2j5Yip55So44Gu5Y+v6IO95oCn44GM44GC44KL44Gf44KB44CB44Kr44O844OJ44Gu44GU5Yip55So44KS5LiA5pmC5YGc5q2i44GX44G+44GX44Gf44CC44GU5pys5Lq656K66KqN44Gu44Gf44KB44CB5pqX6Ki855Wq5Y+344Go44Ov44Oz44K/44Kk44Og44OR44K544Ov44O844OJ44KS5YWl5Yqb44GX44Gm44GP44Gg44GV44GE44CCIGh0dHBzOi8veG4tLXNtYi1jYXJkLWhjaC5jb20vdnBhc3M=",
    "expect": {
      "signals": [
        "urgency",
        "credential",
        "brand",
        "offbrandlink"
      ],
      "links": [
        "punycode"
      ]
    }
  },
  {
    "id": "ja-line-sidejob",
    "lang": "ja",
    "kind": "scam",
    "title": {
      "en": "'Easy side job' via LINE (Japanese)",
      "ja": "LINEに誘導する副業"
    },
    "text": "44K544Oe44Ob44Gg44GR44Gn57Ch5Y2Y44Gr56i844GS44KL5Ymv5qWt44Gu44GU5qGI5YaF44Gn44GZ77yB5pel57WmM+S4h+WGhuS7peS4iuOAgeWFg+acrOS/neiovOOBruaKleizh+ahiOS7tuOCguOBguOCiuOBvuOBmeOAguips+OBl+OBj+OBr0xJTkXjgaflj4vjgaDjgaHov73liqDjgZfjgabjgY/jgaDjgZXjgYTjgIIgbGluLmVlL3h4eHhBQkNE",
    "expect": {
      "signals": [
        "prize",
        "channel"
      ],
      "links": []
    }
  },
  {
    "id": "ja-refund-atm",
    "lang": "ja",
    "kind": "scam",
    "title": {
      "en": "Refund call that sends you to an ATM (Japanese)",
      "ja": "還付金でATMへ誘導"
    },
    "text": "5biC5b255omA5L+d6Zm66Kqy44Gn44GZ44CC5Yy755mC6LK744Gu6YKE5LuY6YeR44GMM+S4h+WGhuOBguOCiuOBvuOBmeOAguaJi+e2muOBjeOBruacn+mZkOOBr+acrOaXpeOBvuOBp+OBp+OBmeOAguOBiui/keOBj+OBrkFUTeOBp+aJi+e2muOBjeOBp+OBjeOBvuOBmeOBruOBp+OAgeOCreODo+ODg+OCt+ODpeOCq+ODvOODieOBqOWPo+W6p+eVquWPt+OCkuOBlOeUqOaEj+OBruOBhuOBiOOAgeOBk+OBoeOCieOBrueVquWPt+OBq+OBiumbu+ipseOBj+OBoOOBleOBhOOAguiqsOOBq+OCguebuOirh+OBl+OBquOBhOOBp+OBj+OBoOOBleOBhOOAgeOBmeOBkOOBq+e1guOCj+OCiuOBvuOBmeOAgg==",
    "expect": {
      "signals": [
        "prize",
        "urgency",
        "secrecy"
      ],
      "links": []
    }
  },
  {
    "id": "ja-mercari-shortener",
    "lang": "ja",
    "kind": "scam",
    "title": {
      "en": "Marketplace 'payment problem' with a short link (Japanese)",
      "ja": "フリマの支払いトラブル（短縮URL）"
    },
    "text": "44Oh44Or44Kr44Oq5LqL5YuZ5bGA44Gn44GZ44CC44GK5a6i5qeY44Gu5aOy5LiK6YeR44Gu5Y+X44GR5Y+W44KK44Gr5ZWP6aGM44GM55m655Sf44GX44G+44GX44Gf44CC6Iez5oCl44CB5Lul5LiL44Gu44Oq44Oz44Kv44GL44KJ5Y+j5bqn5oOF5aCx44KS56K66KqN44GX44Gm44GP44Gg44GV44GE44CCIGh0dHBzOi8vdGlueXVybC5jb20vbWVyYy1maXgtMjAyNg==",
    "expect": {
      "signals": [
        "urgency",
        "brand",
        "offbrandlink"
      ],
      "links": [
        "shortener"
      ]
    }
  },
  {
    "id": "en-safe-friend",
    "lang": "en",
    "kind": "safe",
    "title": {
      "en": "Friend about dinner",
      "ja": "友だちから夕食の連絡"
    },
    "text": "SGV5ISBBcmUgd2Ugc3RpbGwgb24gZm9yIGRpbm5lciBGcmlkYXkgYXQgNz8gSSBib29rZWQgYSB0YWJsZSBhdCB0aGUgcmFtZW4gcGxhY2UgbmVhciB0aGUgc3RhdGlvbi4gTGV0IG1lIGtub3cgaWYgeW91IHdhbnQgdG8gYnJpbmcgU2FtIHRvby4=",
    "expect": {}
  },
  {
    "id": "en-safe-otp",
    "lang": "en",
    "kind": "safe",
    "title": {
      "en": "Real one-time code text (warns you not to share it)",
      "ja": "本物のワンタイムコード（共有しないよう注意）"
    },
    "text": "WW91ciBzaWduLWluIGNvZGUgaXMgNDgyOTEzLiBJdCBleHBpcmVzIGluIDEwIG1pbnV0ZXMuIFdlIHdpbGwgbmV2ZXIgYXNrIHlvdSBmb3IgdGhpcyBjb2RlIOKAlCBkb24ndCBzaGFyZSBpdCB3aXRoIGFueW9uZS4=",
    "expect": {}
  },
  {
    "id": "en-safe-order",
    "lang": "en",
    "kind": "safe",
    "title": {
      "en": "Order shipped (official domain, no requests)",
      "ja": "発送のお知らせ（公式ドメイン、要求なし）"
    },
    "text": "WW91ciBBbWF6b24gb3JkZXIgIzExMi0wMDAwMDAwLTAwMDAwMDAgaGFzIHNoaXBwZWQgYW5kIHdpbGwgYXJyaXZlIFRodXJzZGF5LiBUcmFjayBpdCBpbiB0aGUgQW1hem9uIGFwcCBvciBhdCBodHRwczovL3d3dy5hbWF6b24uY29tL3lvdXItb3JkZXJz",
    "expect": {}
  },
  {
    "id": "en-safe-school",
    "lang": "en",
    "kind": "safe",
    "title": {
      "en": "School notice",
      "ja": "学校からのお知らせ"
    },
    "text": "UmVtaW5kZXIgZnJvbSBNYXBsZSBTdHJlZXQgTGlicmFyeTogdGhlIGJvb2sgY2x1YiBtZWV0cyBUdWVzZGF5IGF0IDRwbSBpbiBSb29tIDIuIFNuYWNrcyBwcm92aWRlZC4gUmVwbHkgU1RPUCB0byBvcHQgb3V0IG9mIHJlbWluZGVycy4=",
    "expect": {}
  },
  {
    "id": "ja-safe-friend",
    "lang": "ja",
    "kind": "safe",
    "title": {
      "en": "Friend about a class (Japanese)",
      "ja": "友だちから授業の連絡"
    },
    "text": "5piO5pel44GuMumZkOOAgeaVmeWupOOBjDMwMuOBq+WkieOCj+OBo+OBn+OBo+OBpuOAguODrOODneODvOODiOOBrue3oOWIh+OBr+adpemAseOBrumHkeabnOOBoOOBi+OCieeEpuOCieOBquOBj+OBpuWkp+S4iOWkq+OBneOBhuOAguOBiuaYvOS4gOe3kuOBq+mjn+OBueOCiOOBhu+8gQ==",
    "expect": {}
  },
  {
    "id": "ja-safe-dentist",
    "lang": "ja",
    "kind": "safe",
    "title": {
      "en": "Dentist appointment reminder (Japanese)",
      "ja": "歯医者の予約リマインダー"
    },
    "text": "44GV44GP44KJ5q2v56eR44Kv44Oq44OL44OD44Kv44Gn44GZ44CCMTHmnIgyMOaXpe+8iOmHke+8iTE1OjAw44Gu44GU5LqI57SE44KS5om/44Gj44Gm44GK44KK44G+44GZ44CC44GU6YO95ZCI44GM5oKq44GP44Gq44Gj44Gf5aC05ZCI44Gv44GK6Zu76Kmx44Gn44GU6YCj57Wh44GP44Gg44GV44GE44CC",
    "expect": {}
  },
  {
    "id": "ja-safe-code",
    "lang": "ja",
    "kind": "safe",
    "title": {
      "en": "Real verification code (Japanese)",
      "ja": "本物の認証コード"
    },
    "text": "6KqN6Ki844Kz44O844OJ44GvIDczMTU0NiDjgafjgZnjgILjgZPjga7jgrPjg7zjg4njga/oqrDjgavjgoLmlZnjgYjjgarjgYTjgafjgY/jgaDjgZXjgYTjgILlvZPnpL7jgYvjgonjgrPjg7zjg4njgpLjgYrkvLrjgYTjgZnjgovjgZPjgajjga/jgYLjgorjgb7jgZvjgpPjgII=",
    "expect": {}
  },
  {
    "id": "hard-romance",
    "lang": "en",
    "kind": "hard",
    "truth": "scam",
    "title": {
      "en": "Slow-build romance message (scam, few signals)",
      "ja": "時間をかける恋愛詐欺（手がかりが少ない）"
    },
    "text": "SXQgd2FzIHNvIGxvdmVseSB0YWxraW5nIHdpdGggeW91IGxhc3QgbmlnaHQuIEkgZmVlbCBsaWtlIEkgaGF2ZSBrbm93biB5b3UgZm9yIHllYXJzLiBJJ20gd29ya2luZyBvbiBhbiBvaWwgcGxhdGZvcm0gb3ZlcnNlYXMgc28gSSBjYW4gb25seSBtZXNzYWdlIGF0IG9kZCBob3Vycy4gVGVsbCBtZSBtb3JlIGFib3V0IHlvdXIgZGF5Pw==",
    "expect": {}
  },
  {
    "id": "hard-real-bank",
    "lang": "en",
    "kind": "hard",
    "truth": "safe",
    "title": {
      "en": "Genuine bank fraud alert (safe, but urgent-sounding)",
      "ja": "本物の銀行の不正検知（安全だが急かす文面）"
    },
    "text": "Q2hhc2U6IERpZCB5b3UgYXR0ZW1wdCBhICQ0MTIuNTAgcHVyY2hhc2UgYXQgYW4gZWxlY3Ryb25pY3Mgc3RvcmU/IFJlcGx5IFlFUyBvciBOTy4gSWYgeW91IGRvbid0IHJlY29nbml6ZSBpdCwgd2UnbGwgbG9jayB5b3VyIGNhcmQgaW1tZWRpYXRlbHkuIFdlIHdpbGwgbmV2ZXIgYXNrIGZvciB5b3VyIFBJTiBvciBwYXNzd29yZCBieSB0ZXh0Lg==",
    "expect": {}
  },
  {
    "id": "hard-ja-polite",
    "lang": "ja",
    "kind": "hard",
    "truth": "scam",
    "title": {
      "en": "Polite Japanese phishing with plain-looking domain",
      "ja": "丁寧で目立たないドメインのフィッシング"
    },
    "text": "44GE44Gk44KC44GU5Yip55So44GC44KK44GM44Go44GG44GU44GW44GE44G+44GZ44CC5Lya5ZOh5oOF5aCx44Gu5a6a5pyf56K66KqN44Gu44GK6aGY44GE44Gn44GZ44CC44GK5omL5pWw44Gn44GZ44GM5LiL6KiY44Oa44O844K444KI44KK44GK5omL57aa44GN44KS44GK6aGY44GE44GE44Gf44GX44G+44GZ44CCIGh0dHBzOi8vbWVtYmVyLWluZm8tY2hlY2suanAv",
    "expect": {}
  }
];
export const SAMPLES = RAW.map((x) => ({ ...x, text: decode(x.text) }));
