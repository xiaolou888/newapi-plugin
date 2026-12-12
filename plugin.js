export const meta = {
  "apiVersion": 1,
  "key": "22222",
  "name": "22222",
  "icon": "text",
  "description": "22222",
  "version": "1.2.261212",
  "author": {
    "name": "ZZH"
  },
  "models": [
    "gpt-image-2",
    "gpt-image-2-2K",
    "gpt-image-2-4K",
    "gpt-image-2.5",
    "gpt-image-2.6",
    "gpt-image-2.6-2K",
    "gpt-image-2.6-4K",
    "gpt-image-2.6-gif",
    "nano_banana_2",
    "nano-banana-2.1",
    "nano-banana-2.1-2K",
    "nano-banana-2.1-4K",
    "gemini-3.1-flash-image",
    "gemini-3-pro-image",
    "gemini-nano-banana-2.1",
    "nano_banana_2-2K",
    "nano_banana_2-4K",
    "nano_banana_pro-1K",
    "nano_banana_pro-2K",
    "nano_banana_pro-4K",
    "gemini-nano-banana-3",
    "omni_flash-10s",
    "omni_flash-10s-fl",
    "omni_flash-hd-10s",
    "omni_flash-hd-10s-fl",
    "omni_1_2_flash-10s",
    "omni_1_2_flash-10s-fl",
    "omni_1_2_flash-hd-10s",
    "omni_1_2_flash-hd-10s-fl",
    "omni_1_2_flash-15s",
    "omni_flash",
    "veo_3_1-lite",
    "veo_3_1-lite-fl",
    "veo_3_1-lite-hd",
    "veo_3_1-lite-hd-fl",
    "veo_3_1-fast",
    "muse-video",
    "veo_3_1-fast-fl",
    "muse-video-fl",
    "grok-imagine-video-1.5",
    "grok-imagine-video-1.5-lite",
    "grok-imagine-video-1.5-fast",
    "seedance-2.0",
    "seedance-2.0-fast",
    "seedance-2.5",
    "seedance-2.5-10s",
    "seedance-2.5-15s",
    "seedance-2.5-30s",
    "seedance-2.0-mini",
    "minimax-h3-max",
    "minimax-h3",
    "minimax-h3-fast"
  ],
  "fetchMode": "per_task",
  "protocols": [
    "openai_video",
    {
      "name": "openai_image",
      "models": [
        "gpt-image-2",
        "gpt-image-2-2K",
        "gpt-image-2-4K",
        "gpt-image-2.5",
        "gpt-image-2.6",
        "gpt-image-2.6-2K",
        "gpt-image-2.6-4K",
        "gpt-image-2.6-gif",
        "nano_banana_2",
        "nano-banana-2.1",
        "nano-banana-2.1-2K",
        "nano-banana-2.1-4K",
        "gemini-3.1-flash-image",
        "gemini-3-pro-image",
        "gemini-nano-banana-2.1",
        "nano_banana_2-2K",
        "nano_banana_2-4K",
        "nano_banana_pro-1K",
        "nano_banana_pro-2K",
        "nano_banana_pro-4K",
        "gemini-nano-banana-3"
      ]
    },
    {
      "name": "openai_responses",
      "models": [
        "gpt-image-2",
        "gpt-image-2-2K",
        "gpt-image-2-4K",
        "gpt-image-2.5",
        "gpt-image-2.6",
        "gpt-image-2.6-2K",
        "gpt-image-2.6-4K",
        "gpt-image-2.6-gif",
        "nano_banana_2",
        "nano-banana-2.1",
        "nano-banana-2.1-2K",
        "nano-banana-2.1-4K",
        "gemini-3.1-flash-image",
        "gemini-3-pro-image",
        "gemini-nano-banana-2.1",
        "nano_banana_2-2K",
        "nano_banana_2-4K",
        "nano_banana_pro-1K",
        "nano_banana_pro-2K",
        "nano_banana_pro-4K",
        "gemini-nano-banana-3"
      ],
      "supports": [
        "sync"
      ]
    }
  ],
  "relay": [
    {
      "incoming_path": "/v1/chat/completions",
      "upstream_path": "http://172.28.0.1:3007/v1/sync-bridge/relay/execute",
      "converter": "plugin",
      "models": [
        "gpt-image-2",
        "gpt-image-2-2K",
        "gpt-image-2-4K",
        "gpt-image-2.5",
        "gpt-image-2.6",
        "gpt-image-2.6-2K",
        "gpt-image-2.6-4K",
        "gpt-image-2.6-gif",
        "nano_banana_2",
        "nano-banana-2.1",
        "nano-banana-2.1-2K",
        "nano-banana-2.1-4K",
        "gemini-3.1-flash-image",
        "gemini-3-pro-image",
        "gemini-nano-banana-2.1",
        "nano_banana_2-2K",
        "nano_banana_2-4K",
        "nano_banana_pro-1K",
        "nano_banana_pro-2K",
        "nano_banana_pro-4K",
        "gemini-nano-banana-3",
        "omni_flash-10s",
        "omni_flash-10s-fl",
        "omni_flash-hd-10s",
        "omni_flash-hd-10s-fl",
        "omni_1_2_flash-10s",
        "omni_1_2_flash-10s-fl",
        "omni_1_2_flash-hd-10s",
        "omni_1_2_flash-hd-10s-fl",
        "omni_1_2_flash-15s",
        "omni_flash",
        "veo_3_1-lite",
        "veo_3_1-lite-fl",
        "veo_3_1-lite-hd",
        "veo_3_1-lite-hd-fl",
        "veo_3_1-fast",
        "muse-video",
        "veo_3_1-fast-fl",
        "muse-video-fl",
        "grok-imagine-video-1.5",
        "grok-imagine-video-1.5-lite",
        "grok-imagine-video-1.5-fast",
        "seedance-2.0",
        "seedance-2.0-fast",
        "seedance-2.5",
        "seedance-2.5-10s",
        "seedance-2.5-15s",
        "seedance-2.5-30s",
        "seedance-2.0-mini",
        "minimax-h3-max",
        "minimax-h3",
        "minimax-h3-fast"
      ],
      "auth": {
        "type": "header",
        "name": "X-Upstream-Api-Key",
        "value": "{api_key}"
      }
    },
    {
      "incoming_path": "/v1beta/models/{model}:generateContent",
      "upstream_path": "http://172.28.0.1:3007/v1/sync-bridge/relay/execute",
      "converter": "plugin",
      "models": [
        "gpt-image-2",
        "gpt-image-2-2K",
        "gpt-image-2-4K",
        "gpt-image-2.5",
        "gpt-image-2.6",
        "gpt-image-2.6-2K",
        "gpt-image-2.6-4K",
        "gpt-image-2.6-gif",
        "nano_banana_2",
        "nano-banana-2.1",
        "nano-banana-2.1-2K",
        "nano-banana-2.1-4K",
        "gemini-3.1-flash-image",
        "gemini-3-pro-image",
        "gemini-nano-banana-2.1",
        "nano_banana_2-2K",
        "nano_banana_2-4K",
        "nano_banana_pro-1K",
        "nano_banana_pro-2K",
        "nano_banana_pro-4K",
        "gemini-nano-banana-3",
        "omni_flash-10s",
        "omni_flash-10s-fl",
        "omni_flash-hd-10s",
        "omni_flash-hd-10s-fl",
        "omni_1_2_flash-10s",
        "omni_1_2_flash-10s-fl",
        "omni_1_2_flash-hd-10s",
        "omni_1_2_flash-hd-10s-fl",
        "omni_1_2_flash-15s",
        "omni_flash",
        "veo_3_1-lite",
        "veo_3_1-lite-fl",
        "veo_3_1-lite-hd",
        "veo_3_1-lite-hd-fl",
        "veo_3_1-fast",
        "muse-video",
        "veo_3_1-fast-fl",
        "muse-video-fl",
        "grok-imagine-video-1.5",
        "grok-imagine-video-1.5-lite",
        "grok-imagine-video-1.5-fast",
        "seedance-2.0",
        "seedance-2.0-fast",
        "seedance-2.5",
        "seedance-2.5-10s",
        "seedance-2.5-15s",
        "seedance-2.5-30s",
        "seedance-2.0-mini",
        "minimax-h3-max",
        "minimax-h3",
        "minimax-h3-fast"
      ],
      "auth": {
        "type": "header",
        "name": "X-Upstream-Api-Key",
        "value": "{api_key}"
      }
    }
  ],
  "allowedHosts": [
    "zygapi.com",
    "172.28.0.1:3007"
  ],
  "auth": "api_key",
  "usageProfiles": [
    {
      "models": [
        "omni_flash-10s",
        "omni_flash-10s-fl",
        "omni_1_2_flash-10s",
        "omni_1_2_flash-10s-fl",
        "omni_1_2_flash-hd-10s",
        "omni_1_2_flash-hd-10s-fl",
        "omni_1_2_flash-15s",
        "veo_3_1-lite",
        "veo_3_1-lite-fl",
        "veo_3_1-fast",
        "veo_3_1-fast-fl"
      ],
      "schema": {
        "resolution": {
          "enum": [
            "720p"
          ],
          "description": "视频分辨率"
        },
        "request_count": {
          "type": "number",
          "unit": "count",
          "unitLabel": "次",
          "description": "视频生成价格"
        }
      }
    },
    {
      "models": [
        "omni_flash-hd-10s",
        "omni_flash-hd-10s-fl",
        "veo_3_1-lite-hd",
        "veo_3_1-lite-hd-fl"
      ],
      "schema": {
        "resolution": {
          "enum": [
            "1080p"
          ],
          "description": "视频分辨率"
        },
        "request_count": {
          "type": "number",
          "unit": "count",
          "unitLabel": "次",
          "description": "视频生成价格"
        }
      }
    },
    {
      "models": [
        "omni_flash",
        "muse-video",
        "muse-video-fl"
      ],
      "schema": {
        "resolution": {
          "enum": [
            "720p",
            "1080p"
          ],
          "description": "视频分辨率"
        },
        "seconds": {
          "type": "number",
          "unit": "second",
          "description": "视频生成单价"
        }
      }
    },
    {
      "models": [
        "grok-imagine-video-1.5",
        "grok-imagine-video-1.5-lite",
        "grok-imagine-video-1.5-fast",
        "seedance-2.5-10s",
        "seedance-2.5-15s",
        "seedance-2.5-30s"
      ],
      "schema": {
        "resolution": {
          "enum": [
            "480p",
            "720p"
          ],
          "description": "视频分辨率"
        },
        "request_count": {
          "type": "number",
          "unit": "count",
          "unitLabel": "次",
          "description": "视频生成价格"
        }
      }
    },
    {
      "models": [
        "seedance-2.0",
        "seedance-2.0-fast",
        "seedance-2.5"
      ],
      "schema": {
        "resolution": {
          "enum": [
            "480p",
            "720p"
          ],
          "description": "视频分辨率"
        },
        "seconds": {
          "type": "number",
          "unit": "second",
          "description": "视频生成单价"
        }
      }
    },
    {
      "models": [
        "seedance-2.0-mini"
      ],
      "schema": {
        "resolution": {
          "enum": [
            "480p"
          ],
          "description": "视频分辨率"
        },
        "seconds": {
          "type": "number",
          "unit": "second",
          "description": "视频生成单价"
        }
      }
    },
    {
      "models": [
        "minimax-h3-max",
        "minimax-h3",
        "minimax-h3-fast"
      ],
      "schema": {
        "resolution": {
          "enum": [
            "480p",
            "768p"
          ],
          "description": "视频分辨率"
        },
        "seconds": {
          "type": "number",
          "unit": "second",
          "description": "视频生成单价"
        }
      }
    },
    {
      "models": [
        "gpt-image-2",
        "gpt-image-2.5",
        "nano-banana-2.1",
        "nano_banana_pro-1K"
      ],
      "schema": {
        "resolution": {
          "enum": [
            "1K"
          ],
          "description": "图片分辨率"
        },
        "image_count": {
          "type": "number",
          "unit": "count",
          "unitLabel": "张",
          "description": "图片生成单价"
        }
      }
    },
    {
      "models": [
        "gpt-image-2-2K",
        "gpt-image-2.6-2K",
        "nano-banana-2.1-2K",
        "nano_banana_2-2K",
        "nano_banana_pro-2K"
      ],
      "schema": {
        "resolution": {
          "enum": [
            "2K"
          ],
          "description": "图片分辨率"
        },
        "image_count": {
          "type": "number",
          "unit": "count",
          "unitLabel": "张",
          "description": "图片生成单价"
        }
      }
    },
    {
      "models": [
        "gpt-image-2-4K",
        "gpt-image-2.6-4K",
        "nano-banana-2.1-4K",
        "nano_banana_2-4K",
        "nano_banana_pro-4K"
      ],
      "schema": {
        "resolution": {
          "enum": [
            "4K"
          ],
          "description": "图片分辨率"
        },
        "image_count": {
          "type": "number",
          "unit": "count",
          "unitLabel": "张",
          "description": "图片生成单价"
        }
      }
    },
    {
      "models": [
        "gpt-image-2.6",
        "gpt-image-2.6-gif",
        "nano_banana_2",
        "gemini-3.1-flash-image",
        "gemini-3-pro-image",
        "gemini-nano-banana-2.1"
      ],
      "schema": {
        "resolution": {
          "enum": [
            "1K",
            "2K",
            "4K"
          ],
          "description": "图片分辨率"
        },
        "image_count": {
          "type": "number",
          "unit": "count",
          "unitLabel": "张",
          "description": "图片生成单价"
        }
      }
    },
    {
      "models": [
        "gemini-nano-banana-3"
      ],
      "schema": {
        "resolution": {
          "enum": [
            "1K",
            "2K",
            "4K",
            "8K"
          ],
          "description": "图片分辨率"
        },
        "image_count": {
          "type": "number",
          "unit": "count",
          "unitLabel": "张",
          "description": "图片生成单价"
        }
      }
    }
  ]
};

const OSS_URL = "";
// 比例表：手改像素或后缀只改这里。
const RATIO_MAP = {
  "1:1": {
    "1K": "1024x1024",
    "2K": "2048x2048",
    "4K": "2880x2880",
    "8K": "8192x8192",
    "suffixAxis": "1x1",  // 拼成 xxx-1x1
    "suffixSlash": "1/1",  // 拼成 xxx-1/1
    "suffixColon": "1:1",  // 拼成 xxx-1:1
    "videoEnabled": false
  },
  "16:9": {
    "1K": "1280x720",
    "2K": "2560x1440",
    "4K": "3840x2160",
    "8K": "10880x6120",
    "suffixAxis": "16x9",  // 拼成 xxx-16x9
    "suffixSlash": "16/9",  // 拼成 xxx-16/9
    "suffixColon": "16:9",  // 拼成 xxx-16:9
    "videoEnabled": true
  },
  "9:16": {
    "1K": "720x1280",
    "2K": "1440x2560",
    "4K": "2160x3840",
    "8K": "6120x10880",
    "suffixAxis": "9x16",  // 拼成 xxx-9x16
    "suffixSlash": "9/16",  // 拼成 xxx-9/16
    "suffixColon": "9:16",  // 拼成 xxx-9:16
    "videoEnabled": true
  },
  "4:3": {
    "1K": "1152x864",
    "2K": "2304x1728",
    "4K": "3264x2448",
    "8K": "9344x7008",
    "suffixAxis": "4x3",  // 拼成 xxx-4x3
    "suffixSlash": "4/3",  // 拼成 xxx-4/3
    "suffixColon": "4:3",  // 拼成 xxx-4:3
    "videoEnabled": false
  },
  "3:4": {
    "1K": "864x1152",
    "2K": "1728x2304",
    "4K": "2448x3264",
    "8K": "7008x9344",
    "suffixAxis": "3x4",  // 拼成 xxx-3x4
    "suffixSlash": "3/4",  // 拼成 xxx-3/4
    "suffixColon": "3:4",  // 拼成 xxx-3:4
    "videoEnabled": false
  },
  "3:2": {
    "1K": "1248x832",
    "2K": "2496x1664",
    "4K": "3504x2336",
    "8K": "9984x6656",
    "suffixAxis": "3x2",  // 拼成 xxx-3x2
    "suffixSlash": "3/2",  // 拼成 xxx-3/2
    "suffixColon": "3:2",  // 拼成 xxx-3:2
    "videoEnabled": false
  },
  "2:3": {
    "1K": "832x1248",
    "2K": "1664x2496",
    "4K": "2336x3504",
    "8K": "6656x9984",
    "suffixAxis": "2x3",  // 拼成 xxx-2x3
    "suffixSlash": "2/3",  // 拼成 xxx-2/3
    "suffixColon": "2:3",  // 拼成 xxx-2:3
    "videoEnabled": false
  },
  "5:4": {
    "1K": "1120x896",
    "2K": "2240x1792",
    "4K": "3200x2560",
    "8K": "9216x7424",
    "suffixAxis": "5x4",  // 拼成 xxx-5x4
    "suffixSlash": "5/4",  // 拼成 xxx-5/4
    "suffixColon": "5:4",  // 拼成 xxx-5:4
    "videoEnabled": false
  },
  "4:5": {
    "1K": "896x1120",
    "2K": "1792x2240",
    "4K": "2560x3200",
    "8K": "7424x9216",
    "suffixAxis": "4x5",  // 拼成 xxx-4x5
    "suffixSlash": "4/5",  // 拼成 xxx-4/5
    "suffixColon": "4:5",  // 拼成 xxx-4:5
    "videoEnabled": false
  },
  "21:9": {
    "1K": "1456x624",
    "2K": "3024x1296",
    "4K": "3696x1584",
    "8K": "12288x5120",
    "suffixAxis": "21x9",  // 拼成 xxx-21x9
    "suffixSlash": "21/9",  // 拼成 xxx-21/9
    "suffixColon": "21:9",  // 拼成 xxx-21:9
    "videoEnabled": false
  },
  "1:4": {
    "1K": "512×2048",
    "2K": "1024×4096",
    "4K": "2048×8192",
    "8K": "4096x16384",
    "suffixAxis": "1x4",  // 拼成 xxx-1x4
    "suffixSlash": "1/4",  // 拼成 xxx-1/4
    "suffixColon": "1:4",  // 拼成 xxx-1:4
    "videoEnabled": false
  },
  "4:1": {
    "1K": "2048×512",
    "2K": "4096×1024",
    "4K": "8192×2048",
    "8K": "16384x4096",
    "suffixAxis": "4x1",  // 拼成 xxx-4x1
    "suffixSlash": "4/1",  // 拼成 xxx-4/1
    "suffixColon": "4:1",  // 拼成 xxx-4:1
    "videoEnabled": false
  },
  "1:8": {
    "1K": "768×6144",
    "2K": "768×6144",
    "4K": "1536×12288",
    "8K": "2816x22528",
    "suffixAxis": "1x8",  // 拼成 xxx-1x8
    "suffixSlash": "1/8",  // 拼成 xxx-1/8
    "suffixColon": "1:8",  // 拼成 xxx-1:8
    "videoEnabled": false
  },
  "8:1": {
    "1K": "3072×384",
    "2K": "12288×1536",
    "4K": "12288×1536",
    "8K": "22528x2816",
    "suffixAxis": "8x1",  // 拼成 xxx-8x1
    "suffixSlash": "8/1",  // 拼成 xxx-8/1
    "suffixColon": "8:1",  // 拼成 xxx-8:1
    "videoEnabled": false
  }
};
// 通道协议。上游成功地址改 resultPath；模型映射改下面 models。
const PROFILE = {
  "downstreamImageSync": true,
  "downstreamChatSync": true,
  "downstreamGeminiSync": true,
  "downstreamGeminiOutputMode": "inline_data",
  "downstreamIncludeVideo": true,
  "downstreamFastVideoTest": true,
  "ossUrl": "",
  "ossTimeoutSeconds": 15,
  "ossAttempts": 3,
  "ossMaxFailures": 5,
  "ossFailureAction": "fallback_success",
  "mediaProxyBaseUrl": "https://zygapi.com/agent-api",
  "upstreamSecondaryPath": "cdn_url",
  "ossResultPath": "url",
  "ossSecondaryResultPath": "",
  "resultFields": "url,image_url,video_url",
  "secondaryResultFields": "cdn_url",
  "secondaryPollMode": "per_task",
  "batchMethod": "POST",
  "batchPath": "",
  "batchIdsField": "ids",
  "batchItemsPath": "data",
  "batchTaskIdPath": "id",
  "batchSize": 40,
  "objectType": "mixed",
  "aspectField": "aspect_ratio",
  "imageSizeField": "image_size",
  "createMethod": "POST",
  "createPath": "/v1/videos",
  "createQuery": {},
  "byReferenceImage": null,
  "queryMethod": "GET",
  // 轮询 GET：queryPath + queryQuery，例如 /v1/videos/{id}?detail=true。手改这两行。
  "queryPath": "/v1/videos/{id}",
  "queryQuery": {},
  "taskIdPath": "id",
  // 上游成功地址：手改这一行（点路径，例如 detail.data[0].origin_url）
  "resultPath": "url",
  "asyncImageResults": {
    "collection": "data",
    "address": "url",
    "urlArrayFirst": true
  },
  "aspectAccept": [
    "aspect_ratio",
    "aspectRatio",
    "metadata.aspect_ratio",
    "metadata.aspectRatio"
  ],
  "refAccept": [
    "images",
    "input_reference",
    "image",
    "reference_images",
    "input_reference[]",
    "metadata.urls"
  ],
  "videoRefAccept": [
    "video",
    "video_url",
    "videos",
    "input_video"
  ],
  "audioRefAccept": [
    "audio_url",
    "audio",
    "reference_audio",
    "audios",
    "input_audio"
  ],
  "refMax": 16,
  "contentType": "json",
  "formImageField": "input_reference",
  "responseFormatMode": "off",
  "responseFormatValue": "url",
  "extraFields": [
    {
      "kind": "copy",
      "from": "style",
      "to": "style",
      "value": ""
    },
    {
      "kind": "copy",
      "from": "use_preset",
      "to": "use_preset",
      "value": ""
    },
    {
      "kind": "copy",
      "from": "metadata",
      "to": "metadata",
      "value": "",
      "metadataFallback": true
    }
  ],
  "models": [
    {
      "downstream": "gpt-image-2",
      "upstream": "gpt-image-2",
      "resolution": "1K",
      "supportedResolutions": ["1K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "gpt-image-2-2K",
      "upstream": "gpt-image-2-2K",
      "resolution": "2K",
      "supportedResolutions": ["2K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "const",
      "qualityValue": "medium",
      "sendQuality": true,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "gpt-image-2-4K",
      "upstream": "gpt-image-2-4K",
      "resolution": "4K",
      "supportedResolutions": ["4K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "const",
      "qualityValue": "medium",
      "sendQuality": true,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "gpt-image-2.5",
      "upstream": "gpt-image-2.5",
      "resolution": "1K",
      "supportedResolutions": ["1K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "gpt-image-2.6",
      "upstream": "gpt-image-2.6",
      "resolution": "1K",
      "supportedResolutions": ["1K","2K","4K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "const",
      "qualityValue": "medium",
      "sendQuality": true,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "gpt-image-2.6-2K",
      "upstream": "gpt-image-2.6-2K",
      "resolution": "2K",
      "supportedResolutions": ["2K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "gpt-image-2.6-4K",
      "upstream": "gpt-image-2.6-4K",
      "resolution": "4K",
      "supportedResolutions": ["4K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "gpt-image-2.6-gif",
      "upstream": "gpt-image-2.6-gif",
      "resolution": "1K",
      "supportedResolutions": ["1K","2K","4K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "nano_banana_2",
      "upstream": "nano_banana_2",
      "resolution": "1K",
      "supportedResolutions": ["1K","2K","4K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "ratio_only",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "nano-banana-2.1",
      "upstream": "nano-banana-2.1",
      "resolution": "1K",
      "supportedResolutions": ["1K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "nano-banana-2.1-2K",
      "upstream": "nano-banana-2.1-2K",
      "resolution": "2K",
      "supportedResolutions": ["2K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "nano-banana-2.1-4K",
      "upstream": "nano-banana-2.1-4K",
      "resolution": "4K",
      "supportedResolutions": ["4K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "gemini-3.1-flash-image",
      "upstream": "gemini-3.1-flash-image",
      "resolution": "1K",
      "supportedResolutions": ["1K","2K","4K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "gemini-3-pro-image",
      "upstream": "gemini-3-pro-image",
      "resolution": "1K",
      "supportedResolutions": ["1K","2K","4K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "gemini-nano-banana-2.1",
      "upstream": "gemini-nano-banana-2.1",
      "resolution": "1K",
      "supportedResolutions": ["1K","2K","4K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "nano_banana_2-2K",
      "upstream": "nano_banana_2-2K",
      "resolution": "2K",
      "supportedResolutions": ["2K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "ratio_only",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "nano_banana_2-4K",
      "upstream": "nano_banana_2-4K",
      "resolution": "4K",
      "supportedResolutions": ["4K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "ratio_only",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "nano_banana_pro-1K",
      "upstream": "nano_banana_pro-1K",
      "resolution": "1K",
      "supportedResolutions": ["1K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "ratio_only",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "nano_banana_pro-2K",
      "upstream": "nano_banana_pro-2K",
      "resolution": "2K",
      "supportedResolutions": ["2K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "ratio_only",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "nano_banana_pro-4K",
      "upstream": "nano_banana_pro-4K",
      "resolution": "4K",
      "supportedResolutions": ["4K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "ratio_only",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "gemini-nano-banana-3",
      "upstream": "gemini-nano-banana-3",
      "resolution": "1K",
      "supportedResolutions": ["1K","2K","4K","8K"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "image",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": true,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "omni_flash-10s",
      "upstream": "omni_flash-10s",
      "resolution": "720p",
      "supportedResolutions": ["720p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "omni_flash-10s-fl",
      "upstream": "omni_flash-10s-fl",
      "resolution": "720p",
      "supportedResolutions": ["720p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "omni_flash-hd-10s",
      "upstream": "omni_flash-hd-10s",
      "resolution": "1080p",
      "supportedResolutions": ["1080p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "omni_flash-hd-10s-fl",
      "upstream": "omni_flash-hd-10s-fl",
      "resolution": "1080p",
      "supportedResolutions": ["1080p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "omni_1_2_flash-10s",
      "upstream": "omni_1_2_flash-10s",
      "resolution": "720p",
      "supportedResolutions": ["720p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "omni_1_2_flash-10s-fl",
      "upstream": "omni_1_2_flash-10s-fl",
      "resolution": "720p",
      "supportedResolutions": ["720p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "omni_1_2_flash-hd-10s",
      "upstream": "omni_1_2_flash-hd-10s",
      "resolution": "720p",
      "supportedResolutions": ["720p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "omni_1_2_flash-hd-10s-fl",
      "upstream": "omni_1_2_flash-hd-10s-fl",
      "resolution": "720p",
      "supportedResolutions": ["720p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "omni_1_2_flash-15s",
      "upstream": "omni_1_2_flash-15s",
      "resolution": "720p",
      "supportedResolutions": ["720p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "omni_flash",
      "upstream": "omni_flash",
      "resolution": "720p",
      "supportedResolutions": ["720p","1080p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "passthrough",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "passthrough",
      "defaultSeconds": 15,
      "minSeconds": 4,
      "billBySeconds": true,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "veo_3_1-lite",
      "upstream": "veo_3_1-lite",
      "resolution": "720p",
      "supportedResolutions": ["720p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "veo_3_1-lite-fl",
      "upstream": "veo_3_1-lite-fl",
      "resolution": "720p",
      "supportedResolutions": ["720p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "veo_3_1-lite-hd",
      "upstream": "veo_3_1-lite-hd",
      "resolution": "1080p",
      "supportedResolutions": ["1080p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "veo_3_1-lite-hd-fl",
      "upstream": "veo_3_1-lite-hd-fl",
      "resolution": "1080p",
      "supportedResolutions": ["1080p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "veo_3_1-fast",
      "upstream": "veo_3_1-fast",
      "resolution": "720p",
      "supportedResolutions": ["720p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "muse-video",
      "upstream": "muse-video",
      "resolution": "720p",
      "supportedResolutions": ["720p","1080p"],
      "videoAspectRatios": ["16:9","9:16","1:1"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "passthrough",
      "defaultSeconds": 10,
      "minSeconds": 4,
      "billBySeconds": true,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "veo_3_1-fast-fl",
      "upstream": "veo_3_1-fast-fl",
      "resolution": "720p",
      "supportedResolutions": ["720p"],
      "videoAspectRatios": ["16:9","9:16"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "muse-video-fl",
      "upstream": "muse-video-fl",
      "resolution": "720p",
      "supportedResolutions": ["720p","1080p"],
      "videoAspectRatios": ["16:9","9:16","1:1"],
      "duration": false,
      "firstLastFrameMode": "off",
      "sendMode": "pixel",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": true,
      "sendAspect": false,
      "sendImageSize": false,
      "aspectField": "",
      "imageSizeField": "",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "passthrough",
      "defaultSeconds": 10,
      "minSeconds": 4,
      "billBySeconds": true,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "grok-imagine-video-1.5",
      "upstream": "grok-imagine-video-1.5",
      "resolution": "720p",
      "supportedResolutions": ["480p","720p"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4"],
      "duration": false,
      "firstLastFrameMode": "passthrough",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "resolution",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "passthrough",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "grok-imagine-video-1.5-lite",
      "upstream": "grok-imagine-video-1.5-lite",
      "resolution": "720p",
      "supportedResolutions": ["480p","720p"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4"],
      "duration": false,
      "firstLastFrameMode": "passthrough",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "resolution",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "passthrough",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "grok-imagine-video-1.5-fast",
      "upstream": "grok-imagine-video-1.5-fast",
      "resolution": "720p",
      "supportedResolutions": ["480p","720p"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4"],
      "duration": false,
      "firstLastFrameMode": "passthrough",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "resolution",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "passthrough",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "seedance-2.0",
      "upstream": "seedance-2.0",
      "resolution": "720p",
      "supportedResolutions": ["480p","720p"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "passthrough",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "resolution",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "passthrough",
      "defaultSeconds": 10,
      "minSeconds": 4,
      "billBySeconds": true,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "seedance-2.0-fast",
      "upstream": "seedance-2.0-fast",
      "resolution": "720p",
      "supportedResolutions": ["480p","720p"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "passthrough",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "resolution",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "passthrough",
      "defaultSeconds": 10,
      "minSeconds": 4,
      "billBySeconds": true,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "seedance-2.5",
      "upstream": "seedance-2.5",
      "resolution": "720p",
      "supportedResolutions": ["480p","720p"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "passthrough",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "resolution",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "passthrough",
      "defaultSeconds": 10,
      "minSeconds": 4,
      "billBySeconds": true,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "seedance-2.5-10s",
      "upstream": "seedance-2.5-10s",
      "resolution": "480p",
      "supportedResolutions": ["480p","720p"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4"],
      "duration": false,
      "firstLastFrameMode": "passthrough",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "resolution",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "seedance-2.5-15s",
      "upstream": "seedance-2.5-15s",
      "resolution": "480p",
      "supportedResolutions": ["480p","720p"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4"],
      "duration": false,
      "firstLastFrameMode": "passthrough",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "resolution",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "seedance-2.5-30s",
      "upstream": "seedance-2.5-30s",
      "resolution": "480p",
      "supportedResolutions": ["480p","720p"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4"],
      "duration": false,
      "firstLastFrameMode": "passthrough",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "resolution",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "off",
      "defaultSeconds": 0,
      "minSeconds": 4,
      "billBySeconds": false,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": false,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "seedance-2.0-mini",
      "upstream": "seedance-2.0-mini",
      "resolution": "480p",
      "supportedResolutions": ["480p"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "passthrough",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "resolution",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "passthrough",
      "defaultSeconds": 10,
      "minSeconds": 4,
      "billBySeconds": true,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "minimax-h3-max",
      "upstream": "minimax-h3-max",
      "resolution": "480p",
      "supportedResolutions": ["480p","768p"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "passthrough",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "resolution",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": false,
      "secondsUpstream": "passthrough",
      "defaultSeconds": 10,
      "minSeconds": 4,
      "billBySeconds": true,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "minimax-h3",
      "upstream": "minimax-h3",
      "resolution": "480p",
      "supportedResolutions": ["480p","768p"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "passthrough",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "resolution",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": true,
      "secondsUpstream": "field",
      "defaultSeconds": 10,
      "minSeconds": 4,
      "billBySeconds": true,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    },
    {
      "downstream": "minimax-h3-fast",
      "upstream": "minimax-h3-fast",
      "resolution": "480p",
      "supportedResolutions": ["480p","768p"],
      "videoAspectRatios": ["16:9","9:16","1:1","4:3","3:4","21:9"],
      "duration": false,
      "firstLastFrameMode": "passthrough",
      "sendMode": "tier_plus_ratio",
      "suffixStyle": "axis",
      "defaultAspect": "omit",
      "objectType": "video",
      "mediaMaps": [{"kind":"images_all","from":"","to":"images","outputMode":"array"},{"kind":"videos_all","from":"","to":"videos","outputMode":"array"},{"kind":"audios_all","from":"","to":"audios","outputMode":"array"}],
      "imageMaps": [{"kind":"images_all","from":"","to":"images"}],
      "imageField": "images",
      "firstFrameField": "",
      "lastFrameField": "",
      "sendSize": false,
      "sendAspect": true,
      "sendImageSize": true,
      "aspectField": "",
      "imageSizeField": "resolution",
      "videoSizeMap": {"480p":{"16:9":"854x480","9:16":"480x854"},"720p":{"16:9":"1280x720","9:16":"720x1280"},"768p":{"16:9":"1366x768","9:16":"768x1366"},"1080p":{"16:9":"1920x1080","9:16":"1080x1920"},"2K":{"16:9":"2560x1440","9:16":"1440x2560"},"4K":{"16:9":"3840x2160","9:16":"2160x3840"}},
      "qualityMode": "off",
      "qualityValue": "medium",
      "sendQuality": false,
      "sendSeconds": true,
      "secondsUpstream": "field",
      "defaultSeconds": 10,
      "minSeconds": 4,
      "billBySeconds": true,
      "requestCountField": "request_count",
      "billByImageCount": false,
      "allowVideoUpload": true,
      "allowImageVideoReference": false,
      "maxReferenceVideos": 1,
      "billByReferenceVideo": false,
      "billByInputVideoSeconds": false,
      "inputVideoReserveSeconds": 15,
      "inputVideoMaxSeconds": 15,
      "inputVideoSecondsPath": "usage.input_seconds",
      "audioField": "",
      "maxReferenceAudios": 1,
      "billByAudio": false,
      "audioRequestField": "generate_audio",
      "audioOutputField": "",
      "defaultAudio": true
    }
  ]
};

function trimmed(v) {
  return String(v == null ? "" : v).trim();
}
function getPath(obj, path) {
  if (!path) return undefined;
  const parts = String(path).replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
  let cur = obj;
  for (let i = 0; i < parts.length; i++) {
    if (cur == null) return undefined;
    cur = cur[parts[i]];
  }
  return cur;
}
function normalizeRatio(ratio) {
  if (typeof ratio !== "string") return null;
  const v = ratio.trim().toLowerCase();
  if (v === "auto") return "auto";
  const m = v.match(/^(\d+)\s*[:：/xX*×]\s*(\d+)$/);
  return m ? m[1] + ":" + m[2] : null;
}
function image8KAspectFromSize(normalized) {
  const keys = Object.keys(RATIO_MAP);
  for (let i = 0; i < keys.length; i++) {
    if (String(RATIO_MAP[keys[i]]["8K"] || "").toLowerCase() === normalized) return keys[i];
  }
  return null;
}
function aspectFromSize(size) {
  if (typeof size !== "string") return null;
  const normalized = size.trim().replace(/\s/g, "").toLowerCase();
  const keys = Object.keys(RATIO_MAP);
  for (let i = 0; i < keys.length; i++) {
    const sizes = RATIO_MAP[keys[i]];
    if (String(sizes["1K"]).toLowerCase() === normalized) return keys[i];
    if (String(sizes["2K"]).toLowerCase() === normalized) return keys[i];
    if (String(sizes["4K"]).toLowerCase() === normalized) return keys[i];
  }
  const aspect8K = image8KAspectFromSize(normalized);
  if (aspect8K) return aspect8K;
  const m = normalized.match(/^(\d+)[x×*](\d+)$/i);
  if (!m) return null;
  const w = parseInt(m[1], 10);
  const h = parseInt(m[2], 10);
  if (w > h) return "16:9";
  if (h > w) return "9:16";
  return "1:1";
}
function collectImages(body, accept, limit) {
  accept = accept || PROFILE.refAccept || [];
  const out = [];
  function push(v) {
    if (Array.isArray(v)) {
      for (let i = 0; i < v.length; i++) push(v[i]);
      return;
    }
    if (typeof v === "string" && trimmed(v)) out.push(trimmed(v));
    else if (v && typeof v === "object") {
      const u = v.url || (v.image_url && (v.image_url.url || v.image_url));
      if (trimmed(u)) out.push(trimmed(u));
    }
  }
  function fieldValue(field) {
    if (!body) return undefined;
    const path = String(field || "").replace(/\[\]$/, "");
    return getPath(body, path);
  }
  for (let i = 0; i < accept.length; i++) push(fieldValue(accept[i]));
  const unique = [];
  for (let i = 0; i < out.length; i++) {
    if (unique.indexOf(out[i]) < 0) unique.push(out[i]);
  }
  const configuredLimit = Math.floor(Number(limit));
  if (isFinite(configuredLimit) && configuredLimit > 0) {
    return unique.slice(0, Math.min(configuredLimit, 32));
  }
  return unique;
}
function normalizeTier(t) {
  if (t == null || t === "") return null;
  const s = String(t).trim().toUpperCase();
  if (s === "HD" || s === "1080P") return "1080P";
  if (s === "480P" || s === "720P" || s === "768P" || s === "2K" || s === "4K") return s;
  return s;
}
function findModel(name, body) {
  const key = trimmed(name);
  const rows = PROFILE.models || [];
  const matched = [];
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].downstream === key || String(rows[i].downstream).toLowerCase() === key.toLowerCase()) matched.push(rows[i]);
  }
  if (!matched.length) {
    const withoutFrame = String(key || "").replace(/-fl(?=-|$)/i, "");
    if (withoutFrame && withoutFrame !== key) return findModel(withoutFrame, body);
    const base = String(key || "").match(/^(.+)[-_](480p|720p|768p|1080p|hd|4k|1k|2k)$/i);
    if (base && base[1] && base[1] !== key) return findModel(base[1], body);
    const image8K = String(key || "").match(/^(.+)[-_]8k$/i);
    if (image8K) {
      const row = findModel(image8K[1], body);
      if (row && billingKind(row) === "image") return row;
    }
    const withoutSeconds = String(key || "").replace(/-(\d+)s(?=-|$)/i, "");
    if (withoutSeconds && withoutSeconds !== key) return findModel(withoutSeconds, body);
    return null;
  }
  if (matched.length === 1) return matched[0];
  const tier = normalizeTier(parseTier(body, matched[0]));
  for (let i = 0; i < matched.length; i++) if (normalizeTier(matched[i].resolution) === tier) return matched[i];
  for (let i = 0; i < matched.length; i++) {
    const r = normalizeTier(matched[i].resolution);
    if (!r || r === "1K") return matched[i];
  }
  return matched[0];
}
function billingKind(row) {
  if (row && row.objectType === "video") return "video";
  if (row && row.objectType === "image") return "image";
  return PROFILE.objectType === "video" ? "video" : "image";
}
function canonicalBillingTier(raw, kind) {
  const upper = String(raw || "").trim().toUpperCase();
  if (!upper) return "";
  if (kind === "video") {
    if (upper === "480P") return "480p";
    if (upper === "720P") return "720p";
    if (upper === "768P") return "768p";
    if (upper === "1080P" || upper === "HD") return "1080p";
    if (upper === "2K") return "2K";
    if (upper === "4K") return "4K";
    return "";
  }
  if (upper === "1K" || upper === "2K" || upper === "4K" || upper === "8K") return upper;
  return "";
}
function tierFromModelName(name, kind) {
  const parts = String(name || "").split(/[-_]/);
  for (let i = parts.length - 1; i >= 0; i--) {
    const hit = canonicalBillingTier(parts[i], kind);
    if (hit) return hit;
  }
  return "";
}
function explicitResolution(body) {
  if (!body) return null;
  const direct = [body.image_size, body.imageSize, body.resolution];
  for (let i = 0; i < direct.length; i++) {
    if (direct[i] != null && String(direct[i]).trim()) return String(direct[i]).trim();
  }
  const meta = body.metadata;
  if (meta && meta.image_size != null && String(meta.image_size).trim()) return String(meta.image_size).trim();
  if (meta && meta.resolution != null && String(meta.resolution).trim()) return String(meta.resolution).trim();
  return null;
}
function tierFromPixels(size) {
  if (size == null || typeof RATIO_MAP === "undefined") return "";
  const normalized = String(size).trim().replace(/\s/g, "").toLowerCase();
  if (!normalized) return "";
  const keys = Object.keys(RATIO_MAP);
  const levels = ["1K", "2K", "4K"];
  for (let i = 0; i < keys.length; i++) {
    const sizes = RATIO_MAP[keys[i]] || {};
    for (let n = 0; n < levels.length; n++) {
      if (String(sizes[levels[n]] || "").toLowerCase() === normalized) return levels[n];
    }
  }
  return image8KAspectFromSize(normalized) ? "8K" : "";
}
function videoTierFromPixels(value) {
  const match = String(value || "").trim().replace(/\s/g, "").match(/^(\d+)[x×*](\d+)$/i);
  if (!match) return "";
  const max = Math.max(Number(match[1]), Number(match[2]));
  if (!isFinite(max) || max <= 0) return "";
  if (max >= 3840) return "4K";
  if (max >= 2560) return "2K";
  if (max >= 1920) return "1080p";
  if (max >= 1366) return "768p";
  if (max >= 1280) return "720p";
  return "480p";
}
function resolveBillingResolution(body, row) {
  const kind = billingKind(row);
  const modelName = trimmed((body && body.model) || (row && row.downstream) || "");
  const fromName = tierFromModelName(modelName, kind);
  if (fromName) return fromName;
  const explicit = explicitResolution(body);
  if (explicit != null) {
    const known = canonicalBillingTier(explicit, kind);
    if (known) return known;
    if (kind === "image") {
      const pixels = tierFromPixels(explicit);
      if (pixels) return pixels;
    }
    if (kind === "video") {
      const pixels = videoTierFromPixels(explicit);
      if (pixels) return pixels;
    }
    return canonicalBillingTier(row && row.resolution, kind) || (kind === "video" ? "720p" : "1K");
  }
  if (kind === "image" && body && body.size != null && String(body.size).trim()) {
    const size = String(body.size).trim();
    const pixels = tierFromPixels(size);
    if (pixels) return pixels;
    const known = canonicalBillingTier(size, "image");
    if (known) return known;
    return canonicalBillingTier(row && row.resolution, kind) || (kind === "video" ? "720p" : "1K");
  }
  return canonicalBillingTier(row && row.resolution, kind) || (kind === "video" ? "720p" : "1K");
}
function assertSupportedResolution(row, resolution) {
  const supported = row && row.supportedResolutions;
  if (!Array.isArray(supported) || supported.length === 0) return;
  const normalized = String(resolution || "").trim().toLowerCase();
  for (let i = 0; i < supported.length; i++) {
    if (String(supported[i] || "").trim().toLowerCase() === normalized) return;
  }
  throw new Error("不支持此分辨率，请修改后重试");
}
function sendTier(billed, kind) {
  if (kind === "video") return billed;
  if (kind === "image" && /^(1K|2K|4K)$/.test(billed)) return billed;
  return billed;
}
function parseTier(body, row) {
  const kind = billingKind(row);
  return sendTier(resolveBillingResolution(body, row), kind);
}
function imageCount(row, req) {
  if (!row || row.billByImageCount !== true) return 1;
  const n = Number(req && (req.n != null ? req.n : req.image_count));
  if (!isFinite(n) || n < 1) return 1;
  return Math.min(Math.floor(n), 128);
}
function hasReferenceVideo(req) {
  if (!req) return false;
  function filled(value) {
    if (value == null) return false;
    if (typeof value === "string") return trimmed(value) !== "";
    if (Array.isArray(value)) return value.length > 0;
    return true;
  }
  function contentHasVideo(content) {
    if (!Array.isArray(content)) return false;
    for (let i = 0; i < content.length; i++) {
      const item = content[i];
      if (!item || typeof item !== "object") continue;
      if (item.type === "video_url" || item.type === "video") return true;
      if (Object.prototype.hasOwnProperty.call(item, "video_url") || Object.prototype.hasOwnProperty.call(item, "video")) return true;
    }
    return false;
  }
  if (filled(req.video) || filled(req.video_url) || filled(req.videos) || filled(req.reference_video) || filled(req.input_video)) return true;
  if (contentHasVideo(req.content)) return true;
  const meta = req.metadata;
  return !!(meta && (filled(meta.video) || filled(meta.video_url) || contentHasVideo(meta.content)));
}
function pickAcceptedValue(body, accept) {
  const fields = accept && accept.length ? accept : ["aspect_ratio", "aspectRatio", "metadata.aspect_ratio", "metadata.aspectRatio"];
  if (!body) return undefined;
  for (let i = 0; i < fields.length; i++) {
    const v = getPath(body, fields[i]);
    if (v == null || v === "") continue;
    return v;
  }
  return undefined;
}
function videoRatioKeys() {
  const items = Object.keys(RATIO_MAP);
  const out = [];
  for (let i = 0; i < items.length; i++) {
    const ratio = items[i];
    const enabled = RATIO_MAP[ratio] && RATIO_MAP[ratio].videoEnabled;
    if (enabled === true || (enabled == null && (ratio === "16:9" || ratio === "9:16"))) out.push(ratio);
  }
  return out;
}
function videoAspectKeys(row) {
  const configured = row && row.videoAspectRatios;
  if (Array.isArray(configured)) return configured.filter((value) => typeof value === "string" && value);
  const mapped = row && row.videoSizeMap;
  if (mapped && typeof mapped === "object") {
    const fromMap = [];
    const resolutions = Object.keys(mapped);
    for (let i = 0; i < resolutions.length; i++) {
      const sizes = mapped[resolutions[i]];
      if (!sizes || typeof sizes !== "object") continue;
      const aspects = Object.keys(sizes);
      for (let j = 0; j < aspects.length; j++) {
        if (fromMap.indexOf(aspects[j]) < 0) fromMap.push(aspects[j]);
      }
    }
    if (fromMap.length > 0) return fromMap;
  }
  return videoRatioKeys();
}
function nearestVideoAspect(value, row) {
  const target = normalizeRatio(String(value || ""));
  if (!target || target === "auto") return null;
  const targetParts = target.split(":");
  const width = Number(targetParts[0]);
  const height = Number(targetParts[1]);
  if (!isFinite(width) || !isFinite(height) || width <= 0 || height <= 0) return null;
  const supported = videoAspectKeys(row);
  let best = null;
  let bestDiff = Infinity;
  for (let i = 0; i < supported.length; i++) {
    const parts = supported[i].split(":");
    const rw = Number(parts[0]);
    const rh = Number(parts[1]);
    if (!isFinite(rw) || !isFinite(rh) || rw <= 0 || rh <= 0) continue;
    const orientationMismatch = width >= height ? rw < rh : rw >= rh;
    const diff = Math.abs(Math.log((width * rh) / (height * rw))) + (orientationMismatch ? 1e-12 : 0);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = supported[i];
    }
  }
  return best;
}
function hasConfiguredVideoSizes(row) {
  const map = row && row.videoSizeMap;
  return !!(map && typeof map === "object" && Object.keys(map).length);
}
function resolveAspect(body, row) {
  const def = (row && row.defaultAspect) || "16:9";
  const a = pickAcceptedValue(body, PROFILE.aspectAccept);
  if (billingKind(row) === "video") {
    const aspects = videoAspectKeys(row);
    const normalized = a != null ? normalizeRatio(String(a)) : null;
    if (hasConfiguredVideoSizes(row) && normalized && normalized !== "auto") return normalized;
    const explicit = a != null ? nearestVideoAspect(a, row) : null;
    if (explicit) return explicit;
    const fromSize = body && body.size ? nearestVideoAspect(body.size, row) : null;
    if (fromSize) return fromSize;
    if (def !== "omit" && def !== "auto") {
      const normalizedDefault = normalizeRatio(String(def));
      if (hasConfiguredVideoSizes(row) && normalizedDefault && normalizedDefault !== "auto") {
        if (!aspects.includes(normalizedDefault)) return aspects[0] || "16:9";
        return normalizedDefault;
      }
      const configured = nearestVideoAspect(def, row);
      if (configured) return configured;
    }
    return aspects[0] || "16:9";
  }
  const n = a != null ? normalizeRatio(String(a)) : null;
  if (n && n !== "auto" && RATIO_MAP[n]) return n;
  const fromSize = body && body.size ? aspectFromSize(String(body.size)) : null;
  if (fromSize) return fromSize;
  if (def === "omit" || def === "auto") return fromSize || "16:9";
  return def;
}
function suffixFor(aspect, style) {
  const row = RATIO_MAP[aspect];
  if (!row) return String(aspect).replace(":", "x");
  if (style === "slash") return row.suffixSlash;
  if (style === "colon") return row.suffixColon;
  return row.suffixAxis;
}
function secondsUpstreamMode(row) {
  const mode = row && row.secondsUpstream;
  if (mode === "passthrough" || mode === "model" || mode === "field" || mode === "off") return mode;
  if (row && row.duration) return "model";
  if (row && row.sendSeconds) return "field";
  return "off";
}
function positiveSeconds(value) {
  if (value == null || value === "") return "";
  const n = Number(value);
  if (!isFinite(n) || n <= 0) return "";
  return String(n);
}
function secondsInModelName(name) {
  const match = String(name || "").match(/-(\d+)s(?=-|$)/i);
  return match ? match[1] : "";
}
function usesVideoDurationRules(row) {
  return row && row.billBySeconds === true && row.minSeconds !== undefined && billingKind(row) === "video";
}
function explicitVideoDuration(req, key) {
  if (!req || !Object.prototype.hasOwnProperty.call(req, key)) return undefined;
  const raw = req[key];
  const value = (typeof raw === "number" || (typeof raw === "string" && /^\d+$/.test(raw.trim()))) ? Number(raw) : NaN;
  if (!Number.isSafeInteger(value) || value <= 0) throw new Error(key + " 必须为正整数秒数");
  return value;
}
function resolveBilledVideoDuration(row, req) {
  const seconds = explicitVideoDuration(req, "seconds");
  const duration = explicitVideoDuration(req, "duration");
  if (seconds !== undefined && duration !== undefined && seconds !== duration) {
    throw new Error("seconds 和 duration 必须一致");
  }
  const minimum = row.minSeconds;
  const requested = seconds !== undefined ? seconds : duration;
  if (requested !== undefined && requested < minimum) {
    throw new Error("该模型最短支持 " + minimum + " 秒");
  }
  const mode = secondsUpstreamMode(row);
  const named = Number(secondsInModelName(req && req.model));
  const upstream = Number(secondsInModelName(row.upstream || (req && req.model)));
  const fixed = mode === "off" || mode === "passthrough" ? upstream : 0;
  const encoded = fixed || named;
  if ((fixed && named && fixed !== named) || (encoded && requested !== undefined && encoded !== requested)) {
    throw new Error("请求时长必须与模型的 " + encoded + " 秒档位一致");
  }
  if (mode === "off" && !fixed) throw new Error("该模型未配置上游时长传递方式");
  const resolved = encoded || requested || row.defaultSeconds || upstream;
  if (!Number.isSafeInteger(resolved) || resolved <= 0) {
    throw new Error("该模型未配置默认时长，请传入 seconds 或 duration");
  }
  if (resolved < minimum) throw new Error("该模型最短支持 " + minimum + " 秒");
  return resolved;
}
function resolveOutgoingSeconds(body, upstream, row) {
  if (usesVideoDurationRules(row)) return String(resolveBilledVideoDuration(row, body));
  const fromModel = secondsInModelName(body && body.model) || secondsInModelName(upstream);
  if (fromModel) return fromModel;
  const fromSeconds = positiveSeconds(body && body.seconds);
  if (fromSeconds) return fromSeconds;
  const fromDuration = positiveSeconds(body && body.duration);
  if (fromDuration) return fromDuration;
  return positiveSeconds(row && row.defaultSeconds);
}
function applySecondsToModelName(name, seconds) {
  const text = String(name || "");
  if (!seconds) return text;
  const token = "-" + seconds + "s";
  if (/-(\d+)s(?=-|$)/i.test(text)) return text.replace(/-(\d+)s(?=-|$)/i, token);
  return text + token;
}
function stripSecondsFromModelName(name) {
  return String(name || "").replace(/-(\d+)s(?=-|$)/i, "");
}
function firstLastFrameMode(row) {
  const mode = row && row.firstLastFrameMode;
  if (mode === "off" || mode === "passthrough" || mode === "model_suffix" || mode === "top_level_field" || mode === "content_roles") return mode;
  return row && row.firstLastFrame === true ? "model_suffix" : "off";
}
function booleanRequestValue(value) {
  if (typeof value === "boolean") return value;
  if (typeof value !== "string") return undefined;
  const normalized = trimmed(value).toLowerCase();
  if (normalized === "true") return true;
  if (normalized === "false") return false;
  return undefined;
}
function firstLastFrameField(body) {
  if (!body) return undefined;
  const snakeCase = booleanRequestValue(body.first_last_frame);
  if (snakeCase !== undefined) return snakeCase;
  return booleanRequestValue(body.firstLastFrame);
}
function hasFirstLastFrameToken(model) {
  return /-fl(?=-|$)/i.test(String(model || ""));
}
function stripFirstLastFrameToken(model) {
  return String(model || "").replace(/-fl(?=-|$)/gi, "");
}
function configuredVideoSize(row, resolution, aspect) {
  const map = row && row.videoSizeMap;
  if (!map || typeof map !== "object") return "";
  const sizes = map[resolution];
  if (!sizes || typeof sizes !== "object") return "";
  return trimmed(sizes[aspect]);
}
function pixelSizeFor(row, body, resolution, aspect) {
  const requested = trimmed(body && body.size);
  if (requested) return requested;
  if (billingKind(row) === "video") {
    const allowed = videoAspectKeys(row);
    if (!allowed.includes(aspect)) throw new Error("不支持此分辨率和比例组合");
    const mapped = configuredVideoSize(row, resolution, aspect);
    if (mapped) return mapped;
    const map = row && row.videoSizeMap;
    if (map && typeof map === "object" && Object.keys(map).length > 0) {
      throw new Error("不支持此分辨率和比例组合");
    }
    return "";
  }
  return (RATIO_MAP[aspect] && RATIO_MAP[aspect][resolution]) || "";
}
function applyModel(row, body) {
  let upstream = (row && row.upstream) || (body && body.model);
  const aspect = resolveAspect(body, row);
  const tier = parseTier(body, row);
  assertSupportedResolution(row, resolveBillingResolution(body, row));
  const mode = (row && row.sendMode) || "passthrough";
  const style = (row && row.suffixStyle) || "axis";
  let size;
  let sendAspect = !!(row && row.sendAspect);
  if (mode === "pixel") size = pixelSizeFor(row, body, tier, aspect);
  else if (mode === "tier") size = tier;
  else if (mode === "tier_plus_ratio") {
    size = tier;
    sendAspect = true;
  } else if (mode === "ratio_only") sendAspect = true;
  else if (mode === "model_suffix" || mode === "model_suffix_plus_ratio") {
    const suf = suffixFor(aspect, style);
    if (suf && String(upstream).indexOf("-" + suf) < 0) upstream = upstream + "-" + suf;
    sendAspect = mode === "model_suffix_plus_ratio" || sendAspect;
    if (mode === "model_suffix") size = pixelSizeFor(row, body, tier, aspect);
  } else if (mode === "model_tier_plus_ratio") {
    if (tier && String(upstream).indexOf("-" + tier) < 0) upstream = upstream + "-" + tier;
    sendAspect = true;
  } else size = body && body.size;
  const secondsMode = secondsUpstreamMode(row);
  const seconds = resolveOutgoingSeconds(body, upstream, row);
  if (secondsMode === "model" && seconds) upstream = applySecondsToModelName(String(upstream), seconds);
  if (secondsMode === "field" && seconds) upstream = stripSecondsFromModelName(String(upstream));
  const frameMode = firstLastFrameMode(row);
  const firstLastFrameInput = firstLastFrameField(body);
  const hasDownstreamToken = hasFirstLastFrameToken(body && body.model);
  let firstLastFrame;
  if (frameMode === "passthrough") {
    firstLastFrame = firstLastFrameInput;
  } else if (frameMode === "model_suffix") {
    if (firstLastFrameInput === true || hasDownstreamToken) {
      upstream = stripFirstLastFrameToken(upstream) + "-fl";
    }
  } else if (frameMode === "top_level_field") {
    upstream = stripFirstLastFrameToken(upstream);
    if (firstLastFrameInput !== undefined || hasDownstreamToken) {
      firstLastFrame = hasDownstreamToken || firstLastFrameInput === true;
    }
  }
  return { upstream: upstream, size: size, aspect: sendAspect ? aspect : undefined, tier: tier, seconds: seconds, firstLastFrame: firstLastFrame };
}
function joinUrl(base, p, query, id) {
  let url = String(base || "").replace(/\/+$/, "") + p;
  if (id) url = url.replace("{id}", encodeURIComponent(id));
  const q = [];
  const src = query || {};
  const keys = Object.keys(src);
  for (let i = 0; i < keys.length; i++) {
    let v = src[keys[i]];
    if (id) v = String(v).replace("{id}", id);
    q.push(encodeURIComponent(keys[i]) + "=" + encodeURIComponent(v));
  }
  if (q.length) url += (url.indexOf("?") >= 0 ? "&" : "?") + q.join("&");
  return url;
}
function pickResultUrl(body) {
  // 主字段是上面 PROFILE.resultPath，这里只做兜底。
  const direct = getPath(body, PROFILE.resultPath);
  if (typeof direct === "string" && /^https?:\/\//i.test(direct)) return direct;
  const cands = [];
  if (body) {
    cands.push(body.url, body.video_url, body.image_url, body.r2Url, body.download_url);
    if (body.data && typeof body.data === "object" && !Array.isArray(body.data)) cands.push(body.data.url);
    if (body.data && Array.isArray(body.data) && body.data[0]) cands.push(body.data[0].url, body.data[0].download_url, body.data[0].origin_url);
    if (body.detail && body.detail.data && body.detail.data[0]) cands.push(body.detail.data[0].download_url, body.detail.data[0].origin_url, body.detail.data[0].url);
    if (body.results && body.results[0]) cands.push(body.results[0].url);
  }
  for (let i = 0; i < cands.length; i++) if (typeof cands[i] === "string" && /^https?:\/\//i.test(cands[i])) return cands[i];
  return "";
}
function mapStatus(raw) {
  const s = String(raw || "").toLowerCase();
  if (["queued", "pending", "not_start", "submitted"].indexOf(s) >= 0) return "QUEUED";
  if (["in_progress", "processing", "running", "generating"].indexOf(s) >= 0) return "IN_PROGRESS";
  if (["completed", "complete", "success", "succeeded", "ok"].indexOf(s) >= 0) return "SUCCESS";
  if (["failed", "failure", "error", "cancelled", "canceled"].indexOf(s) >= 0) return "FAILURE";
  return "";
}

function sanitizePublicErrorMessage(value) {
  let message = trimmed(value);
  if (!message) return "task failed";
  message = message.replace(/\b(?:for|from|in|by)\s+plugin\s+["']?[A-Za-z0-9._-]+["']?/gi, "");
  message = message.replace(/\bplugin(?:_key)?\s*[=:]\s*["']?[A-Za-z0-9._-]+["']?/gi, "internal component");
  message = message.replace(/\bplugin\s+["']?[A-Za-z0-9._-]+["']?/gi, "internal component");
  message = message.replace(/\bhook\s+["']?[A-Za-z0-9._-]+["']?/gi, "internal operation");
  message = message.replace(/[A-Za-z]:[\\/][^\r\n:]+/g, "[internal path]");
  message = message.replace(/\/(?:app|home|srv|var|tmp)\/[^\r\n:]+/g, "[internal path]");
  return message.replace(/\s{2,}/g, " ").trim() || "task failed";
}

function configuredResultFields(raw, fallback) {
  const value = String(raw || fallback || "");
  const out = [];
  const parts = value.split(",");
  for (let i = 0; i < parts.length; i++) {
    const field = trimmed(parts[i]);
    if (field && out.indexOf(field) < 0) out.push(field);
  }
  return out;
}

function publicAddressFields(primary, secondary) {
  const out = {};
  const usingHost = !!trimmed(OSS_URL);
  const primaryFallback = usingHost || trimmed(PROFILE.secondaryResultFields) ? "url,image_url,video_url" : "";
  const secondaryFallback = usingHost ? "cdn_url" : "";
  const primaryFields = configuredResultFields(PROFILE.resultFields, primaryFallback);
  const secondaryFields = configuredResultFields(PROFILE.secondaryResultFields, secondaryFallback);
  if (secondary) for (let i = 0; i < secondaryFields.length; i++) out[secondaryFields[i]] = secondary;
  if (primary) for (let i = 0; i < primaryFields.length; i++) out[primaryFields[i]] = primary;
  return out;
}

function passthroughAddressFields(data) {
  const out = {};
  if (!data || typeof data !== "object" || Array.isArray(data)) return out;
  const keys = Object.keys(data);
  for (let i = 0; i < keys.length; i++) {
    if (typeof data[keys[i]] !== "string") continue;
    const found = httpAddress(data[keys[i]]);
    if (found) out[keys[i]] = found;
  }
  return out;
}

function httpAddress(value, depth) {
  if ((depth || 0) > 4) return "";
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length && i < 8; i++) {
      const found = httpAddress(value[i], (depth || 0) + 1);
      if (found) return found;
    }
    return "";
  }
  if (value && typeof value === "object") return httpAddress(value.url || value.href, (depth || 0) + 1);
  const text = trimmed(value).replace(/\\+\//g, "/");
  return /^https?:\/\//i.test(text) ? text : "";
}

function readHttpPath(body, path) {
  const text = trimmed(path);
  if (!text) return "";
  const direct = httpAddress(getPath(body, text));
  if (direct) return direct;
  if (text.indexOf(".") >= 0) return "";
  const wrappers = ["media", "data", "result", "file"];
  for (let i = 0; i < wrappers.length; i++) {
    const nested = httpAddress(getPath(body, wrappers[i] + "." + text));
    if (nested) return nested;
  }
  return "";
}

function addressRecord(task) {
  let data = task && task.data;
  if (typeof data === "string") {
    try { data = JSON.parse(data); } catch (e) { data = {}; }
  }
  return data && typeof data === "object" ? data : {};
}

function savedProductAddress(task, key) {
  const data = addressRecord(task);
  const nested = data.state && typeof data.state === "object" ? data.state : {};
  const state = task && task.state && typeof task.state === "object" ? task.state : {};
  return httpAddress(state[key]) || httpAddress(nested[key]);
}

function firstHttpString(value, depth) {
  if ((depth || 0) > 6) return "";
  const direct = httpAddress(value);
  if (direct) return direct;
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length && i < 8; i++) {
      const found = firstHttpString(value[i], (depth || 0) + 1);
      if (found) return found;
    }
    return "";
  }
  if (!value || typeof value !== "object") return "";
  const keys = Object.keys(value);
  for (let i = 0; i < keys.length; i++) {
    if (keys[i] === "source") continue;
    const found = firstHttpString(value[keys[i]], (depth || 0) + 1);
    if (found) return found;
  }
  return value.source ? firstHttpString(value.source, (depth || 0) + 1) : "";
}

function knownAddress(body) {
  const keys = ["r2Url", "url", "originalUrl", "customUrl", "accessUrl", "workerUrl", "download_url", "video_url", "image_url", "cdn_url", "cdnurl"];
  const nodes = [];
  if (body && typeof body === "object") nodes.push(body);
  const wrappers = ["media", "data", "result", "file"];
  for (let i = 0; i < wrappers.length; i++) {
    const nested = body && body[wrappers[i]];
    if (nested && typeof nested === "object" && !Array.isArray(nested)) nodes.push(nested);
    if (Array.isArray(nested) && nested[0] && typeof nested[0] === "object") nodes.push(nested[0]);
  }
  if (body && Array.isArray(body.results) && body.results[0]) nodes.push(body.results[0]);
  if (body && body.detail && body.detail.data && body.detail.data[0]) nodes.push(body.detail.data[0]);
  for (let n = 0; n < nodes.length; n++) {
    for (let k = 0; k < keys.length; k++) {
      const found = httpAddress(nodes[n][keys[k]]);
      if (found) return found;
    }
  }
  return firstHttpString(body);
}

function pickConfiguredAddress(body, path, fallback) {
  const direct = readHttpPath(body, path);
  if (direct) return direct;
  if (!fallback) return "";
  return pickResultUrl(body) || knownAddress(body);
}

function mappedProductAddresses(task) {
  const data = addressRecord(task);
  const primaryPath = trimmed(trimmed(OSS_URL) ? (PROFILE.ossResultPath || "url") : PROFILE.resultPath);
  const secondaryPath = trimmed(trimmed(OSS_URL) ? (PROFILE.ossSecondaryResultPath || "") : (PROFILE.upstreamSecondaryPath || ""));
  let primary = readHttpPath(data, primaryPath);
  let secondary = secondaryPath ? readHttpPath(data, secondaryPath) : "";
  if (trimmed(OSS_URL)) {
    if (!primary) primary = savedProductAddress(task, "ossUrl");
    const savedSecondary = savedProductAddress(task, "secondaryUrl");
    if (!secondary) secondary = savedSecondary;
    else if (primary && secondary === primary && savedSecondary && savedSecondary !== primary) secondary = savedSecondary;
  }
  if (!primary) primary = pickResultUrl(data) || knownAddress(data);
  if (!primary) primary = secondary;
  if (secondary && primary && secondary === primary && trimmed(secondaryPath) && trimmed(secondaryPath) !== trimmed(primaryPath)) secondary = "";
  return { primary: primary || "", secondary: secondary || "" };
}

function storedDownstreamFields(data) {
  const usingHost = !!trimmed(OSS_URL);
  const primaryFallback = usingHost || trimmed(PROFILE.secondaryResultFields) ? "url,image_url,video_url" : "";
  const secondaryFallback = usingHost ? "cdn_url" : "";
  const primaryFields = configuredResultFields(PROFILE.resultFields, primaryFallback);
  const secondaryFields = configuredResultFields(PROFILE.secondaryResultFields, secondaryFallback);
  if (!primaryFields.length) return null;
  const out = {};
  for (let i = 0; i < primaryFields.length; i++) {
    const value = readHttpPath(data, primaryFields[i]);
    if (!value) return null;
    out[primaryFields[i]] = value;
  }
  for (let i = 0; i < secondaryFields.length; i++) {
    if (out[secondaryFields[i]]) continue;
    const value = readHttpPath(data, secondaryFields[i]);
    if (!value) continue;
    out[secondaryFields[i]] = value;
  }
  return out;
}

function publicProductFields(task) {
  const data = addressRecord(task);
  if (!trimmed(OSS_URL) && !trimmed(PROFILE.resultFields) && !trimmed(PROFILE.secondaryResultFields)) {
    return passthroughAddressFields(data);
  }
  const usingHost = !!trimmed(OSS_URL);
  const hostedPath = usingHost ? trimmed(PROFILE.ossResultPath || "url") : "";
  if (usingHost && hostedPath && readHttpPath(data, hostedPath)) {
    const mapped = mappedProductAddresses(task);
    if (!mapped.primary) return {};
    return publicAddressFields(mapped.primary, mapped.secondary);
  }
  const stored = storedDownstreamFields(data);
  if (stored) return stored;
  const mapped = mappedProductAddresses(task);
  if (!mapped.primary) return {};
  return publicAddressFields(mapped.primary, mapped.secondary);
}

function pendingRehostUrl(ctx) {
  if (!trimmed(OSS_URL)) return "";
  const state = (ctx && ctx.state) || {};
  if (state.phase === "done" || state.phase === "agent_proxy") return "";
  const data = addressRecord(ctx);
  if (readHttpPath(data, trimmed(PROFILE.ossResultPath) || "r2Url")) return "";
  const fromState = httpAddress(state.upstreamUrl);
  if (fromState) return fromState;
  return pickResultUrl(data) || "";
}

function publicResultFields(task) {
  const status = String((task && task.status) || "").toUpperCase();
  if (status === "FAILURE") {
    const data = (task && task.data) || {};
    const nested = data.data && typeof data.data === "object" && !Array.isArray(data.data) ? data.data : {};
    const err = data.error || nested.error;
    let message = String((task && task.fail_reason) || "").trim();
    if (!message && typeof err === "string") message = String(err).trim();
    else if (!message && err && typeof err === "object") message = String(err.message || "").trim();
    if (!message) message = String(data.message || nested.message || "").trim();
    if (!message) message = "task failed";
    return { error: { code: "video_generation_failed", message: sanitizePublicErrorMessage(message) } };
  }
  if (status !== "SUCCESS") return {};
  return publicProductFields(task);
}

function officialSubmitAction(kind, hasImages) {
  if (kind === "image") return hasImages ? "image_to_image" : "text_to_image";
  return hasImages ? "generate" : "textGenerate";
}

function takeRequestEnumField(body, key) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return undefined;
  const found = body[key];
  delete body[key];
  return found;
}

function audioExtension(value) {
  if (typeof value !== "string") return false;
  const path = value.split("?")[0].split("#")[0].toLowerCase();
  return /[.](mp3|wav|m4a|aac|ogg|oga|flac|opus|wma|aiff|aif)$/.test(path);
}
function isAudioReference(value) {
  if (typeof value === "string") {
    const text = trimmed(value).toLowerCase();
    return text.indexOf("data:audio/") === 0 || audioExtension(text);
  }
  if (!value || typeof value !== "object") return false;
  if (value.type === "audio" || value.type === "audio_url") return true;
  if (value.audio != null || value.audio_url != null) return true;
  const mime = trimmed(value.contentType || value.content_type || value.mimeType || value.mime_type).toLowerCase();
  if (mime.indexOf("audio/") === 0) return true;
  return audioExtension(trimmed(value.filename || value.name)) || audioExtension(value.url);
}
function collectReferenceAudios(req) {
  const out = [];
  function push(value, declared) {
    if (Array.isArray(value)) {
      for (let i = 0; i < value.length; i++) push(value[i], declared);
      return;
    }
    if (typeof value === "string" && trimmed(value) && (declared || isAudioReference(value))) out.push(trimmed(value));
    else if (value && typeof value === "object") {
      let url = value.url || value.audio_url || value.audio;
      if (url && typeof url === "object") url = url.url;
      if (typeof url === "string" && trimmed(url) && (declared || isAudioReference(value))) out.push(trimmed(url));
    }
  }
  const declared = (PROFILE.audioRefAccept && PROFILE.audioRefAccept.length)
    ? PROFILE.audioRefAccept
    : ["audio_url", "audio", "reference_audio", "audios", "input_audio"];
  for (let i = 0; i < declared.length; i++) push(getPath(req, declared[i]), true);
  push(getPath(req, "content"), false);
  push(getPath(req, "metadata.content"), false);
  const unique = [];
  for (let i = 0; i < out.length; i++) if (unique.indexOf(out[i]) < 0) unique.push(out[i]);
  return unique;
}
function splitAudioFiles(files) {
  const audio = [];
  const other = [];
  const input = files || [];
  for (let i = 0; i < input.length; i++) {
    if (isAudioReference(input[i])) audio.push(input[i]);
    else other.push(input[i]);
  }
  return { audio: audio, other: other };
}
function setOutgoingPath(body, path, value) {
  const parts = String(path || "").split(".").filter(Boolean);
  if (!parts.length) return;
  let target = body;
  for (let i = 0; i < parts.length - 1; i++) {
    if (!target[parts[i]] || typeof target[parts[i]] !== "object" || Array.isArray(target[parts[i]])) target[parts[i]] = {};
    target = target[parts[i]];
  }
  target[parts[parts.length - 1]] = value;
}
function requestBoolean(req, path, fallback) {
  const raw = getPath(req, path);
  if (raw == null || raw === "") return fallback === true;
  if (raw === false || raw === 0 || String(raw).toLowerCase() === "false" || String(raw) === "0") return false;
  return true;
}
function audioLimit(row) {
  const configured = Math.floor(Number(row && row.maxReferenceAudios));
  return isFinite(configured) && configured > 0 ? Math.min(configured, 32) : 1;
}
function applyAudioInputs(body, row, req, urls, files, includeFiles) {
  applyGeneratedAudioSwitch(body, row, req);
  const count = urls.length + files.length;
  if (!count) return;
  const field = trimmed(row && row.audioField);
  if (!field) throw new Error("此模型未配置上游音频输入字段");
  const max = audioLimit(row);
  if (count > max) throw new Error("此模型最多允许 " + max + " 个参考音频");
  const values = urls.slice();
  if (includeFiles) {
    for (let i = 0; i < files.length; i++) values.push({ __fileRef: files[i].ref, encoding: "dataUrl" });
  }
  if (values.length) setOutgoingPath(body, field, max === 1 ? values[0] : values);
}
function appendAudioMultipartParts(parts, row, files) {
  const field = trimmed(row && row.audioField);
  for (let i = 0; i < files.length; i++) parts.push({ name: field, fileRef: files[i].ref, filename: files[i].filename });
  return parts;
}

function videoExtension(value) {
  if (typeof value !== "string") return false;
  const path = value.split("?")[0].split("#")[0].toLowerCase();
  return /\.(mp4|webm|mov|m4v|avi|mkv|mpeg|mpg|ogv|3gp)$/.test(path);
}
function isVideoReference(value) {
  if (typeof value === "string") {
    const text = trimmed(value).toLowerCase();
    return text.indexOf("data:video/") === 0 || videoExtension(text);
  }
  if (!value || typeof value !== "object") return false;
  if (value.type === "video" || value.type === "video_url") return true;
  if (value.video != null || value.video_url != null) return true;
  const mime = trimmed(value.contentType || value.content_type || value.mimeType || value.mime_type).toLowerCase();
  if (mime.indexOf("video/") === 0) return true;
  const name = trimmed(value.filename || value.name);
  const url = value.url || (value.image_url && (value.image_url.url || value.image_url));
  return videoExtension(name) || videoExtension(url);
}
function countReferenceVideos(req, files) {
  let count = 0;
  function countValues(value) {
    if (Array.isArray(value)) {
      let total = 0;
      for (let i = 0; i < value.length; i++) total += countValues(value[i]);
      return total;
    }
    return isVideoReference(value) ? 1 : 0;
  }
  function countDeclaredVideos(value, contentOnly) {
    if (Array.isArray(value)) {
      let total = 0;
      for (let i = 0; i < value.length; i++) total += countDeclaredVideos(value[i], contentOnly);
      return total;
    }
    if (value == null || value === "") return 0;
    if (!contentOnly) return 1;
    return isVideoReference(value) ? 1 : 0;
  }
  const declared = PROFILE.videoRefAccept || [];
  for (let i = 0; i < declared.length; i++) {
    count += countDeclaredVideos(getPath(req, declared[i]), false);
  }
  const accept = PROFILE.refAccept || [];
  for (let i = 0; i < accept.length; i++) {
    if (declared.indexOf(accept[i]) >= 0) continue;
    const value = getPath(req, accept[i]);
    if (value == null || value === "" || (Array.isArray(value) && !value.length)) continue;
    count += countValues(value);
    break;
  }
  const direct = ["video", "video_url", "videos", "reference_video", "input_video", "content", "metadata.video", "metadata.video_url", "metadata.reference_video", "metadata.reference_videos", "metadata.content"];
  for (let i = 0; i < direct.length; i++) {
    if (declared.indexOf(direct[i]) >= 0 || accept.indexOf(direct[i]) >= 0) continue;
    const contentOnly = direct[i] === "content" || direct[i] === "metadata.content";
    count += countDeclaredVideos(getPath(req, direct[i]), contentOnly);
  }
  const requestFiles = files || [];
  for (let i = 0; i < requestFiles.length; i++) if (isVideoReference(requestFiles[i])) count += 1;
  return count;
}
function countUploadedVideos(files) {
  const requestFiles = files || [];
  let count = 0;
  for (let i = 0; i < requestFiles.length; i++) if (isVideoReference(requestFiles[i])) count += 1;
  return count;
}

function configuredMediaMaps(row) {
  return row && Array.isArray(row.mediaMaps) ? row.mediaMaps : [];
}
function hasConfiguredMediaMaps(row) {
  return !!(row && Array.isArray(row.mediaMaps));
}
function usesOnlyLegacyMediaMaps(row) {
  const maps = configuredMediaMaps(row);
  if (!maps.length) return false;
  for (let i = 0; i < maps.length; i++) {
    if (maps[i].kind !== "copy" && maps[i].outputMode !== "legacy") return false;
  }
  return true;
}
function hasAudioMediaMap(row) {
  const maps = configuredMediaMaps(row);
  for (let i = 0; i < maps.length; i++) {
    const kind = String((maps[i] && maps[i].kind) || "");
    if (kind === "media_all" || kind.indexOf("audios_") === 0) return true;
  }
  return false;
}
function splitMediaFiles(files) {
  const images = [];
  const videos = [];
  const audios = [];
  const input = files || [];
  for (let i = 0; i < input.length; i++) {
    if (isAudioReference(input[i])) audios.push(input[i]);
    else if (isVideoReference(input[i])) videos.push(input[i]);
    else images.push(input[i]);
  }
  return { images: images, videos: videos, audios: audios };
}
function uniqueMedia(values) {
  const out = [];
  for (let i = 0; i < values.length; i++) if (out.indexOf(values[i]) < 0) out.push(values[i]);
  return out;
}
function mediaValuesForMap(kind, groups) {
  if (kind === "media_all") return uniqueMedia(groups.images.concat(groups.videos, groups.audios));
  if (kind.indexOf("images_") === 0) return groups.images;
  if (kind.indexOf("videos_") === 0) return groups.videos;
  if (kind.indexOf("audios_") === 0) return groups.audios;
  if (kind.indexOf("visual_") === 0) return groups.visual || uniqueMedia(groups.images.concat(groups.videos));
  return [];
}
function mappedMediaValue(map, values) {
  if (!values.length) return undefined;
  const kind = String((map && map.kind) || "");
  if (kind.slice(-7) === "_second") return values[1];
  if (kind.slice(-6) === "_first" || (map && map.outputMode === "single")) return values[0];
  if (map && map.outputMode === "legacy" && trimmed(map.to) === "image" && values.length === 1) return values[0];
  return values;
}
function mediaGroups(imageUrls, videoUrls, audioUrls, mediaFiles, includeFiles) {
  const groups = {
    images: (imageUrls || []).slice(),
    videos: (videoUrls || []).slice(),
    audios: (audioUrls || []).slice(),
    visual: [],
  };
  if (!includeFiles) {
    groups.visual = uniqueMedia(groups.images.concat(groups.videos));
    return groups;
  }
  const kinds = ["images", "videos", "audios"];
  for (let k = 0; k < kinds.length; k++) {
    const kind = kinds[k];
    const files = (mediaFiles && mediaFiles[kind]) || [];
    for (let i = files.length - 1; i >= 0; i--) groups[kind].unshift({ __fileRef: files[i].ref, encoding: "dataUrl" });
  }
  const visualFiles = ((mediaFiles && mediaFiles.images) || []).concat((mediaFiles && mediaFiles.videos) || []);
  for (let i = 0; i < visualFiles.length; i++) groups.visual.push({ __fileRef: visualFiles[i].ref, encoding: "dataUrl" });
  groups.visual = groups.visual.concat(uniqueMedia((imageUrls || []).concat(videoUrls || [])));
  return groups;
}
function applyGeneratedAudioSwitch(body, row, req) {
  const outputField = trimmed(row && row.audioOutputField);
  if (row && row.billByAudio === true && outputField) {
    setOutgoingPath(body, outputField, requestBoolean(req, trimmed(row.audioRequestField) || "generate_audio", row.defaultAudio !== false));
  }
}
function mediaItemShape(map) {
  const shape = map && map.itemShape;
  return shape === "string_object" || shape === "content_part" ? shape : "url";
}
function mediaUrlKey(kind, value) {
  const name = String(kind || "");
  if (name.indexOf("videos_") === 0) return "video_url";
  if (name.indexOf("audios_") === 0) return "audio_url";
  if (name.indexOf("images_") === 0) return "image_url";
  if (isAudioReference(value)) return "audio_url";
  if (isVideoReference(value)) return "video_url";
  return "image_url";
}
function requestFlag(value) {
  if (value === true) return true;
  if (typeof value !== "string") return false;
  return trimmed(value).toLowerCase() === "true";
}
function downstreamUsesFrames(req) {
  return !!(req && (requestFlag(req.first_last_frame) || requestFlag(req.firstLastFrame)));
}
function mediaAddress(value) {
  if (typeof value === "string") return trimmed(value);
  if (!value || typeof value !== "object") return "";
  return typeof value.url === "string" ? trimmed(value.url) : "";
}
function contentPartAddress(item) {
  if (!item || typeof item !== "object") return "";
  const nested = [item.image_url, item.video_url, item.audio_url];
  for (let i = 0; i < nested.length; i++) {
    const entry = nested[i];
    if (typeof entry === "string" && trimmed(entry)) return trimmed(entry);
    const address = mediaAddress(entry);
    if (address) return address;
  }
  return mediaAddress(item);
}
function downstreamRoleQueues(req) {
  const queues = {};
  const content = req && req.content;
  if (!Array.isArray(content)) return queues;
  for (let i = 0; i < content.length; i++) {
    const item = content[i];
    if (!item || typeof item !== "object") continue;
    const role = trimmed(item.role);
    const address = contentPartAddress(item);
    if (!role || !address) continue;
    if (!queues[address]) queues[address] = [];
    queues[address].push(role);
  }
  return queues;
}
function takeDownstreamRole(queues, value) {
  const address = mediaAddress(value);
  const roles = address && queues[address];
  if (!roles || !roles.length) return "";
  return roles.shift();
}
function fallbackContentRole(key) {
  if (key === "video_url") return "reference_video";
  if (key === "audio_url") return "reference_audio";
  return "reference_image";
}
function wrapMediaItem(map, value, frameIndex, downstreamRole, frames) {
  const kind = String((map && map.kind) || "");
  const key = trimmed(map && map.valueKey) || mediaUrlKey(kind, value);
  if (mediaItemShape(map) === "string_object") {
    const item = {};
    item[key] = value;
    return item;
  }
  const item = { type: key };
  item[key] = { url: value };
  const configured = trimmed(map && map.role);
  const fallback = fallbackContentRole(key);
  const automatic = !configured || configured === fallback;
  let role = downstreamRole || "";
  if (!role && (kind === "images_first" || kind === "visual_first")) role = "first_frame";
  else if (!role && (kind === "images_second" || kind === "visual_second")) role = "last_frame";
  else if (!role && frames && automatic && key === "image_url" && frameIndex === 0) role = "first_frame";
  else if (!role && frames && automatic && key === "image_url" && frameIndex === 1) role = "last_frame";
  if (!role) role = configured || fallback;
  item.role = role;
  return item;
}
function appendContentParts(body, path, parts) {
  const current = getPath(body, path);
  const existing = Array.isArray(current) ? current.slice() : [];
  for (let i = 0; i < parts.length; i++) existing.push(parts[i]);
  setOutgoingPath(body, path, existing);
}
function contentFrameRowsClaimed(map, maps) {
  const to = trimmed(map && map.to);
  for (let i = 0; i < maps.length; i++) {
    const other = maps[i] || {};
    if (other === map) continue;
    if (mediaItemShape(other) !== "content_part" || trimmed(other.to) !== to) continue;
    const kind = String(other.kind || "");
    if (kind.slice(-6) === "_first" || kind.slice(-7) === "_second") return true;
  }
  return false;
}
function skipContentFrames(map, maps, values) {
  if (mediaItemShape(map) !== "content_part" || map.outputMode === "legacy") return values;
  const kind = String(map.kind || "");
  if (kind !== "images_all" && kind !== "visual_all" && kind !== "media_all") return values;
  const to = trimmed(map.to);
  let skipFirst = false;
  let skipSecond = false;
  for (let i = 0; i < maps.length; i++) {
    const other = maps[i] || {};
    if (mediaItemShape(other) !== "content_part" || trimmed(other.to) !== to) continue;
    const otherKind = String(other.kind || "");
    if (kind === "images_all") {
      if (otherKind === "images_first") skipFirst = true;
      if (otherKind === "images_second") skipSecond = true;
    } else {
      if (otherKind === "images_first" || otherKind === "visual_first") skipFirst = true;
      if (otherKind === "images_second" || otherKind === "visual_second") skipSecond = true;
    }
  }
  if (!skipFirst && !skipSecond) return values;
  const rest = [];
  for (let n = 0; n < values.length; n++) {
    if (n === 0 && skipFirst) continue;
    if (n === 1 && skipSecond) continue;
    rest.push(values[n]);
  }
  return rest;
}
function placeContentPrompt(body, row) {
  const maps = configuredMediaMaps(row);
  let target = "";
  for (let i = 0; i < maps.length; i++) {
    const map = maps[i] || {};
    if (map.kind !== "copy" && mediaItemShape(map) === "content_part" && trimmed(map.to)) {
      target = trimmed(map.to);
      break;
    }
  }
  if (!target) return;
  const prompt = typeof body.prompt === "string" ? body.prompt : "";
  delete body.prompt;
  const current = getPath(body, target);
  const parts = Array.isArray(current) ? current.slice() : [];
  if (trimmed(prompt) || !parts.length) parts.unshift({ type: "text", text: prompt });
  setOutgoingPath(body, target, parts);
}
function applyMediaMappings(body, row, req, groups) {
  const maps = configuredMediaMaps(row);
  const roleQueues = downstreamRoleQueues(req);
  const frames = downstreamUsesFrames(req);
  for (let i = 0; i < maps.length; i++) {
    const map = maps[i] || {};
    const to = trimmed(map.to);
    if (!to) continue;
    if (map.kind === "copy") {
      const from = trimmed(map.from);
      const value = getPath(req, from);
      if (from && hasOutgoingValue(value)) setOutgoingPath(body, to, value);
      continue;
    }
    let values = mediaValuesForMap(String(map.kind || ""), groups);
    if (map.kind === "visual_all" && map.outputMode === "legacy") {
      let skipFirst = false;
      let skipSecond = false;
      for (let n = 0; n < maps.length; n++) {
        if (maps[n].kind === "visual_first") skipFirst = true;
        if (maps[n].kind === "visual_second") skipSecond = true;
      }
      const rest = [];
      for (let n = 0; n < values.length; n++) {
        if (n === 0 && skipFirst) continue;
        if (n === 1 && skipSecond) continue;
        rest.push(values[n]);
      }
      values = rest;
    }
    values = skipContentFrames(map, maps, values);
    if (mediaItemShape(map) === "url") {
      const value = mappedMediaValue(map, values);
      if (value !== undefined) setOutgoingPath(body, to, value);
      continue;
    }
    const picked = mappedMediaValue(map, values);
    if (picked === undefined) continue;
    const list = Array.isArray(picked) ? picked : [picked];
    const wrapped = [];
    let imageCount = 0;
    const mapFrames = frames && !contentFrameRowsClaimed(map, maps);
    for (let n = 0; n < list.length; n++) {
      const itemKey = mediaUrlKey(String(map.kind || ""), list[n]);
      const frameIndex = itemKey === "image_url" ? imageCount : -1;
      if (itemKey === "image_url") imageCount += 1;
      wrapped.push(wrapMediaItem(map, list[n], frameIndex, takeDownstreamRole(roleQueues, list[n]), mapFrames));
    }
    if (mediaItemShape(map) === "content_part") appendContentParts(body, to, wrapped);
    else if (Array.isArray(picked)) setOutgoingPath(body, to, wrapped);
    else setOutgoingPath(body, to, wrapped[0]);
  }
}
function appendMediaMultipartParts(parts, row, groups) {
  const maps = configuredMediaMaps(row);
  for (let i = 0; i < maps.length; i++) {
    const map = maps[i] || {};
    const to = trimmed(map.to);
    if (!to || map.kind === "copy") continue;
    const value = mappedMediaValue(map, mediaValuesForMap(String(map.kind || ""), groups));
    if (value == null) continue;
    const values = Array.isArray(value) ? value : [value];
    for (let n = 0; n < values.length; n++) {
      const item = values[n];
      if (item && typeof item === "object" && item.__mediaFile) {
        parts.push({ name: to, fileRef: item.__mediaFile.ref, filename: item.__mediaFile.filename });
      } else if (item != null && String(item).trim()) {
        parts.push({ name: to, value: item });
      }
    }
  }
  return parts;
}
function multipartMediaGroups(imageUrls, videoUrls, audioUrls, mediaFiles) {
  const groups = mediaGroups(imageUrls, videoUrls, audioUrls, null, false);
  const kinds = ["images", "videos", "audios"];
  for (let k = 0; k < kinds.length; k++) {
    const kind = kinds[k];
    const files = (mediaFiles && mediaFiles[kind]) || [];
    for (let i = files.length - 1; i >= 0; i--) groups[kind].unshift({ __mediaFile: files[i] });
  }
  groups.visual = groups.images.concat(groups.videos);
  return groups;
}
function mediaMapTargets(row) {
  const out = [];
  const maps = configuredMediaMaps(row);
  for (let i = 0; i < maps.length; i++) {
    if (maps[i] && maps[i].kind === "copy") continue;
    const to = trimmed(maps[i] && maps[i].to);
    if (to) out.push(to.split(".")[0]);
  }
  return out;
}

export const protocols = {
  openai_video: {
    decodeRequest: function (ctx) {
      let req = {};
      if (ctx.body && ctx.body.kind === "json") req = ctx.body.value || {};
      else if (ctx.body && ctx.body.kind === "multipart") {
        const fields = ctx.body.fields || {};
        const ks = Object.keys(fields);
        for (let i = 0; i < ks.length; i++) {
          const values = fields[ks[i]] || [];
          if (!values.length) continue;
          req[ks[i]] = values.length === 1 ? values[0] : values.slice();
        }
      }
      const model = trimmed(ctx.model || req.model);
      if (!model) throw new Error("model is required");
      if (!trimmed(req.prompt) && !trimmed(req.input)) throw new Error("prompt is required");
      req.model = model;
      const requestedResolution = takeRequestEnumField(req, "resolution");
      if (requestedResolution != null && req.image_size == null && req.imageSize == null) {
        req.image_size = requestedResolution;
      }
      takeRequestEnumField(req, "video_input");
      takeRequestEnumField(req, "input_video_seconds");
      const images = collectImages(req, (PROFILE.refAccept || []).concat(PROFILE.videoRefAccept || []), 1);
      const requestFiles = ctx.files || [];
      const files = requestFiles.length;
      const row = findModel(model, req) || {};
      const uploadedVideos = countUploadedVideos(requestFiles);
      if (row.allowVideoUpload !== true && uploadedVideos > 0) {
        throw new Error("此模型未启用视频上传处理");
      }
      const configuredMax = Math.floor(Number(row.maxReferenceVideos));
      const maxVideos = isFinite(configuredMax) && configuredMax > 0 ? Math.min(configuredMax, 32) : 1;
        if (countReferenceVideos(req, requestFiles) > maxVideos) {
          throw new Error("此模型最多允许 " + maxVideos + " 个参考视频");
      }
      const audioFiles = splitAudioFiles(requestFiles).audio;
      const audioCount = collectReferenceAudios(req).length + audioFiles.length;
      if (audioCount > audioLimit(row)) throw new Error("此模型最多允许 " + audioLimit(row) + " 个参考音频");
      if (audioCount > 0 && !trimmed(row.audioField) && !hasAudioMediaMap(row)) throw new Error("此模型未配置上游音频输入字段");
      const kind = row.objectType || PROFILE.objectType;
      return { kind: "submit", model: model, action: officialSubmitAction(kind, images.length > 0 || files > 0 || audioCount > 0), requestBody: req };
    },
    render: function (_ctx, task) {
      return publicResultFields(task);
    },
  },
};

function hasOutgoingValue(value) {
  if (value == null) return false;
  if (typeof value === "string" && !trimmed(value)) return false;
  if (Array.isArray(value) && value.length === 0) return false;
  return true;
}
function applyImageMaps(body, row, req, images, files) {
  const arr = [];
  if (files && files.length) {
    for (let i = 0; i < files.length; i++) arr.push({ __fileRef: files[i].ref, encoding: "dataUrl" });
  }
  if (images && images.length) {
    for (let i = 0; i < images.length; i++) arr.push(images[i]);
  }
  const maps = (row && row.imageMaps) || [];
  if (!maps.length) {
    if (!arr.length) return;
    const imageField = (row && trimmed(row.imageField)) || "images";
    const first = row && trimmed(row.firstFrameField);
    const last = row && trimmed(row.lastFrameField);
    let idx = 0;
    if (first && arr[idx] != null) {
      body[first] = arr[idx];
      idx += 1;
    }
    if (last && arr[idx] != null) {
      body[last] = arr[idx];
      idx += 1;
    }
    const rest = arr.slice(idx);
    if (!imageField || !rest.length) return;
    body[imageField] = imageField === "image" && rest.length === 1 ? rest[0] : rest;
    return;
  }
  let skipFirst = false;
  let skipSecond = false;
  for (let i = 0; i < maps.length; i++) {
    if (maps[i].kind === "images_first") skipFirst = true;
    if (maps[i].kind === "images_second") skipSecond = true;
  }
  for (let i = 0; i < maps.length; i++) {
    const map = maps[i];
    const to = trimmed(map && map.to);
    if (!to) continue;
    if (map.kind === "copy") {
      const from = trimmed(map.from);
      if (!from || !req || !hasOutgoingValue(req[from])) continue;
      body[to] = req[from];
      continue;
    }
    if (map.kind === "images_first") {
      if (arr[0] != null) body[to] = arr[0];
      continue;
    }
    if (map.kind === "images_second") {
      if (arr[1] != null) body[to] = arr[1];
      continue;
    }
    const rest = [];
    for (let n = 0; n < arr.length; n++) {
      if (n === 0 && skipFirst) continue;
      if (n === 1 && skipSecond) continue;
      rest.push(arr[n]);
    }
    if (!rest.length) continue;
    body[to] = to === "image" && rest.length === 1 ? rest[0] : rest;
  }
}
function writeQuality(body, row, req) {
  if (billingKind(row) === "video") return;
  const mode = row && row.qualityMode;
  if (mode === "const") {
    body.quality = trimmed((row && row.qualityValue) || "medium") || "medium";
    return;
  }
  if (mode === "copy" && req && hasOutgoingValue(req.quality)) {
    body.quality = req.quality;
    return;
  }
  if (!mode && row && row.sendQuality && req && hasOutgoingValue(req.quality)) body.quality = req.quality;
}


function writeResponseFormat(body, req) {
  const mode = PROFILE.responseFormatMode || "off";
  if (mode === "const") {
    body.response_format = PROFILE.responseFormatValue === "b64_json" ? "b64_json" : "url";
    return;
  }
  if (mode === "copy" && typeof req.response_format === "string" && trimmed(req.response_format)) {
    body.response_format = trimmed(req.response_format);
  }
}
function writeOutgoingSeconds(body, row, seconds, req) {
  if (usesVideoDurationRules(row)) {
    const mode = secondsUpstreamMode(row);
    delete body.seconds;
    delete body.duration;
    if (mode === "field") body.seconds = seconds;
    if (mode === "passthrough") {
      if (Object.prototype.hasOwnProperty.call(req, "seconds")) body.seconds = typeof req.seconds === "string" ? seconds : Number(seconds);
      if (Object.prototype.hasOwnProperty.call(req, "duration")) body.duration = typeof req.duration === "string" ? seconds : Number(seconds);
      if (body.seconds === undefined && body.duration === undefined && !secondsInModelName(row.upstream || req.model)) {
        body.seconds = seconds;
      }
    }
    return;
  }
  const mode = secondsUpstreamMode(row);
  if (mode === "passthrough") {
    if (req && Object.prototype.hasOwnProperty.call(req, "seconds")) body.seconds = req.seconds;
    if (req && Object.prototype.hasOwnProperty.call(req, "duration")) body.duration = req.duration;
    return;
  }
  if (mode === "model") {
    delete body.seconds;
    return;
  }
  if (mode === "field" && seconds) body.seconds = String(seconds);
}
function writeImageCount(body, row, req) {
  if (!row || row.objectType === "video") return;
  delete body.n;
  delete body.image_count;
  if (row.billByImageCount !== true) return;
  const hasN = req && req.n != null && req.n !== "";
  const hasCount = req && req.image_count != null && req.image_count !== "";
  if (!hasN && !hasCount) return;
  const raw = hasN ? req.n : req.image_count;
  const n = Number(raw);
  const count = !isFinite(n) || n < 1 ? 1 : Math.min(Math.floor(n), 128);
  if (hasN) body.n = count;
  else body.image_count = count;
}
function mapsMetadataPath(value) {
  return /^metadata(?:$|[.\[])/.test(trimmed(value));
}
function applyExtraFields(body, req, row) {
  const fields = PROFILE.extraFields || [];
  const mediaMaps = row ? (row.mediaMaps || []).concat(row.imageMaps || []) : [];
  for (let i = 0; i < fields.length; i++) {
    const field = fields[i];
    const to = trimmed(field && field.to);
    if (!to || to === "model" || to === "prompt") continue;
    if (field.metadataFallback && (
      Object.prototype.hasOwnProperty.call(body, "metadata") ||
      fields.some(function (other) {
        return !other.metadataFallback && (trimmed(other.to) === "metadata" || (other.kind === "copy" && trimmed(other.from) === "metadata"));
      }) ||
      mediaMaps.some(function (map) {
        return map && (mapsMetadataPath(map.to) || (map.kind === "copy" && mapsMetadataPath(map.from)));
      })
    )) continue;
    if (field.kind === "const") {
      if (field.value != null && String(field.value) !== "") body[to] = field.value;
      continue;
    }
    const from = trimmed(field && field.from);
    if (!from || !req || !hasOutgoingValue(req[from])) continue;
    body[to] = req[from];
  }
}
function imageMapTargets(row) {
  const out = [];
  const maps = (row && row.imageMaps) || [];
  for (let i = 0; i < maps.length; i++) {
    const to = trimmed(maps[i] && maps[i].to);
    if (to) out.push(to);
  }
  if (row && trimmed(row.imageField)) out.push(trimmed(row.imageField));
  if (row && trimmed(row.firstFrameField)) out.push(trimmed(row.firstFrameField));
  if (row && trimmed(row.lastFrameField)) out.push(trimmed(row.lastFrameField));
  return out;
}
function shouldUseMultipart(hasImages) {
  const type = PROFILE.contentType || "json";
  if (type === "multipart") return true;
  if (type === "smart") return hasImages;
  return false;
}
function isFilePlaceholder(value) {
  return !!(value && typeof value === "object" && typeof value.__fileRef === "string");
}
function jsonBodyToMultipartParts(body, files, urlImages, stripKeys) {
  const parts = [];
  const skip = {};
  for (let i = 0; i < stripKeys.length; i++) if (stripKeys[i]) skip[stripKeys[i]] = true;
  const field = trimmed(PROFILE.formImageField) || "input_reference";
  skip[field] = true;
  const keys = Object.keys(body);
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const value = body[key];
    if (skip[key] || value == null) continue;
    if (isFilePlaceholder(value)) continue;
    if (Array.isArray(value)) {
      let allFiles = true;
      for (let n = 0; n < value.length; n++) if (!isFilePlaceholder(value[n])) allFiles = false;
      if (allFiles) continue;
    }
    if (typeof value === "object") {
      parts.push({ name: key, value: JSON.stringify(value) });
      continue;
    }
    parts.push({ name: key, value: value });
  }
  if (files && files.length) {
    for (let i = 0; i < files.length; i++) {
      parts.push({ name: field, fileRef: files[i].ref, filename: files[i].filename });
    }
  }
  for (let i = 0; i < urlImages.length; i++) {
    if (typeof urlImages[i] === "string" && trimmed(urlImages[i])) {
      parts.push({ name: field, value: trimmed(urlImages[i]) });
    }
  }
  return parts;
}

export function buildSubmitRequest(ctx) {
  const req = ctx.requestBody || {};
  const row = findModel(ctx.model, req) || findModel(ctx.upstreamModel, req);
  if (!row) throw new Error("unsupported model: " + (ctx.model || ""));
  const resolved = applyModel(row, Object.assign({}, req, { model: ctx.model }));
  const imageUrls = collectImages(req, PROFILE.refAccept, PROFILE.refMax);
  const videoUrls = collectImages(req, PROFILE.videoRefAccept);
  const images = imageUrls.slice();
  for (let i = 0; i < videoUrls.length; i++) {
    if (images.indexOf(videoUrls[i]) < 0) images.push(videoUrls[i]);
  }
  const mediaFiles = splitMediaFiles(ctx.files || []);
  const files = mediaFiles.images.concat(mediaFiles.videos);
  const audioFiles = mediaFiles.audios;
  const audios = collectReferenceAudios(req);
  const hasImages = images.length > 0 || files.length > 0;
  const hasAudio = audios.length > 0 || audioFiles.length > 0;
  const body = { model: resolved.upstream, prompt: req.prompt || req.input || "" };
  if (row.sendSize && resolved.size) body.size = resolved.size;
  if ((row.sendAspect || resolved.aspect) && resolved.aspect) {
    body[row.aspectField || PROFILE.aspectField || "aspect_ratio"] = resolved.aspect;
  }
  if (row.sendImageSize && resolved.tier) {
    body[row.imageSizeField || PROFILE.imageSizeField || "image_size"] = resolved.tier;
  }
  writeQuality(body, row, req);
  if (PROFILE.createQuery && PROFILE.createQuery.replyType) body.replyType = PROFILE.createQuery.replyType;
  const useMultipart = shouldUseMultipart(hasImages || hasAudio);
  const modernMedia = hasConfiguredMediaMaps(row) && !(useMultipart && usesOnlyLegacyMediaMaps(row));
  if (modernMedia) {
    applyGeneratedAudioSwitch(body, row, req);
    if (!useMultipart) {
      applyMediaMappings(body, row, req, mediaGroups(imageUrls, videoUrls, audios, mediaFiles, true));
      placeContentPrompt(body, row);
    } else {
      applyMediaMappings(body, row, req, mediaGroups([], [], [], null, false));
    }
  } else {
    applyAudioInputs(body, row, req, audios, audioFiles, !useMultipart);
  }
  if (!modernMedia) {
    if (!useMultipart) applyImageMaps(body, row, req, images, files);
    else {
      const maps = (row && row.imageMaps) || [];
      for (let i = 0; i < maps.length; i++) {
        if (maps[i].kind !== "copy") continue;
        const from = trimmed(maps[i].from);
        const to = trimmed(maps[i].to);
        if (!from || !to || !hasOutgoingValue(req[from])) continue;
        body[to] = req[from];
      }
    }
  }
  applyExtraFields(body, req, row);
  if (resolved.firstLastFrame !== undefined) body.first_last_frame = resolved.firstLastFrame;
  writeResponseFormat(body, req);
  writeOutgoingSeconds(body, row, resolved.seconds, req);
  writeImageCount(body, row, req);
  let p = PROFILE.createPath;
  if (PROFILE.byReferenceImage) p = hasImages ? PROFILE.byReferenceImage.with || p : PROFILE.byReferenceImage.without || p;
  const descriptor = {
    url: joinUrl(ctx.baseUrl, p, PROFILE.createQuery),
    method: PROFILE.createMethod || "POST",
    headers: { Authorization: "Bearer " + ctx.apiKey },
    rewriteModel: resolved.upstream,
    action: officialSubmitAction(row.objectType || PROFILE.objectType, hasImages || hasAudio),
  };
  if (useMultipart) {
    descriptor.bodyType = "multipart";
    if (modernMedia) {
      const baseParts = jsonBodyToMultipartParts(body, [], [], mediaMapTargets(row));
      descriptor.parts = appendMediaMultipartParts(
        baseParts,
        row,
        multipartMediaGroups(imageUrls, videoUrls, audios, mediaFiles)
      );
    } else {
      descriptor.parts = appendAudioMultipartParts(
        jsonBodyToMultipartParts(body, files, images, imageMapTargets(row)),
        row,
        audioFiles
      );
    }
    return descriptor;
  }
  descriptor.headers["Content-Type"] = "application/json";
  descriptor.body = body;
  return descriptor;
}

function legacyImageResultsparseSubmitResponse(ctx, response) {
  const body = response.body || {};
  const configuredId = getPath(body, PROFILE.taskIdPath);
  const id = configuredId || body.id || body.task_id || body.taskId || (body.data && (body.data.id || body.data.task_id));
  if (id) return { taskId: String(id), taskData: body };
  if (PROFILE.acceptSubmitResult) {
    const url = pickResultUrl(body);
    if (url) {
      const taskId = String((ctx && ctx.publicTaskId) || "image");
      if (!trimmed(OSS_URL)) return { taskId: taskId, taskData: body, immediate: { status: "SUCCESS", progress: "100%", url: url } };
      return { taskId: taskId, taskData: body };
    }
    let message = "";
    const err = body.error;
    if (typeof err === "string") message = String(err).trim();
    else if (err && typeof err === "object") message = String(err.message || "").trim();
    if (!message) message = String(body.message || "").trim();
    if (message) throw new Error(message);
  }
  throw new Error("upstream task id is empty");
}

// OSS 无 URL 时最多打这么多次图床，满了回退上游地址。手改这一行。
const REHOST_MAX_ATTEMPTS = 5;

export function buildQueryRequest(ctx) {
  const state = ctx.state || {};
  if (state.phase === "agent_proxy" && state.upstreamUrl) {
    const base = String(PROFILE.mediaProxyBaseUrl || "").replace(new RegExp("/+$"), "");
    return {
      url: base + "/v1/agent/media/register",
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: {
        task_id: ctx.publicTaskId,
        upstream_url: state.upstreamUrl,
        public_base_url: base,
      },
    };
  }
  const rehostUrl = pendingRehostUrl(ctx);
  if (rehostUrl) {
    return { url: OSS_URL, method: "POST", headers: { "Content-Type": "application/json" }, body: { url: rehostUrl, originalName: "result" } };
  }
  if (state.phase === "rehost" && state.upstreamUrl) {
    return { url: OSS_URL, method: "POST", headers: { "Content-Type": "application/json" }, body: { url: state.upstreamUrl, originalName: "result" } };
  }
  return {
    url: joinUrl(ctx.baseUrl, PROFILE.queryPath, PROFILE.queryQuery, ctx.taskId),
    method: PROFILE.queryMethod || "GET",
    headers: { Authorization: "Bearer " + ctx.apiKey },
  };
}

export function parseTaskResult(ctx, body) {
  const state = ctx.state || {};
  if (state.phase === "agent_proxy") {
    const proxyUrl = pickResultUrl(body);
    if (!proxyUrl) return { status: "FAILURE", reason: "副后端公开地址生成失败，请联系管理员" };
    return { status: "SUCCESS", url: proxyUrl, progress: "100%", state: { phase: "done", ossUrl: proxyUrl } };
  }
  if (state.phase === "rehost") {
    const ossUrl = pickConfiguredAddress(body, PROFILE.ossResultPath || "url", false);
    if (ossUrl) {
      const secondaryPath = PROFILE.ossSecondaryResultPath || "";
      const secondaryUrl = secondaryPath ? pickConfiguredAddress(body, secondaryPath, false) : "";
      return { status: "SUCCESS", url: ossUrl, progress: "100%", state: { phase: "done", ossUrl: ossUrl, secondaryUrl: secondaryUrl } };
    }
    const attempts = Number(state.attempts || 0) + 1;
    if (attempts < REHOST_MAX_ATTEMPTS) {
      return { status: "IN_PROGRESS", progress: "99%", state: { phase: "rehost", upstreamUrl: state.upstreamUrl, attempts: attempts } };
    }
    if (PROFILE.ossFailureAction === "fail_refund") {
      return { status: "FAILURE", reason: "转存图床失败，请联系管理员" };
    }
    if (PROFILE.ossFailureAction === "agent_proxy_success") {
      return { status: "IN_PROGRESS", progress: "99%", state: { phase: "agent_proxy", upstreamUrl: state.upstreamUrl } };
    }
    const keptUrl = httpAddress(state.upstreamUrl) || pickResultUrl(body);
    return { status: "IN_PROGRESS", progress: "99%", state: { phase: "rehost", upstreamUrl: keptUrl, attempts: 0 } };
  }
  if (state.phase === "fallback") {
    if (trimmed(OSS_URL)) {
      const keptUrl = httpAddress(state.upstreamUrl) || pickResultUrl(body);
      return { status: "IN_PROGRESS", progress: "99%", state: { phase: "rehost", upstreamUrl: keptUrl, attempts: 0 } };
    }
    const url = pickResultUrl(body) || state.upstreamUrl;
    if (!url) return { status: "FAILURE", reason: "rehost failed and upstream url is empty" };
    return { status: "SUCCESS", url: url, progress: "100%", state: { phase: "done", ossUrl: "" } };
  }
  const mapped = mapStatus(body && (body.status || body.state || (body.data && body.data.status)));
  if (mapped === "FAILURE") return { status: "FAILURE", reason: sanitizePublicErrorMessage((body && body.error && (body.error.message || body.error)) || (body && body.message) || "task failed") };
  if (mapped && mapped !== "SUCCESS") return { status: mapped === "QUEUED" ? "QUEUED" : "IN_PROGRESS" };
  const upstreamUrl = pickResultUrl(body);
  if (!upstreamUrl) {
    if (mapped === "SUCCESS") return { status: "FAILURE", reason: "upstream succeeded without a result url" };
    return { status: "IN_PROGRESS" };
  }
  if (!trimmed(OSS_URL)) {
    return { status: "SUCCESS", url: upstreamUrl, progress: "100%", state: { phase: "done", ossUrl: "" } };
  }
  return { status: "IN_PROGRESS", progress: "99%", state: { phase: "rehost", upstreamUrl: upstreamUrl, attempts: 0 } };
}

function billableSeconds(row, req) {
  if (usesVideoDurationRules(row)) return resolveBilledVideoDuration(row, req);
  if (!row || row.billBySeconds !== true) return 1;
  const fromName = Number(secondsInModelName(req && req.model));
  if (isFinite(fromName) && fromName > 0) return fromName;
  const raw = req && (req.seconds != null ? req.seconds : req.duration);
  const n = Number(raw);
  if (isFinite(n) && n > 0) return n;
  const fallback = Number(row.defaultSeconds);
  return isFinite(fallback) && fallback > 0 ? fallback : 1;
}

export function extractUsage(ctx) {
  const req = Object.assign({}, ctx.requestBody || {}, { model: ctx.model || (ctx.requestBody && ctx.requestBody.model) || "" });
  const row = findModel(ctx.model, req) || findModel(ctx.upstreamModel, req) || {};
  const resolution = resolveBillingResolution(req, row);
  assertSupportedResolution(row, resolution);
  if (billingKind(row) === "video") {
    const usage = {
      resolution: resolution,
    };
    if (row.billByReferenceVideo === true) {
      usage.video_input = (hasReferenceVideo(req) || countReferenceVideos(req, ctx.files || []) > 0) ? "video" : "none";
    }
    if (row.billByInputVideoSeconds === true) {
      const hasInputVideo = hasReferenceVideo(req) || countReferenceVideos(req, ctx.files || []) > 0;
      const reserved = Number(row.inputVideoReserveSeconds);
      usage.input_video_seconds = hasInputVideo && isFinite(reserved) && reserved > 0 ? reserved : 0;
    }
    if (row.billByAudio === true) usage.generate_audio = requestBoolean(req, trimmed(row.audioRequestField) || "generate_audio", row.defaultAudio !== false);
    if (row.billBySeconds === true || row.requestCountField !== "request_count") usage.seconds = billableSeconds(row, req);
    else usage.request_count = 1;
    return usage;
  }
  return { resolution: resolution, image_count: imageCount(row, req) };
}

export function extractUsageOnComplete(task, result, body) {
  if (!result || result.status !== "SUCCESS") return {};
  const row = findModel(task && task.model, {}) || findModel(task && task.upstreamModel, {}) || {};
  if (row.billByInputVideoSeconds !== true) return {};
  const path = trimmed(row.inputVideoSecondsPath) || "usage.input_seconds";
  const raw = getPath(body, path);
  if (raw == null || (typeof raw === "string" && trimmed(raw) === "")) return {};
  const seconds = Number(raw);
  const configuredMax = Number(row.inputVideoMaxSeconds || row.inputVideoReserveSeconds);
  const maxSeconds = isFinite(configuredMax) && configuredMax > 0 ? Math.min(configuredMax, 3600) : 3600;
  if (!isFinite(seconds) || seconds < 0 || seconds > maxSeconds) return {};
  return { input_video_seconds: seconds };
}

function legacyImageResultslistArtifacts(task) {
  if (task.status !== "SUCCESS") return [];
  const requestBody = (task && (task.requestBody || task.request_body)) || {};
  const properties = (task && task.properties) || {};
  const data = (task && task.data) || {};
  const candidates = [
    requestBody.model,
    properties.origin_model_name,
    properties.upstream_model_name,
    task && task.model,
    data && data.model,
  ];
  let row = null;
  for (let i = 0; i < candidates.length; i++) {
    const candidate = trimmed(candidates[i]);
    if (!candidate) continue;
    row = findModel(candidate, Object.assign({}, requestBody, { model: candidate }));
    if (row) break;
  }
  let type = row && (row.objectType === "image" || row.objectType === "video")
    ? row.objectType
    : PROFILE.objectType;
  if (type !== "image" && type !== "video") type = "file";
  return [{ key: "result", type: type }];
}

function legacyImageResultsbuildContentRequest(ctx) {
  const url = pickResultUrl(ctx.data) || (ctx.state && ctx.state.ossUrl);
  if (!url) throw new Error("artifact_not_found");
  return { url: url, method: "GET", credentialless: true };
}


// Visual downstream image protocol v1
(function () {
  if (PROFILE.downstreamImageSync !== true) return;
  if (protocols.openai_image) throw new Error("downstreamImageSync.existingProtocol");
  function imageURLs(body) {
    function entries(value) {
      if (value == null) return [];
      const values = Array.isArray(value) ? value : [value];
      const urls = [];
      for (let i = 0; i < values.length; i++) {
        const item = values[i];
        const url = typeof item === "string" ? item : item && (item.url || item.image_url || item.download_url || item.origin_url || item.r2Url);
        if (typeof url !== "string" || !/^https?:\/\//i.test(url)) throw new Error("image result must contain HTTP URLs");
        if (urls.indexOf(url) === -1) urls.push(url);
      }
      if (urls.length > 1) throw new Error("this visual plugin supports a single image per task");
      return urls;
    }
    if (!body || typeof body !== "object") return [];
    const primaryPath = trimmed(OSS_URL) ? PROFILE.ossResultPath : PROFILE.resultPath;
    const direct = getPath(body, primaryPath);
    if (direct != null && direct !== "") {
      // A configured result object can itself contain a URL list.
      if (typeof direct === "object" && !Array.isArray(direct) && !direct.url) return imageURLs(direct);
      return entries(direct);
    }
    if (body.success === true && body.data && !Array.isArray(body.data)) return imageURLs(body.data);
    const collections = [body.urls, Array.isArray(body.data) ? body.data : null, body.results, body.detail && body.detail.data];
    for (let i = 0; i < collections.length; i++) {
      if (Array.isArray(collections[i]) && collections[i].length) return entries(collections[i]);
    }
    // Keep every legacy scalar fallback (including video_url used by older
    // image tasks), instead of maintaining a second incompatible field list.
    const url = pickResultUrl(body);
    if (url) return entries(url);
    if (body.data && typeof body.data === "object") return imageURLs(body.data);
    return [];
  }
  function imageRow(model, body) {
    const row = findModel(model, body);
    if (!row || row.objectType !== "image") throw new Error("unsupported image model");
    return row;
  }
  protocols.openai_image = {
    decodeRequest: function (ctx) {
      let req = {};
      const files = ctx.files || (ctx.body && ctx.body.files) || [];
      if (ctx.body && ctx.body.kind === "json") {
        const value = ctx.body.value;
        if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("request body must be an object");
        req = Object.assign({}, value);
      } else if (ctx.body && ctx.body.kind === "multipart") {
        const fields = ctx.body.fields || {};
        const names = Object.keys(fields);
        for (let i = 0; i < names.length; i++) {
          const values = fields[names[i]] || [];
          if (!values.length) continue;
          if (values.length > 1 && !/^image(\[\d*\])?$/.test(names[i])) throw new Error(names[i] + " must be provided once");
          req[names[i]] = values.length === 1 ? values[0] : values.slice();
        }
        if (req.n !== undefined) req.n = Number(req.n);
        if (req.stream === "false") req.stream = false;
      } else throw new Error("JSON or multipart body required");
      const model = trimmed(ctx.model);
      if (!model) throw new Error("model is required");
      imageRow(ctx.upstreamModel || model, req);
      if (typeof req.prompt !== "string" || !trimmed(req.prompt)) throw new Error("prompt is required");
      if (req.stream !== undefined && req.stream !== false) throw new Error("stream is not supported on the synchronous image endpoint");
      if (req.background !== undefined && typeof req.background !== "string") throw new Error("image background must be a string");
      if (req.mask !== undefined) throw new Error("mask is not supported by this visual plugin");
      if (req.response_format !== undefined && req.response_format !== "url" && req.response_format !== "b64_json") throw new Error("response_format must be url or b64_json");
      if (req.n !== undefined && req.n !== 1) throw new Error("this visual plugin supports n=1 only");
      if (req.image_count !== undefined && req.image_count !== 1) throw new Error("this visual plugin supports image_count=1 only");
      const standardImages = collectImages(req, ["image", "image[]"], 129);
      if (standardImages.length && !collectImages(req, PROFILE.refAccept, 129).length) {
        setOutgoingPath(req, (PROFILE.refAccept || [])[0] || "images", standardImages);
      }
      const images = collectImages(req, PROFILE.refAccept, 129);
      for (let i = 0; i < files.length; i++) {
        if (!/^image(\[\d*\])?$/.test(files[i].field || "") || !/^image\//i.test(files[i].mimeType || "")) throw new Error("only image uploads are supported");
      }
      const hasImages = images.length > 0 || files.length > 0;
      if (ctx.operation === "edit" && !hasImages) throw new Error("image is required for edits");
      if (images.length + files.length > (PROFILE.refMax || 8)) throw new Error("too many reference images");
      req.model = model;
      // The host reads response_format from its original request context.
      // Never copy this downstream delivery option into the vendor request.
      delete req.response_format;
      delete req.stream;
      return {kind: "submit", model: model, action: hasImages ? "image_to_image" : "text_to_image", requestBody: req};
    },
    render: function (_ctx, task) {
      if (!task || task.status !== "SUCCESS") throw new Error("image task is not successful");
      const urls = imageURLs(task.data);
      if (!urls.length) throw new Error("image task has no result URLs");
      const secondaryPath = trimmed(OSS_URL) ? PROFILE.ossSecondaryResultPath : PROFILE.upstreamSecondaryPath;
      const secondary = secondaryPath ? getPath(task.data, secondaryPath) : "";
      return {data: urls.map(function (url) {
        const out = PROFILE.resultFields
          ? publicAddressFields(url, typeof secondary === "string" ? secondary : "")
          : {url: url};
        out.url = url;
        return out;
      })};
    },
  };
  // Preserve the original query and transfer strategy. Refuse unexpected
  // multi-image results before the legacy parser can select its first URL.
  const originalParseTaskResult = parseTaskResult;
  parseTaskResult = function (ctx, body, response) {
    const row = findModel(ctx.upstreamModel || ctx.model, {});
    const mapped = mapStatus(body && (body.status || body.state || (body.data && body.data.status)));
    if (row && row.objectType === "image" && (!ctx.state || !ctx.state.phase) && (!mapped || mapped === "SUCCESS")) {
      try { imageURLs(body); }
      catch (error) { return {status: "FAILURE", reason: String(error.message || error)}; }
    }
    return originalParseTaskResult(ctx, body, response);
  };
})();


// Visual downstream responses protocol v1
(function () {
  if (PROFILE.downstreamImageSync !== true) return;
  if (protocols.openai_responses) throw new Error("downstreamImageSync.existingProtocol");
  protocols.openai_responses = {
    decodeRequest: function (ctx) {
      if (!ctx.body || ctx.body.kind !== "json") throw new Error("Responses requires a JSON body");
      const body = ctx.body.value;
      if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("request body must be an object");
      if (ctx.stream || (body.stream !== undefined && body.stream !== false)) throw new Error("only synchronous Responses requests are supported");
      if (body.background !== undefined && body.background !== false) throw new Error("background Responses requests are not supported");
      if (body.previous_response_id != null || body.conversation != null) throw new Error("only a single user input is supported");
      if (body.instructions != null && body.instructions !== "") throw new Error("instructions are not supported; include the image prompt in input");
      if (body.tools !== undefined && (!Array.isArray(body.tools) || body.tools.length)) throw new Error("tools are not supported");
      if (body.tool_choice !== undefined && body.tool_choice !== "none" && body.tool_choice !== "auto") throw new Error("tool_choice is not supported");
      const texts = [];
      const images = [];
      function text(value) {
        if (typeof value !== "string" || !trimmed(value)) throw new Error("input text must not be empty");
        texts.push(value);
      }
      if (typeof body.input === "string") text(body.input);
      else {
        if (!Array.isArray(body.input) || body.input.length !== 1) throw new Error("input must be a string or one user message");
        const message = body.input[0];
        if (!message || (message.type !== undefined && message.type !== "message") || message.role !== "user") throw new Error("only a single user message is supported");
        if (typeof message.content === "string") text(message.content);
        else {
          if (!Array.isArray(message.content) || !message.content.length) throw new Error("user content is required");
          for (let i = 0; i < message.content.length; i++) {
            const part = message.content[i];
            if (!part || typeof part !== "object") throw new Error("invalid input content");
            if (part.type === "input_text") text(part.text);
            else if (part.type === "input_image") {
              if (part.file_id != null || typeof part.image_url !== "string" || !/^https?:\/\/[^\s<>]+$/i.test(part.image_url)) throw new Error("reference images require HTTP URLs; file IDs and inline images are not supported");
              images.push(part.image_url);
            } else throw new Error("only input_text and input_image are supported");
          }
        }
      }
      if (!texts.length) throw new Error("an image prompt is required");
      const request = {prompt: texts.join("\n"), n: 1};
      const fields = ["size", "quality", "aspect_ratio", "aspectRatio", "resolution", "image_size", "imageSize", "n", "image_count"];
      for (let i = 0; i < fields.length; i++) if (body[fields[i]] !== undefined) request[fields[i]] = body[fields[i]];
      if (body.response_format !== undefined) throw new Error("Responses returns image links; response_format is only supported on Images endpoints");
      if (body.mask !== undefined) throw new Error("mask is not supported by this visual plugin");
      if (images.length) setOutgoingPath(request, (PROFILE.refAccept || [])[0] || "images", images);
      return protocols.openai_image.decodeRequest(Object.assign({}, ctx, {operation: images.length ? "edit" : "generate", files: [], body: {kind: "json", value: request}}));
    },
    renderFinal: function (ctx, task) {
      // Validate the same single-image result as Images, but deliver only a
      // host-owned artifact URL. Never expose the private vendor URL here.
      protocols.openai_image.render(ctx, task);
      const artifacts = ctx.artifacts || {};
      const keys = Object.keys(artifacts);
      if (keys.length !== 1) throw new Error("a single host image artifact is required");
      const artifact = artifacts[keys[0]];
      if (!artifact || (artifact.type !== "image" && artifact.type !== "file") || typeof artifact.url !== "string" || !artifact.url || /[\s<>]/.test(artifact.url)) throw new Error("host image artifact URL is unavailable");
      return {output: [{type: "message", role: "assistant", content: [{type: "output_text", text: "![image](<" + artifact.url + ">)", annotations: [], logprobs: []}]}]};
    },
  };
})();

// Visual downstream usage v2
function withVisualDownstreamUsage(render, protocol) {
  function usageObject(value) {
    return value && typeof value === "object" && !Array.isArray(value);
  }
  function usageValue(value, key, depth) {
    if (depth > 8) return false;
    if (value === null || typeof value === "boolean") return true;
    if (typeof value === "number") return Number.isFinite(value) && value >= 0;
    if (typeof value === "string") {
      if (key === "modality" || key === "trafficType") return /^[A-Z_]{1,32}$/.test(value);
      if (key === "semantic" || key === "usage_semantic") return /^(anthropic|gemini|openai)$/.test(value);
      return (key === "source" || key === "usage_source") && /^(claude_messages|gemini_chat|oai_chat|oai_responses)$/.test(value);
    }
    if (Array.isArray(value)) return value.every(function (item) { return usageValue(item, "", depth + 1); });
    return usageObject(value) && Object.keys(value).every(function (name) {
      return /^[A-Za-z][A-Za-z0-9_]{0,63}$/.test(name) && usageValue(value[name], name, depth + 1);
    });
  }
  return function (ctx, task) {
    const result = render.call(this, ctx, task);
    const body = task && task.data;
    if (!task || task.status !== "SUCCESS" || !usageObject(result) || !usageObject(body)) return result;
    const wraps = ["data", "result", "response", "extensions", "extra", "metadata", "meta"];
    let fields = ["usage", "usageMetadata"];
    let candidates = [body];
    for (let depth = 0; depth <= 3 && fields.length && candidates.length; depth++) {
      const next = [];
      for (let i = 0; i < candidates.length && fields.length; i++) {
        const candidate = candidates[i];
        fields = fields.filter(function (key) {
          const value = candidate[key];
          if (!usageObject(value) || !Object.keys(value).length || JSON.stringify(value).length > 16384 || !usageValue(value, "", 0)) return true;
          result[key] = value;
          return false;
        });
        if (fields.length && depth < 3) {
          wraps.forEach(function (key) { if (usageObject(candidate[key])) next.push(candidate[key]); });
        }
      }
      candidates = next;
    }
    if (protocol === "openai_image") {
      const upstream = result.usage || {};
      const gemini = result.usageMetadata || {};
      const counts = {};
      function add(target, openAI, metadata) {
        if (Number.isSafeInteger(upstream[target]) && upstream[target] >= 0) return;
        const original = upstream[openAI];
        const value = Number.isSafeInteger(original) ? original : gemini[metadata];
        if (Number.isSafeInteger(value) && value >= 0) counts[target] = value;
      }
      add("input_tokens", "prompt_tokens", "promptTokenCount");
      add("output_tokens", "completion_tokens", "candidatesTokenCount");
      add("total_tokens", "total_tokens", "totalTokenCount");
      if (Object.keys(counts).length) result.usage = Object.assign({}, upstream, counts);
    }
    return result;
  };
}
if (typeof protocols !== "undefined" && protocols.openai_video && typeof protocols.openai_video.render === "function") {
  protocols.openai_video.render = withVisualDownstreamUsage(protocols.openai_video.render);
}

// Visual downstream image usage bindings
if (PROFILE.downstreamImageSync === true) {
  protocols.openai_image.render = withVisualDownstreamUsage(protocols.openai_image.render, "openai_image");
  protocols.openai_responses.renderFinal = withVisualDownstreamUsage(protocols.openai_responses.renderFinal);
}

// Visual downstream relay protocol v1
const RELAY_BRIDGE_ENDPOINT = "http://172.28.0.1:3007";
function relayBaseUrl() {
  return RELAY_BRIDGE_ENDPOINT;
}
function relayReferenceImage(value) {
  if (typeof value === "string") {
    const text = trimmed(value);
    if (/^(?:https?:\/\/|data:image\/)/i.test(text)) return text;
    return "";
  }
  if (value && typeof value === "object") {
    return relayReferenceImage(value.url || value.image_url);
  }
  return "";
}
function relayExtractChatInput(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("Chat request body must be a JSON object");
  }
  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (!messages.length) throw new Error("messages must not be empty");
  let userMessage = null;
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i] && messages[i].role === "user") {
      userMessage = messages[i];
      break;
    }
  }
  if (!userMessage) throw new Error("a user message is required");
  const texts = [];
  const images = [];
  function pushImage(candidate) {
    const normalized = relayReferenceImage(candidate);
    if (normalized && images.indexOf(normalized) === -1) images.push(normalized);
  }
  if (typeof userMessage.content === "string") {
    if (trimmed(userMessage.content)) texts.push(trimmed(userMessage.content));
  } else if (Array.isArray(userMessage.content)) {
    for (let i = 0; i < userMessage.content.length; i++) {
      const part = userMessage.content[i];
      if (!part || typeof part !== "object") continue;
      if ((part.type === "text" || part.type === "input_text") && typeof part.text === "string" && trimmed(part.text)) {
        texts.push(trimmed(part.text));
      } else if (part.type === "image_url" || part.type === "input_image") {
        pushImage(part.image_url || part.url);
      }
    }
  }
  if (!texts.length) throw new Error("a prompt is required");
  const maxRefs = Math.min(Math.max(Number(PROFILE.refMax) || 8, 1), 32);
  const request = { prompt: texts.join("\n"), n: 1 };
  const passFields = [
    "size",
    "quality",
    "aspect_ratio",
    "aspectRatio",
    "resolution",
    "image_size",
    "imageSize",
    "seconds",
    "duration",
    "audio",
    "generate_audio",
    "with_audio",
    "mode",
    "seed",
    "negative_prompt",
    "watermark",
    "first_last_frame",
  ];
  for (let i = 0; i < passFields.length; i++) {
    const key = passFields[i];
    if (body[key] !== undefined && body[key] !== null) request[key] = body[key];
  }
  if (images.length) {
    const sliced = images.slice(0, maxRefs);
    const refField = (PROFILE.refAccept && PROFILE.refAccept[0]) || "images";
    if (typeof setOutgoingPath === "function") setOutgoingPath(request, refField, sliced);
    else request[refField] = sliced;
  }
  return { request: request, images: images.slice(0, maxRefs) };
}
function relayExtractGeminiInput(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("Gemini request body must be a JSON object");
  }
  const contents = Array.isArray(body.contents) ? body.contents : [];
  if (!contents.length) throw new Error("contents must not be empty");
  let userContent = null;
  for (let i = contents.length - 1; i >= 0; i--) {
    const item = contents[i];
    if (item && (!item.role || item.role === "user")) {
      userContent = item;
      break;
    }
  }
  if (!userContent) throw new Error("a user content entry is required");
  const parts = Array.isArray(userContent.parts) ? userContent.parts : [];
  const texts = [];
  const images = [];
  function pushImage(candidate) {
    const normalized = relayReferenceImage(candidate);
    if (normalized && images.indexOf(normalized) === -1) images.push(normalized);
  }
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part || typeof part !== "object") continue;
    if (typeof part.text === "string" && trimmed(part.text)) {
      texts.push(trimmed(part.text));
    }
    const inline = part.inlineData || part.inline_data;
    if (inline && typeof inline === "object" && typeof inline.data === "string" && trimmed(inline.data)) {
      const mime = trimmed(inline.mimeType || inline.mime_type) || "image/png";
      pushImage("data:" + mime + ";base64," + trimmed(inline.data));
    }
    const fileData = part.fileData || part.file_data;
    if (fileData && typeof fileData === "object") {
      pushImage(fileData.fileUri || fileData.file_uri);
    }
  }
  if (!texts.length) throw new Error("a prompt is required");
  const maxRefs = Math.min(Math.max(Number(PROFILE.refMax) || 8, 1), 32);
  const request = { prompt: texts.join("\n"), n: 1 };
  const genCfg = body.generationConfig || body.generation_config || {};
  const imgCfg = genCfg.imageConfig || genCfg.image_config || {};
  if (imgCfg.aspectRatio) request.aspect_ratio = imgCfg.aspectRatio;
  if (imgCfg.aspect_ratio) request.aspect_ratio = imgCfg.aspect_ratio;
  if (imgCfg.imageSize) request.image_size = imgCfg.imageSize;
  if (imgCfg.image_size) request.image_size = imgCfg.image_size;
  if (images.length) {
    const sliced = images.slice(0, maxRefs);
    const refField = (PROFILE.refAccept && PROFILE.refAccept[0]) || "images";
    if (typeof setOutgoingPath === "function") setOutgoingPath(request, refField, sliced);
    else request[refField] = sliced;
  }
  return { request: request, images: images.slice(0, maxRefs) };
}
function relayBuildUpstreamDescriptor(ctx, reqModel, requestBody) {
  const submitFn = typeof legacybuildSubmitRequest === "function" ? legacybuildSubmitRequest : buildSubmitRequest;
  const descriptor = submitFn({
    baseUrl: ctx.baseUrl,
    apiKey: "",
    model: reqModel,
    upstreamModel: reqModel,
    requestBody: requestBody,
    files: [],
    publicTaskId: "",
  });
  const headers = {};
  if (descriptor && descriptor.headers && typeof descriptor.headers === "object") {
    const keys = Object.keys(descriptor.headers);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (k.toLowerCase() === "authorization") continue;
      headers[k] = descriptor.headers[k];
    }
  }
  const prepared = {
    url: descriptor.url,
    method: descriptor.method || "POST",
    headers: headers,
    body: descriptor.body,
    bodyType: descriptor.bodyType || "json",
    parts: descriptor.parts,
  };
  if (prepared.parts && Array.isArray(prepared.parts)) {
    for (let i = 0; i < prepared.parts.length; i++) {
      const part = prepared.parts[i];
      if (typeof part.value === "string" && /^(?:https?:\/\/|data:image\/)/i.test(part.value)) {
        part.is_file = true;
      }
    }
  }
  return prepared;
}
function relayParseErrorMessage(raw, fallback) {
  try {
    const parsed = JSON.parse(raw);
    if (parsed && parsed.error && typeof parsed.error.message === "string" && parsed.error.message) {
      return parsed.error.message;
    }
    if (parsed && typeof parsed.message === "string" && parsed.message) {
      return parsed.message;
    }
  } catch (_ignored) {}
  return fallback;
}
function relayIsChannelTestFingerprint(protocol, body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return false;
  if (protocol === "gemini") {
    const contents = Array.isArray(body.contents) ? body.contents : [];
    if (contents.length !== 1) return false;
    const parts = contents[0] && Array.isArray(contents[0].parts) ? contents[0].parts : [];
    if (parts.length !== 1 || trimmed(parts[0] && parts[0].text) !== "hi") return false;
    const genCfg = body.generationConfig && typeof body.generationConfig === "object" ? body.generationConfig : {};
    if (Number(genCfg.maxOutputTokens) !== 3000) return false;
    if (genCfg.imageConfig || body.tools) return false;
    return true;
  }
  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (messages.length !== 1) return false;
  const msg = messages[0];
  if (!msg || msg.role !== "user" || typeof msg.content !== "string" || trimmed(msg.content) !== "hi") return false;
  const maxTok = Number(body.max_tokens || body.max_completion_tokens || 0);
  if (maxTok !== 16) return false;
  if (
    body.temperature != null ||
    body.top_p != null ||
    body.tools != null ||
    body.tool_choice != null ||
    body.response_format != null ||
    body.n != null
  ) {
    return false;
  }
  return true;
}
export function convertRequest(ctx, req) {
  const path = String((ctx && ctx.path) || (req && req.path) || "");
  const isGemini = path.indexOf("/v1beta/models/") === 0;
  const protocol = isGemini ? "gemini" : "openai_chat";
  const extracted = isGemini ? relayExtractGeminiInput(req.body) : relayExtractChatInput(req.body);
  const reqModel = trimmed(req.model || (req.body && req.body.model));
  const row = findModel(reqModel, extracted.request) || {};
  const isVideo = row.objectType === "video";
  const resolved = applyModel(row, Object.assign({}, extracted.request, { model: reqModel }));
  const upstreamRequest = relayBuildUpstreamDescriptor(ctx, reqModel, extracted.request);
  const upstreamMode = PROFILE.upstreamMode === "sync" ? "sync" : "async";
  const syncCfg = PROFILE.syncBridge || {};
  const asyncLayers = upstreamMode === "async" && PROFILE.asyncImageResults;
  const layerModel = asyncLayers ? asyncLayers.model : syncCfg.imageLayerModel;
  const imageLayers = asyncLayers
    ? (!trimmed(OSS_URL) || layerModel === row.downstream)
    : !isVideo && Boolean(layerModel) && layerModel === row.downstream;
  const referenceFields = typeof configuredMediaMaps === "function"
    ? uniqueMedia(configuredMediaMaps(row).filter(function (m) { return m.kind !== "copy"; }).map(function (m) { return m.to; }).concat(imageMapTargets(row)))
    : [];
  const resultPaths = Array.isArray(syncCfg.resultPaths) && syncCfg.resultPaths.length
    ? syncCfg.resultPaths
    : (PROFILE.resultPath ? [PROFILE.resultPath] : []);
  const configuredSec = Number(syncCfg.upstreamSeconds) || 0;
  const upstreamSeconds = isVideo
    ? Math.max(configuredSec, 600)
    : (configuredSec || 300);
  const fastAsyncTest =
    isVideo &&
    !imageLayers &&
    upstreamMode === "async" &&
    PROFILE.downstreamFastVideoTest !== false &&
    relayIsChannelTestFingerprint(protocol, req.body);
  const payload = {
    contract_version: 1,
    downstream_protocol: protocol,
    media_kind: isVideo ? "video" : "image",
    fast_async_test: fastAsyncTest,
    client_stream: Boolean(req.stream),
    gemini_output_mode: "inline_data",
    upstream_mode: upstreamMode,
    plugin_key: meta.key,
    plugin_version: meta.version,
    model: reqModel,
    upstream_model: resolved.upstream || reqModel,
    format: syncCfg.format || "prepared",
    upstream_base_url: ctx.baseUrl,
    upstream_seconds: upstreamSeconds,
    result_paths: resultPaths,
    upstream_secondary_path: PROFILE.upstreamSecondaryPath || "",
    image_config: { aspectRatio: resolved.aspect || (upstreamMode === "sync" && syncCfg.format === "gemini" && billingKind(row) === "image" && /^\d+[x×*]\d+$/i.test(trimmed(resolved.size).replace(/\s/g, "")) ? resolveAspect(extracted.request, row) : ""), imageSize: resolved.tier || "" },
    request: upstreamRequest,
    references: extracted.images,
    reference_fields: referenceFields,
    transfer: {
      url: OSS_URL,
      seconds: PROFILE.ossTimeoutSeconds || 30,
      attempts: PROFILE.ossAttempts || 2,
      max_failures: PROFILE.ossMaxFailures || 0,
      failure_action: PROFILE.ossFailureAction || "fail_refund",
      public_base_url: PROFILE.mediaProxyBaseUrl || "",
      primary_path: PROFILE.ossResultPath || "url",
      secondary_path: PROFILE.ossSecondaryResultPath || "",
    },
  };
  if (isVideo || PROFILE.downstreamGeminiOutputMode === "markdown_url") {
    payload.gemini_output_mode = "markdown_url";
  } else if (imageLayers && PROFILE.downstreamGeminiOutputMode === "file_data") {
    payload.gemini_output_mode = "file_data";
  }
  if (imageLayers) {
    payload.image_layers = true;
    if (asyncLayers) {
      payload.result_paths = [asyncLayers.collection.trim()];
      payload.image_address_path = asyncLayers.address.trim();
      if (asyncLayers.urlArrayFirst === true) payload.result_url_array_first = true;
    }
  }
  if (upstreamMode === "async") {
    payload.async_query = {
      url_template: joinUrl(ctx.baseUrl, PROFILE.queryPath || "/v1/videos/{id}", PROFILE.queryQuery, "{id}"),
      method: PROFILE.queryMethod || "GET",
      task_id_path: PROFILE.taskIdPath || "",
      status_path: PROFILE.statusPath || "",
      result_path: PROFILE.resultPath || "",
      accept_submit_result: PROFILE.acceptSubmitResult === true,
      poll_interval_ms: 2000,
    };
  }
  return {
    url: relayBaseUrl() + "/v1/sync-bridge/relay/execute",
    body: payload,
    stream: true,
    state: {
      protocol: protocol,
      model: reqModel,
      clientStream: Boolean(req.stream),
      completed: false,
    },
  };
}
export function convertResponse(_ctx, resp) {
  const status = resp && resp.status ? Number(resp.status) : 502;
  const message = relayParseErrorMessage(resp && resp.body, "副后端中转返回错误 (HTTP " + status + ")");
  return { error: { status: status >= 400 && status <= 599 ? status : 502, message: message, type: "upstream_error" } };
}
export function convertStreamEvent(ctx, input) {
  const state = (ctx && ctx.state) || { protocol: "openai_chat", model: "", clientStream: false, completed: false };
  if (input && input.done) {
    if (state.completed) return {};
    return { error: { status: 502, message: "副后端流意外中断，未返回成品", type: "upstream_error" } };
  }
  if (!input || !input.data) return {};
  let event;
  try {
    event = JSON.parse(input.data);
  } catch (_ignored) {
    return {};
  }
  if (!event || typeof event !== "object") return {};
  if (event.type === "ping") return {};
  if (event.type === "error") {
    const status = Number(event.status) || 400;
    return {
      error: {
        status: status >= 400 && status <= 599 ? status : 400,
        message: String(event.message || "生成失败"),
        type: String(event.error_type || "upstream_error"),
      },
    };
  }
  if (event.type === "final" && event.body) {
    const nextState = {
      protocol: state.protocol,
      model: state.model,
      clientStream: state.clientStream,
      completed: true,
    };
    if (!state.clientStream) {
      return { body: event.body, state: nextState };
    }
    if (state.protocol === "gemini") {
      return { events: [{ data: event.body }], state: nextState };
    }
    const reply = event.body;
    const id = reply.id || "chatcmpl-relay";
    const created = reply.created || Math.floor(Date.now() / 1000);
    const model = reply.model || state.model;
    const choice = Array.isArray(reply.choices) && reply.choices[0] ? reply.choices[0] : {};
    const content = (choice.message && choice.message.content) || "";
    const usage = reply.usage || { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 };
    return {
      events: [
        {
          data: {
            id: id,
            object: "chat.completion.chunk",
            created: created,
            model: model,
            choices: [{ index: 0, delta: { role: "assistant", content: content }, finish_reason: null }],
          },
        },
        {
          data: {
            id: id,
            object: "chat.completion.chunk",
            created: created,
            model: model,
            choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
          },
        },
        {
          data: {
            id: id,
            object: "chat.completion.chunk",
            created: created,
            model: model,
            choices: [],
            usage: usage,
          },
        },
        { data: "[DONE]" },
      ],
      state: nextState,
    };
  }
  return {};
}
// End visual downstream relay protocol v1

// Visual asynchronous image results

// Async public media result addresses

function writePublicVideoAddresses(result, urls) {
  delete result.async_image_outputs;
  delete result.async_video_outputs;
  if (urls.length > 1) {
    ["cdn_url", "r2Url", "cdnurl", "download_url", "urls"].forEach(function (field) { delete result[field]; });
    const fields = configuredResultFields(PROFILE.resultFields, "").concat(
      configuredResultFields(PROFILE.secondaryResultFields, "")
    );
    fields.forEach(function (field) {
      if (typeof result[field] === "string" && httpAddress(result[field])) delete result[field];
    });
  }
  result.image_url = urls[0];
  result.video_url = urls[0];
  result.url = urls.length === 1 ? urls[0] : urls;
}

export function parseSubmitResponse(ctx, response) {
  const result = legacyImageResultsparseSubmitResponse(ctx, response);
  if (!PROFILE.asyncImageResults) return result;
  const row = findModel(ctx.model, ctx.requestBody || {}) || findModel(ctx.upstreamModel, ctx.requestBody || {});
  const passthrough = !trimmed(OSS_URL);
  if (!row || (!passthrough && (row.billByInputVideoSeconds === true || row.downstream !== PROFILE.asyncImageResults.model))) return result;
  const body = response.body || {};
  const id = getPath(body, PROFILE.taskIdPath) || body.id || body.task_id || body.taskId || getPath(body, "data.id") || getPath(body, "data.task_id");
  if (!id) return result;
  const paths = PROFILE.asyncImageResults;
  if (passthrough) {
    return Object.assign({}, result, {state: Object.assign({}, result.state, {asyncMediaPassthrough: row.objectType})});
  }
  const state = Object.assign({}, result.state, {asyncImageResults: {
    collection: paths.collection.trim(), address: paths.address.trim(),
    urlArrayFirst: paths.urlArrayFirst === true,
    publicResultURLs: true,
    mediaKind: row.objectType,
    transfer: {
      OSSURL: OSS_URL, OSSResultPath: PROFILE.ossResultPath, OSSSecondaryResultPath: PROFILE.ossSecondaryResultPath,
      OSSTimeoutSeconds: PROFILE.ossTimeoutSeconds, OSSMaxFailures: PROFILE.ossMaxFailures,
      ResultPath: PROFILE.resultPath, ResultFields: PROFILE.resultFields, SecondaryResultFields: PROFILE.secondaryResultFields
    }
  }});
  return Object.assign({}, result, {state: state});
}

const legacyImageResultsParse = parseTaskResult;
parseTaskResult = function (ctx, body, response) {
  if (ctx.state && ctx.state.asyncMediaPassthrough) {
    const status = mapStatus(body && (body.status || body.state || (body.data && body.data.status)));
    if (!status || status === "SUCCESS") {
      const outputs = asyncPassthroughOutputs({data: body}, status === "SUCCESS");
      if (outputs) return {status: "SUCCESS", progress: "100%", url: outputs[0].url};
      if (status === "SUCCESS") return {status: "FAILURE", progress: "100%", reason: "上游成品缺少有效地址"};
    }
    if (status === "FAILURE") return legacyImageResultsParse(ctx, body, response);
    return {status: status || "IN_PROGRESS"};
  }
  if (ctx.state && ctx.state.asyncImageResults) {
    const status = mapStatus(body && (body.status || body.state || (body.data && body.data.status)));
    if (status === "FAILURE") return legacyImageResultsParse(ctx, body, response);
    return {status: "IN_PROGRESS", progress: "99%"};
  }
  return legacyImageResultsParse(ctx, body, response);
};

function asyncPassthroughOutputs(task, allowKnownAddress) {
  const paths = PROFILE.asyncImageResults;
  const data = task && task.data;
  if (!paths || !data || trimmed(OSS_URL)) return null;
  let value = getPath(data, paths.collection);
  if (paths.urlArrayFirst === true) {
    value = [data.url, value, getPath(value, paths.address)].find(function (candidate) {
      return Array.isArray(candidate) && candidate.length > 0;
    }) || pickResultUrl(data) || (allowKnownAddress !== false && knownAddress(data));
  } else if (!Array.isArray(value) && (typeof value !== "string" || !value.trim())) {
    value = getPath(value, paths.address) || data.url || data.image_url || data.video_url;
  }
  const candidates = Array.isArray(value) ? value : [value];
  if (!candidates.length) return null;
  const outputs = [];
  for (let i = 0; i < candidates.length; i++) {
    const item = candidates[i];
    const url = trimmed(typeof item === "string" ? item : getPath(item, paths.address));
    if (!/^https?:\/\/[^\s<>]+$/i.test(url)) return null;
    outputs.push({url: url});
  }
  return outputs;
}

function asyncHostedOutputs(task, field) {
  const outputs = task && task.data && task.data[field];
  if (!Array.isArray(outputs) || !outputs.length) return null;
  return outputs.every(function (output) {
    return output && typeof output.url === "string" && /^https?:\/\/[^\s<>]+$/i.test(output.url);
  }) ? outputs : null;
}

function asyncPublishedHostedOutputs(task) {
  const data = task && task.data;
  if (!PROFILE.asyncImageResults || !trimmed(OSS_URL) || !data) return null;
  if (Array.isArray(data.url) && data.url.length && data.url.every(function (url) {
    return typeof url === "string" && /^https?:\/\/[^\s<>]+$/i.test(url);
  })) {
    return data.url.map(function (url) { return {url: url}; });
  }
  if (typeof data.url !== "string" || !httpAddress(data.url) || data.image_url !== data.url || data.video_url !== data.url) return null;
  const primary = configuredResultFields(PROFILE.resultFields, "url,image_url,video_url");
  const secondaryFields = configuredResultFields(PROFILE.secondaryResultFields, "cdn_url");
  for (let i = 0; i < secondaryFields.length; i++) {
    if (primary.indexOf(secondaryFields[i]) !== -1) continue;
    const secondary = readHttpPath(data, secondaryFields[i]);
    if (secondary) return [{url: data.url, cdn_url: secondary}];
  }
  return [{url: data.url}];
}

function asyncMediaOutputs(task) {
  return asyncHostedOutputs(task, "async_image_outputs") || asyncHostedOutputs(task, "async_video_outputs") || asyncPublishedHostedOutputs(task) || asyncPassthroughOutputs(task);
}

const legacyImageResultsRender = protocols.openai_video.render;
protocols.openai_video.render = function (ctx, task) {
  const result = legacyImageResultsRender.call(this, ctx, task);
  const outputs = task.status === "SUCCESS" && asyncMediaOutputs(task);
  if (outputs) {
    const first = outputs[0].url;
    const secondary = outputs.length === 1 && trimmed(OSS_URL) && httpAddress(outputs[0].cdn_url);
    if (secondary) Object.assign(result, publicAddressFields(first, secondary));
    writePublicVideoAddresses(result, outputs.map(function (output) { return output.url; }));
    const size = task.data.size;
    if (result.size == null && typeof size === "string" && size.length <= 256) result.size = size;
  }
  return result;
};

function listVisualImageLayerArtifacts(task) {
  const outputs = task.status === "SUCCESS" && asyncMediaOutputs(task);
  if (!outputs) return legacyImageResultslistArtifacts(task);
  const isVideo = (task.state && task.state.asyncMediaPassthrough === "video") ||
    outputs === task.data.async_video_outputs || task.data.object === "video";
  return outputs.slice(0, 64).map(function (_output, index) {
    return {key: index === 0 ? "result" : "image-" + index, type: isVideo ? "video" : "image"};
  });
}

export function buildContentRequest(ctx) {
  const outputs = asyncMediaOutputs(ctx);
  if (!outputs) return legacyImageResultsbuildContentRequest(ctx);
  const key = ctx.artifactKey || "result";
  const index = key === "result" ? 0 : (/^image-[1-9]\d*$/.test(key) ? Number(key.slice(6)) : -1);
  if (!outputs[index]) throw new Error("artifact_not_found");
  return {url: outputs[index].url, method: "GET", credentialless: true};
}

// Visual image layer delivery

// The host caps signed attachments and Responses content parts at 64 entries.
const VISUAL_LAYER_HOST_LIMIT = 64;
function visualImageLayerData(task) {
  const raw = task && task.data || {};
  return raw.success === true ? raw.data || {} : raw;
}
export function listArtifacts(task) {
  const artifacts = listVisualImageLayerArtifacts(task);
  const data = visualImageLayerData(task);
  if (data.image_layers === true || Array.isArray(data.async_image_outputs)) {
    return artifacts.slice(0, VISUAL_LAYER_HOST_LIMIT);
  }
  return artifacts;
}

(function () {
  if (!protocols.openai_image || !protocols.openai_responses) return;
  function deliveredLayers(task) {
    if (!task || task.status !== "SUCCESS" || !task.data) return null;
    const data = visualImageLayerData(task);
    const syncLayers = data.image_layers === true;
    const outputs = syncLayers ? data.outputs : data.async_image_outputs;
    if (!syncLayers && outputs === undefined) {
      return typeof asyncMediaOutputs === "function" ? asyncMediaOutputs(task) : null;
    }
    if (!Array.isArray(outputs) || !outputs.length) throw new Error("invalid image layers");
    if (outputs.some(function (layer) {
      return !layer || typeof layer.url !== "string" || !/^https?:\/\/[^\s<>]+$/i.test(layer.url);
    })) throw new Error("image layer must contain its hosted URL");
    return outputs;
  }
  const originalImageRender = protocols.openai_image.render;
  protocols.openai_image.render = withVisualDownstreamUsage(function (ctx, task) {
    const layers = deliveredLayers(task);
    if (!layers) return originalImageRender.call(this, ctx, task);
    return {data: layers.map(function (layer) {
      const fields = PROFILE.resultFields ? publicAddressFields(layer.url, layer.cdn_url || "") : {};
      fields.url = layer.url;
      return fields;
    })};
  }, "openai_image");
  const originalResponsesRender = protocols.openai_responses.renderFinal;
  protocols.openai_responses.renderFinal = withVisualDownstreamUsage(function (ctx, task) {
    const layers = deliveredLayers(task);
    if (!layers) return originalResponsesRender.call(this, ctx, task);
    const artifacts = ctx.artifacts || {};
    const raw = visualImageLayerData(task);
    const markdown = layers.map(function (layer, index) {
      if (index >= VISUAL_LAYER_HOST_LIMIT) return "![image](<" + layer.url + ">)";
      const key = raw.image_layers !== true && index === 0 ? "result" : "image-" + index;
      const artifact = artifacts[key];
      if (!artifact || (artifact.type !== "image" && artifact.type !== "file") || typeof artifact.url !== "string" || !artifact.url || /[\s<>]/.test(artifact.url)) {
        throw new Error("host layer artifact is unavailable");
      }
      return "![image](<" + artifact.url + ">)";
    });
    if (markdown.length > VISUAL_LAYER_HOST_LIMIT) {
      const last = VISUAL_LAYER_HOST_LIMIT - 1;
      const remaining = markdown.slice(last).join("\n\n");
      markdown.length = last;
      markdown.push(remaining);
    }
    const content = markdown.map(function (text) {
      return {type: "output_text", text: text, annotations: [], logprobs: []};
    });
    return {output: [{type: "message", role: "assistant", content: content}]};
  });
})();
