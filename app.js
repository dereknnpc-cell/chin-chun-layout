/**
 * CHIN CHUN FACTORY LAYOUT - INTERACTIVE MULTI-FLOOR CAD & CIRCULATION ENGINE
 * Modular Equipment Planner, Architectural Components, Circulation Routes, and 2F Warehouse Mezzanine
 */

(function () {
  // --- Global Constants & Scale ---
  const BAY_SIZE_M = 5.0; // 5.0 meters per column bay (X-axis)
  const COLS_X = 21;      // X1 to X21 (100.0m total width)
  const COLS_Y = 9;       // Y1 to Y9 (40.0m structural grid from the EPS source)
  const COL_SIZE_M = 0.5; // 500mm concrete column

  const SCALE = 24.0;     // 24 SVG pixels per meter
  const OFFSET_X = 260;   // Left margin for Y-axis bubbles & dims
  const OFFSET_Y = 220;   // Top margin for X-axis bubbles & dims
  const TOTAL_W_M = (COLS_X - 1) * BAY_SIZE_M; // 100.0m
  const TOTAL_H_M = 70.0; // 70.0m total height including south CNC area

  // Expanded drawing viewport; these dimensions are not surveyed site boundaries.
  const SITE_EXP_W_M = 140.0;
  const SITE_EXP_H_M = 90.0;
  const SITE_MARGIN_X_M = 20.0; // 20m West & East outdoor space
  const SITE_MARGIN_Y_M = 20.0; // 20m North & South outdoor space

  const SVG_WIDTH = Math.round((SITE_EXP_W_M + 40) * SCALE + OFFSET_X);
  const SVG_HEIGHT = Math.round((SITE_EXP_H_M + 40) * SCALE + OFFSET_Y);

  // --- Storage Keys ---
  const STORAGE_KEY_LAYOUT = "chin_chun_layout_custom_v2";
  const STORAGE_KEY_CUSTOM_LIB = "chin_chun_custom_equipment_lib_v2";

  // --- Initial Factory Baseline Data ---
  const INITIAL_LAYOUT = {
  "date": "2026/08/05",
  "grid": {
    "cols_x": 21,
    "cols_y": 9,
    "bay_size": 5,
    "col_size": 0.5,
    "origin_x": 0,
    "origin_y": 0,
    "factory_depth": 40,
    "factory_width": 100
  },
  "flows": [
    {
      "id": "flow_forklift_main",
      "dash": "8,4",
      "name": "中央物流幹道主動線 (Main Forklift Corridor)",
      "type": "forklift",
      "color": "#F59E0B",
      "points": [
        {
          "x": -1,
          "y": 47.5
        },
        {
          "x": 79,
          "y": 47.5
        }
      ],
      "width_m": 3,
      "arrow_direction": "both"
    },
    {
      "id": "flow_connector_ns",
      "dash": "8,4",
      "name": "南北物料聯絡動線 (North-South Connector)",
      "type": "forklift",
      "color": "#F59E0B",
      "points": [
        {
          "x": 53,
          "y": 36.5
        },
        {
          "x": 53,
          "y": 48.5
        }
      ],
      "width_m": 2.2,
      "arrow_direction": "both"
    },
    {
      "id": "flow_pedestrian_1",
      "dash": "4,4",
      "name": "作業人員安全步行動線 (Pedestrian Walkway)",
      "type": "pedestrian",
      "color": "#10B981",
      "points": [
        {
          "x": 39,
          "y": 46.5
        },
        {
          "x": 52,
          "y": 46.5
        },
        {
          "x": 52,
          "y": 31
        }
      ],
      "width_m": 1.2,
      "arrow_direction": "forward"
    },
    {
      "id": "flow_process_adh_cut",
      "dash": "6,3",
      "name": "貼合至裁切原料製程流向 (Process Flow)",
      "type": "process",
      "color": "#3B82F6",
      "points": [
        {
          "x": 38,
          "y": 6
        },
        {
          "x": 43,
          "y": 6
        },
        {
          "x": 43,
          "y": 12.5
        }
      ],
      "width_m": 1.5,
      "arrow_direction": "forward"
    }
  ],
  "title": "金讚廠房工程平面配置圖 (Chin Chun Layout)",
  "walls": [
    {
      "id": "wall_1",
      "x1": 0,
      "x2": 0,
      "y1": 0,
      "y2": 40,
      "name": "主廠房西側外牆",
      "type": "exterior",
      "thickness": 0.3
    },
    {
      "id": "wall_2",
      "x1": 0,
      "x2": 55,
      "y1": 0,
      "y2": 0,
      "name": "主廠房北側外牆（西段）",
      "type": "exterior",
      "thickness": 0.3
    },
    {
      "id": "wall_3",
      "x1": 100,
      "x2": 100,
      "y1": 0,
      "y2": 40,
      "name": "東側建築外牆",
      "type": "exterior",
      "thickness": 0.3
    },
    {
      "id": "wall_4",
      "x1": 90,
      "x2": 90,
      "y1": 20,
      "y2": 40,
      "name": "東側附屬區西牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_5",
      "x1": 90,
      "x2": 100,
      "y1": 20,
      "y2": 20,
      "name": "東側附屬區北牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_6",
      "x1": 90,
      "x2": 100,
      "y1": 25,
      "y2": 25,
      "name": "東側附屬區 Y6 分隔牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_7",
      "x1": 90,
      "x2": 100,
      "y1": 30,
      "y2": 30,
      "name": "東側附屬區 Y7 分隔牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_8",
      "x1": 90,
      "x2": 100,
      "y1": 35,
      "y2": 35,
      "name": "東側附屬區 Y8 分隔牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_9",
      "x1": 90,
      "x2": 100,
      "y1": 40,
      "y2": 40,
      "name": "東側附屬區南牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_10",
      "x1": 55,
      "x2": 85.25,
      "y1": 40,
      "y2": 40,
      "name": "主廠房南牆（中央段）",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_11",
      "x1": 0,
      "x2": 15,
      "y1": 35,
      "y2": 35,
      "name": "裝卸月台北側牆",
      "type": "interior",
      "thickness": 0.25
    },
    {
      "id": "wall_12",
      "x1": 29.75,
      "x2": 29.75,
      "y1": 0,
      "y2": 5.3,
      "name": "北側貨梯西牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_13",
      "x1": 35.25,
      "x2": 35.25,
      "y1": 0,
      "y2": 5.3,
      "name": "北側貨梯東牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_14",
      "x1": 29.75,
      "x2": 35.25,
      "y1": 5.3,
      "y2": 5.3,
      "name": "北側貨梯南牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_15",
      "x1": 35.25,
      "x2": 50,
      "y1": 30,
      "y2": 30,
      "name": "辦公區北側牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_16",
      "x1": 35,
      "x2": 35,
      "y1": 30.2,
      "y2": 35,
      "name": "辦公區西側牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_17",
      "x1": 40,
      "x2": 40,
      "y1": 30.2,
      "y2": 34.9,
      "name": "辦公區中央隔牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_18",
      "x1": 45,
      "x2": 45,
      "y1": 30.2,
      "y2": 40,
      "name": "辦公區東側牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_19",
      "x1": 40.25,
      "x2": 45,
      "y1": 35,
      "y2": 35,
      "name": "辦公區中段橫牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_20",
      "x1": 35,
      "x2": 30,
      "y1": 35,
      "y2": 35,
      "name": "西側梯廳東牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_21",
      "x1": 20,
      "x2": 30,
      "y1": 35,
      "y2": 35,
      "name": "西側梯廳北牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_22",
      "x1": 81,
      "x2": 100.7,
      "y1": 56.5,
      "y2": 56.5,
      "name": "CNC 防塵室北牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_23",
      "x1": 81,
      "x2": 81,
      "y1": 56.5,
      "y2": 66.6,
      "name": "CNC 防塵室西牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_24",
      "x1": 81,
      "x2": 100.7,
      "y1": 66.6,
      "y2": 66.6,
      "name": "CNC 防塵室南牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_25",
      "x1": 100.7,
      "x2": 100.7,
      "y1": 56.5,
      "y2": 66.6,
      "name": "CNC 防塵室東牆",
      "type": "interior",
      "thickness": 0.2
    },
    {
      "id": "wall_1789539300962",
      "x1": 20,
      "x2": 20,
      "y1": 40,
      "y2": 35,
      "name": "單面實體隔間牆",
      "type": "interior",
      "thickness": 0.3,
      "description": "新建單面實體雙線牆 (可端點拉伸與自動磁吸)"
    },
    {
      "id": "wall_1789539311074",
      "x1": 20,
      "x2": 50,
      "y1": 40,
      "y2": 40,
      "name": "單面實體隔間牆",
      "type": "interior",
      "thickness": 0.3,
      "description": "新建單面實體雙線牆 (可端點拉伸與自動磁吸)"
    },
    {
      "id": "wall_1789539415779",
      "x1": 50,
      "x2": 50,
      "y1": 30,
      "y2": 40,
      "name": "單面實體隔間牆",
      "type": "interior",
      "thickness": 0.3,
      "description": "新建單面實體雙線牆 (可端點拉伸與自動磁吸)"
    },
    {
      "id": "wall_1789539439366",
      "x1": 25,
      "x2": 25,
      "y1": 35,
      "y2": 40,
      "name": "單面實體隔間牆",
      "type": "interior",
      "thickness": 0.3,
      "description": "新建單面實體雙線牆 (可端點拉伸與自動磁吸)"
    },
    {
      "id": "wall_1789539450362",
      "x1": 30,
      "x2": 30,
      "y1": 40,
      "y2": 35,
      "name": "單面實體隔間牆",
      "type": "interior",
      "thickness": 0.3,
      "description": "新建單面實體雙線牆 (可端點拉伸與自動磁吸)"
    },
    {
      "id": "wall_1789542031631",
      "x1": 60,
      "x2": 85,
      "y1": 0,
      "y2": 0,
      "name": "單面實體隔間牆",
      "type": "interior",
      "thickness": 0.3,
      "description": "新建單面實體雙線牆 (可端點拉伸與自動磁吸)"
    },
    {
      "id": "wall_1789542071708",
      "x1": 90,
      "x2": 100,
      "y1": 0,
      "y2": 0,
      "name": "單面實體隔間牆",
      "type": "interior",
      "thickness": 0.3,
      "description": "新建單面實體雙線牆 (可端點拉伸與自動磁吸)"
    },
    {
      "id": "wall_1789542703736",
      "x1": 90.25,
      "x2": 90.25,
      "y1": 66.6,
      "y2": 56.5,
      "name": "單面實體隔間牆",
      "type": "interior",
      "thickness": 0.3,
      "description": "新建單面實體雙線牆 (可端點拉伸與自動磁吸)"
    },
    {
      "id": "wall_1789543020584",
      "x1": 40,
      "x2": 40,
      "y1": 5,
      "y2": 0,
      "name": "單面實體隔間牆",
      "type": "interior",
      "thickness": 0.3,
      "description": "新建單面實體雙線牆 (可端點拉伸與自動磁吸)"
    },
    {
      "id": "wall_1789550220011",
      "x1": 85,
      "x2": 85,
      "y1": 40,
      "y2": 30,
      "name": "單面實體隔間牆",
      "type": "interior",
      "thickness": 0.3,
      "description": "新建單面實體雙線牆 (可端點拉伸與自動磁吸)"
    }
  ],
  "aisles": [
    {
      "x": 0,
      "y": 45.5,
      "id": "aisle_1",
      "name": "中央主幹物流道 (Main Forklift Aisle 4.0M)",
      "width": 86,
      "height": 4
    },
    {
      "x": 51,
      "y": 26,
      "id": "aisle_2",
      "name": "南北向連通走道 (North-South Connector)",
      "width": 3,
      "height": 20
    },
    {
      "x": 86,
      "y": 20,
      "id": "aisle_3",
      "name": "CNC 聯絡通道 (CNC Access Aisle)",
      "width": 3,
      "height": 29.5
    },
    {
      "x": 16,
      "y": 26,
      "id": "aisle_1789540071191",
      "name": "南北向連通走道 (North-South Connector) (複製)",
      "width": 70,
      "height": 3
    },
    {
      "x": 41,
      "y": 5,
      "id": "aisle_1789540207637",
      "name": "南北向連通走道 (North-South Connector) (複製)",
      "width": 3,
      "height": 24
    },
    {
      "x": 16,
      "y": 20,
      "id": "aisle_1789540250964",
      "name": "南北向連通走道 (North-South Connector) (複製) (複製)",
      "width": 3,
      "height": 15
    },
    {
      "x": 25.5,
      "y": 0.5,
      "id": "aisle_1789540299699",
      "name": "南北向連通走道 (North-South Connector) (複製) (複製) (複製) (複製)",
      "width": 3,
      "height": 5.5
    },
    {
      "x": 5,
      "y": 11,
      "id": "aisle_1789540328207",
      "name": "南北向連通走道 (North-South Connector) (複製) (複製) (複製) (複製) (複製)",
      "width": 95,
      "height": 3
    },
    {
      "x": 56,
      "y": 0,
      "id": "aisle_1789540424610",
      "name": "南北向連通走道 (North-South Connector) (複製) (複製) (複製) (複製) (複製)",
      "width": 3,
      "height": 14
    },
    {
      "x": 76,
      "y": 5,
      "id": "aisle_1789540496476",
      "name": "南北向連通走道 (North-South Connector)",
      "width": 3,
      "height": 21
    }
  ],
  "author": "Derek Yeh",
  "floors": [
    {
      "id": "1F",
      "desc": "使用者原繪圖100×40M；廠內隔間及柱位沿用原繪",
      "elev": "原廠+1.50 / 外棚+1.00M",
      "name": "主廠房生產線"
    },
    {
      "id": "2F",
      "desc": "380m² 夾層倉儲區",
      "elev": "EL. +4.40M",
      "name": "左側倉庫夾層"
    },
    {
      "id": "OVERLAY",
      "desc": "1F+2F 結構對齊",
      "elev": "ALL",
      "name": "雙層透視疊加"
    }
  ],
  "columns": [
    {
      "x": 0,
      "y": 0,
      "id": "col_x1_y1",
      "code": "C-X1-Y1",
      "name": "結構柱 X1-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 5,
      "y": 0,
      "id": "col_x2_y1",
      "code": "C-X2-Y1",
      "name": "結構柱 X2-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 10,
      "y": 0,
      "id": "col_x3_y1",
      "code": "C-X3-Y1",
      "name": "結構柱 X3-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 15,
      "y": 0,
      "id": "col_x4_y1",
      "code": "C-X4-Y1",
      "name": "結構柱 X4-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 20,
      "y": 0,
      "id": "col_x5_y1",
      "code": "C-X5-Y1",
      "name": "結構柱 X5-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 25,
      "y": 0,
      "id": "col_x6_y1",
      "code": "C-X6-Y1",
      "name": "結構柱 X6-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 30,
      "y": 0,
      "id": "col_x7_y1",
      "code": "C-X7-Y1",
      "name": "結構柱 X7-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 35,
      "y": 0,
      "id": "col_x8_y1",
      "code": "C-X8-Y1",
      "name": "結構柱 X8-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 40,
      "y": 0,
      "id": "col_x9_y1",
      "code": "C-X9-Y1",
      "name": "結構柱 X9-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 45,
      "y": 0,
      "id": "col_x10_y1",
      "code": "C-X10-Y1",
      "name": "結構柱 X10-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 50,
      "y": 0,
      "id": "col_x11_y1",
      "code": "C-X11-Y1",
      "name": "結構柱 X11-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 55,
      "y": 0,
      "id": "col_x12_y1",
      "code": "C-X12-Y1",
      "name": "結構柱 X12-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 60,
      "y": 0,
      "id": "col_x13_y1",
      "code": "C-X13-Y1",
      "name": "結構柱 X13-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 65,
      "y": 0,
      "id": "col_x14_y1",
      "code": "C-X14-Y1",
      "name": "結構柱 X14-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 70,
      "y": 0,
      "id": "col_x15_y1",
      "code": "C-X15-Y1",
      "name": "結構柱 X15-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 75,
      "y": 0,
      "id": "col_x16_y1",
      "code": "C-X16-Y1",
      "name": "結構柱 X16-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 80,
      "y": 0,
      "id": "col_x17_y1",
      "code": "C-X17-Y1",
      "name": "結構柱 X17-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 85,
      "y": 0,
      "id": "col_x18_y1",
      "code": "C-X18-Y1",
      "name": "結構柱 X18-Y1",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 0,
      "y": 5,
      "id": "col_x1_y2",
      "code": "C-X1-Y2",
      "name": "結構柱 X1-Y2",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 30,
      "y": 5,
      "id": "col_x7_y2",
      "code": "C-X7-Y2",
      "name": "結構柱 X7-Y2",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 35,
      "y": 5,
      "id": "col_x8_y2",
      "code": "C-X8-Y2",
      "name": "結構柱 X8-Y2",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 40,
      "y": 5,
      "id": "col_x9_y2",
      "code": "C-X9-Y2",
      "name": "結構柱 X9-Y2",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 45,
      "y": 5,
      "id": "col_x10_y2",
      "code": "C-X10-Y2",
      "name": "結構柱 X10-Y2",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 50,
      "y": 5,
      "id": "col_x11_y2",
      "code": "C-X11-Y2",
      "name": "結構柱 X11-Y2",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 55,
      "y": 5,
      "id": "col_x12_y2",
      "code": "C-X12-Y2",
      "name": "結構柱 X12-Y2",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 60,
      "y": 5,
      "id": "col_x13_y2",
      "code": "C-X13-Y2",
      "name": "結構柱 X13-Y2",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 65,
      "y": 5,
      "id": "col_x14_y2",
      "code": "C-X14-Y2",
      "name": "結構柱 X14-Y2",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 70,
      "y": 5,
      "id": "col_x15_y2",
      "code": "C-X15-Y2",
      "name": "結構柱 X15-Y2",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 75,
      "y": 5,
      "id": "col_x16_y2",
      "code": "C-X16-Y2",
      "name": "結構柱 X16-Y2",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 80,
      "y": 5,
      "id": "col_x17_y2",
      "code": "C-X17-Y2",
      "name": "結構柱 X17-Y2",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 85,
      "y": 5,
      "id": "col_x18_y2",
      "code": "C-X18-Y2",
      "name": "結構柱 X18-Y2",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 0,
      "y": 10,
      "id": "col_x1_y3",
      "code": "C-X1-Y3",
      "name": "結構柱 X1-Y3",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 30,
      "y": 10,
      "id": "col_x7_y3",
      "code": "C-X7-Y3",
      "name": "結構柱 X7-Y3",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 35,
      "y": 10,
      "id": "col_x8_y3",
      "code": "C-X8-Y3",
      "name": "結構柱 X8-Y3",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 40,
      "y": 10,
      "id": "col_x9_y3",
      "code": "C-X9-Y3",
      "name": "結構柱 X9-Y3",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 45,
      "y": 10,
      "id": "col_x10_y3",
      "code": "C-X10-Y3",
      "name": "結構柱 X10-Y3",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 50,
      "y": 10,
      "id": "col_x11_y3",
      "code": "C-X11-Y3",
      "name": "結構柱 X11-Y3",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 55,
      "y": 10,
      "id": "col_x12_y3",
      "code": "C-X12-Y3",
      "name": "結構柱 X12-Y3",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 60,
      "y": 10,
      "id": "col_x13_y3",
      "code": "C-X13-Y3",
      "name": "結構柱 X13-Y3",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 65,
      "y": 10,
      "id": "col_x14_y3",
      "code": "C-X14-Y3",
      "name": "結構柱 X14-Y3",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 70,
      "y": 10,
      "id": "col_x15_y3",
      "code": "C-X15-Y3",
      "name": "結構柱 X15-Y3",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 75,
      "y": 10,
      "id": "col_x16_y3",
      "code": "C-X16-Y3",
      "name": "結構柱 X16-Y3",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 80,
      "y": 10,
      "id": "col_x17_y3",
      "code": "C-X17-Y3",
      "name": "結構柱 X17-Y3",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 85,
      "y": 10,
      "id": "col_x18_y3",
      "code": "C-X18-Y3",
      "name": "結構柱 X18-Y3",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 0,
      "y": 15,
      "id": "col_x1_y4",
      "code": "C-X1-Y4",
      "name": "結構柱 X1-Y4",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 30,
      "y": 15,
      "id": "col_x7_y4",
      "code": "C-X7-Y4",
      "name": "結構柱 X7-Y4",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 35,
      "y": 15,
      "id": "col_x8_y4",
      "code": "C-X8-Y4",
      "name": "結構柱 X8-Y4",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 40,
      "y": 15,
      "id": "col_x9_y4",
      "code": "C-X9-Y4",
      "name": "結構柱 X9-Y4",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 45,
      "y": 15,
      "id": "col_x10_y4",
      "code": "C-X10-Y4",
      "name": "結構柱 X10-Y4",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 50,
      "y": 15,
      "id": "col_x11_y4",
      "code": "C-X11-Y4",
      "name": "結構柱 X11-Y4",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 55,
      "y": 15,
      "id": "col_x12_y4",
      "code": "C-X12-Y4",
      "name": "結構柱 X12-Y4",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 60,
      "y": 15,
      "id": "col_x13_y4",
      "code": "C-X13-Y4",
      "name": "結構柱 X13-Y4",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 65,
      "y": 15,
      "id": "col_x14_y4",
      "code": "C-X14-Y4",
      "name": "結構柱 X14-Y4",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 70,
      "y": 15,
      "id": "col_x15_y4",
      "code": "C-X15-Y4",
      "name": "結構柱 X15-Y4",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 75,
      "y": 15,
      "id": "col_x16_y4",
      "code": "C-X16-Y4",
      "name": "結構柱 X16-Y4",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 80,
      "y": 15,
      "id": "col_x17_y4",
      "code": "C-X17-Y4",
      "name": "結構柱 X17-Y4",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 85,
      "y": 15,
      "id": "col_x18_y4",
      "code": "C-X18-Y4",
      "name": "結構柱 X18-Y4",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 0,
      "y": 20,
      "id": "col_x1_y5",
      "code": "C-X1-Y5",
      "name": "結構柱 X1-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 5,
      "y": 20,
      "id": "col_x2_y5",
      "code": "C-X2-Y5",
      "name": "結構柱 X2-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 10,
      "y": 20,
      "id": "col_x3_y5",
      "code": "C-X3-Y5",
      "name": "結構柱 X3-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 15,
      "y": 20,
      "id": "col_x4_y5",
      "code": "C-X4-Y5",
      "name": "結構柱 X4-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 30,
      "y": 20,
      "id": "col_x7_y5",
      "code": "C-X7-Y5",
      "name": "結構柱 X7-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 35,
      "y": 20,
      "id": "col_x8_y5",
      "code": "C-X8-Y5",
      "name": "結構柱 X8-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 40,
      "y": 20,
      "id": "col_x9_y5",
      "code": "C-X9-Y5",
      "name": "結構柱 X9-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 45,
      "y": 20,
      "id": "col_x10_y5",
      "code": "C-X10-Y5",
      "name": "結構柱 X10-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 50,
      "y": 20,
      "id": "col_x11_y5",
      "code": "C-X11-Y5",
      "name": "結構柱 X11-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 55,
      "y": 20,
      "id": "col_x12_y5",
      "code": "C-X12-Y5",
      "name": "結構柱 X12-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 60,
      "y": 20,
      "id": "col_x13_y5",
      "code": "C-X13-Y5",
      "name": "結構柱 X13-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 65,
      "y": 20,
      "id": "col_x14_y5",
      "code": "C-X14-Y5",
      "name": "結構柱 X14-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 70,
      "y": 20,
      "id": "col_x15_y5",
      "code": "C-X15-Y5",
      "name": "結構柱 X15-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 75,
      "y": 20,
      "id": "col_x16_y5",
      "code": "C-X16-Y5",
      "name": "結構柱 X16-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 80,
      "y": 20,
      "id": "col_x17_y5",
      "code": "C-X17-Y5",
      "name": "結構柱 X17-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 85,
      "y": 20,
      "id": "col_x18_y5",
      "code": "C-X18-Y5",
      "name": "結構柱 X18-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 90,
      "y": 20,
      "id": "col_x19_y5",
      "code": "C-X19-Y5",
      "name": "結構柱 X19-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 95,
      "y": 20,
      "id": "col_x20_y5",
      "code": "C-X20-Y5",
      "name": "結構柱 X20-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 100,
      "y": 20,
      "id": "col_x21_y5",
      "code": "C-X21-Y5",
      "name": "結構柱 X21-Y5",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 0,
      "y": 25,
      "id": "col_x1_y6",
      "code": "C-X1-Y6",
      "name": "結構柱 X1-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 5,
      "y": 25,
      "id": "col_x2_y6",
      "code": "C-X2-Y6",
      "name": "結構柱 X2-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 10,
      "y": 25,
      "id": "col_x3_y6",
      "code": "C-X3-Y6",
      "name": "結構柱 X3-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 15,
      "y": 25,
      "id": "col_x4_y6",
      "code": "C-X4-Y6",
      "name": "結構柱 X4-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 30,
      "y": 25,
      "id": "col_x7_y6",
      "code": "C-X7-Y6",
      "name": "結構柱 X7-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 35,
      "y": 25,
      "id": "col_x8_y6",
      "code": "C-X8-Y6",
      "name": "結構柱 X8-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 40,
      "y": 25,
      "id": "col_x9_y6",
      "code": "C-X9-Y6",
      "name": "結構柱 X9-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 45,
      "y": 25,
      "id": "col_x10_y6",
      "code": "C-X10-Y6",
      "name": "結構柱 X10-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 50,
      "y": 25,
      "id": "col_x11_y6",
      "code": "C-X11-Y6",
      "name": "結構柱 X11-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 55,
      "y": 25,
      "id": "col_x12_y6",
      "code": "C-X12-Y6",
      "name": "結構柱 X12-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 60,
      "y": 25,
      "id": "col_x13_y6",
      "code": "C-X13-Y6",
      "name": "結構柱 X13-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 65,
      "y": 25,
      "id": "col_x14_y6",
      "code": "C-X14-Y6",
      "name": "結構柱 X14-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 70,
      "y": 25,
      "id": "col_x15_y6",
      "code": "C-X15-Y6",
      "name": "結構柱 X15-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 75,
      "y": 25,
      "id": "col_x16_y6",
      "code": "C-X16-Y6",
      "name": "結構柱 X16-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 80,
      "y": 25,
      "id": "col_x17_y6",
      "code": "C-X17-Y6",
      "name": "結構柱 X17-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 85,
      "y": 25,
      "id": "col_x18_y6",
      "code": "C-X18-Y6",
      "name": "結構柱 X18-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 90,
      "y": 25,
      "id": "col_x19_y6",
      "code": "C-X19-Y6",
      "name": "結構柱 X19-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 95,
      "y": 25,
      "id": "col_x20_y6",
      "code": "C-X20-Y6",
      "name": "結構柱 X20-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 100,
      "y": 25,
      "id": "col_x21_y6",
      "code": "C-X21-Y6",
      "name": "結構柱 X21-Y6",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 0,
      "y": 30,
      "id": "col_x1_y7",
      "code": "C-X1-Y7",
      "name": "結構柱 X1-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 5,
      "y": 30,
      "id": "col_x2_y7",
      "code": "C-X2-Y7",
      "name": "結構柱 X2-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 10,
      "y": 30,
      "id": "col_x3_y7",
      "code": "C-X3-Y7",
      "name": "結構柱 X3-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 15,
      "y": 30,
      "id": "col_x4_y7",
      "code": "C-X4-Y7",
      "name": "結構柱 X4-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 20,
      "y": 30,
      "id": "col_x5_y7",
      "code": "C-X5-Y7",
      "name": "結構柱 X5-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 25,
      "y": 30,
      "id": "col_x6_y7",
      "code": "C-X6-Y7",
      "name": "結構柱 X6-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 30,
      "y": 30,
      "id": "col_x7_y7",
      "code": "C-X7-Y7",
      "name": "結構柱 X7-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 35,
      "y": 30,
      "id": "col_x8_y7",
      "code": "C-X8-Y7",
      "name": "結構柱 X8-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 40,
      "y": 30,
      "id": "col_x9_y7",
      "code": "C-X9-Y7",
      "name": "結構柱 X9-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 45,
      "y": 30,
      "id": "col_x10_y7",
      "code": "C-X10-Y7",
      "name": "結構柱 X10-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 50,
      "y": 30,
      "id": "col_x11_y7",
      "code": "C-X11-Y7",
      "name": "結構柱 X11-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 55,
      "y": 30,
      "id": "col_x12_y7",
      "code": "C-X12-Y7",
      "name": "結構柱 X12-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 60,
      "y": 30,
      "id": "col_x13_y7",
      "code": "C-X13-Y7",
      "name": "結構柱 X13-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 65,
      "y": 30,
      "id": "col_x14_y7",
      "code": "C-X14-Y7",
      "name": "結構柱 X14-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 70,
      "y": 30,
      "id": "col_x15_y7",
      "code": "C-X15-Y7",
      "name": "結構柱 X15-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 75,
      "y": 30,
      "id": "col_x16_y7",
      "code": "C-X16-Y7",
      "name": "結構柱 X16-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 80,
      "y": 30,
      "id": "col_x17_y7",
      "code": "C-X17-Y7",
      "name": "結構柱 X17-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 85,
      "y": 30,
      "id": "col_x18_y7",
      "code": "C-X18-Y7",
      "name": "結構柱 X18-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 90,
      "y": 30,
      "id": "col_x19_y7",
      "code": "C-X19-Y7",
      "name": "結構柱 X19-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 95,
      "y": 30,
      "id": "col_x20_y7",
      "code": "C-X20-Y7",
      "name": "結構柱 X20-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 100,
      "y": 30,
      "id": "col_x21_y7",
      "code": "C-X21-Y7",
      "name": "結構柱 X21-Y7",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 0,
      "y": 35,
      "id": "col_x1_y8",
      "code": "C-X1-Y8",
      "name": "結構柱 X1-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 20,
      "y": 35,
      "id": "col_x5_y8",
      "code": "C-X5-Y8",
      "name": "結構柱 X5-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 25,
      "y": 35,
      "id": "col_x6_y8",
      "code": "C-X6-Y8",
      "name": "結構柱 X6-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 30,
      "y": 35,
      "id": "col_x7_y8",
      "code": "C-X7-Y8",
      "name": "結構柱 X7-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 35,
      "y": 35,
      "id": "col_x8_y8",
      "code": "C-X8-Y8",
      "name": "結構柱 X8-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 40,
      "y": 35,
      "id": "col_x9_y8",
      "code": "C-X9-Y8",
      "name": "結構柱 X9-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 45,
      "y": 35,
      "id": "col_x10_y8",
      "code": "C-X10-Y8",
      "name": "結構柱 X10-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 50,
      "y": 35,
      "id": "col_x11_y8",
      "code": "C-X11-Y8",
      "name": "結構柱 X11-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 55,
      "y": 35,
      "id": "col_x12_y8",
      "code": "C-X12-Y8",
      "name": "結構柱 X12-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 60,
      "y": 35,
      "id": "col_x13_y8",
      "code": "C-X13-Y8",
      "name": "結構柱 X13-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 65,
      "y": 35,
      "id": "col_x14_y8",
      "code": "C-X14-Y8",
      "name": "結構柱 X14-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 70,
      "y": 35,
      "id": "col_x15_y8",
      "code": "C-X15-Y8",
      "name": "結構柱 X15-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 75,
      "y": 35,
      "id": "col_x16_y8",
      "code": "C-X16-Y8",
      "name": "結構柱 X16-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 80,
      "y": 35,
      "id": "col_x17_y8",
      "code": "C-X17-Y8",
      "name": "結構柱 X17-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 85,
      "y": 35,
      "id": "col_x18_y8",
      "code": "C-X18-Y8",
      "name": "結構柱 X18-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 90,
      "y": 35,
      "id": "col_x19_y8",
      "code": "C-X19-Y8",
      "name": "結構柱 X19-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 95,
      "y": 35,
      "id": "col_x20_y8",
      "code": "C-X20-Y8",
      "name": "結構柱 X20-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 100,
      "y": 35,
      "id": "col_x21_y8",
      "code": "C-X21-Y8",
      "name": "結構柱 X21-Y8",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 0,
      "y": 40,
      "id": "col_x1_y9",
      "code": "C-X1-Y9",
      "name": "結構柱 X1-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 20,
      "y": 40,
      "id": "col_x5_y9",
      "code": "C-X5-Y9",
      "name": "結構柱 X5-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 25,
      "y": 40,
      "id": "col_x6_y9",
      "code": "C-X6-Y9",
      "name": "結構柱 X6-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 30,
      "y": 40,
      "id": "col_x7_y9",
      "code": "C-X7-Y9",
      "name": "結構柱 X7-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 35,
      "y": 40,
      "id": "col_x8_y9",
      "code": "C-X8-Y9",
      "name": "結構柱 X8-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 40,
      "y": 40,
      "id": "col_x9_y9",
      "code": "C-X9-Y9",
      "name": "結構柱 X9-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 45,
      "y": 40,
      "id": "col_x10_y9",
      "code": "C-X10-Y9",
      "name": "結構柱 X10-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 50,
      "y": 40,
      "id": "col_x11_y9",
      "code": "C-X11-Y9",
      "name": "結構柱 X11-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 55,
      "y": 40,
      "id": "col_x12_y9",
      "code": "C-X12-Y9",
      "name": "結構柱 X12-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 60,
      "y": 40,
      "id": "col_x13_y9",
      "code": "C-X13-Y9",
      "name": "結構柱 X13-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 65,
      "y": 40,
      "id": "col_x14_y9",
      "code": "C-X14-Y9",
      "name": "結構柱 X14-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 70,
      "y": 40,
      "id": "col_x15_y9",
      "code": "C-X15-Y9",
      "name": "結構柱 X15-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 75,
      "y": 40,
      "id": "col_x16_y9",
      "code": "C-X16-Y9",
      "name": "結構柱 X16-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 80,
      "y": 40,
      "id": "col_x17_y9",
      "code": "C-X17-Y9",
      "name": "結構柱 X17-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 85,
      "y": 40,
      "id": "col_x18_y9",
      "code": "C-X18-Y9",
      "name": "結構柱 X18-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 90,
      "y": 40,
      "id": "col_x19_y9",
      "code": "C-X19-Y9",
      "name": "結構柱 X19-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 95,
      "y": 40,
      "id": "col_x20_y9",
      "code": "C-X20-Y9",
      "name": "結構柱 X20-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    },
    {
      "x": 100,
      "y": 40,
      "id": "col_x21_y9",
      "code": "C-X21-Y9",
      "name": "結構柱 X21-Y9",
      "color": "#334155",
      "floor": "1F",
      "width": 0.5,
      "height": 0.5,
      "category": "Column",
      "rotation": 0
    }
  ],
  "version": "V2.6",
  "equipment": [
    {
      "x": 5.24,
      "y": 1.06,
      "id": "eq_dc_n1_1",
      "code": "N1-1",
      "name": "DC (集塵設備/DC)",
      "zone": "ADH 1",
      "color": "#4A90E2",
      "floor": "1F",
      "width": 1.35,
      "height": 3.74,
      "category": "ADH"
    },
    {
      "x": 10,
      "y": 0.73,
      "id": "eq_vcut2_j1_1",
      "code": "J1-1",
      "name": "V Cut 2 (V型裁斷機)",
      "zone": "ADH 1",
      "color": "#F5A623",
      "floor": "1F",
      "width": 4.45,
      "height": 4.57,
      "category": "Cutting"
    },
    {
      "x": 19,
      "y": 0.5,
      "id": "eq_tcut2",
      "code": "T Cut 2",
      "name": "T Cut 2 (裁切機 2)",
      "zone": "ADH 1",
      "color": "#F5A623",
      "floor": "1F",
      "width": 4.45,
      "height": 2.4,
      "category": "Cutting"
    },
    {
      "x": 19,
      "y": 3.5,
      "id": "eq_tcut1",
      "code": "T Cut 1",
      "name": "T Cut 1 (裁切機 1)",
      "zone": "ADH 1",
      "color": "#F5A623",
      "floor": "1F",
      "width": 4.45,
      "height": 2.4,
      "category": "Cutting"
    },
    {
      "x": 4.75,
      "y": 6.15,
      "id": "eq_adh1_m1_1",
      "code": "M1-1",
      "name": "ADH 1 (貼合機主機 M1-1)",
      "zone": "ADH 1",
      "color": "#2B6CB0",
      "floor": "1F",
      "width": 30.25,
      "height": 4,
      "category": "ADH"
    },
    {
      "x": 29.75,
      "y": 0,
      "id": "eq_lift_north",
      "code": "Lift 1",
      "name": "貨梯 (北側貨梯)",
      "zone": "Utility",
      "color": "#718096",
      "floor": "1F",
      "width": 5,
      "height": 5,
      "category": "Elevator"
    },
    {
      "x": 51.5,
      "y": -1.5,
      "id": "eq_compressor",
      "code": "ปั๊มลม",
      "name": "空壓機房 (Air Compressor)",
      "zone": "Utility",
      "color": "#4A5568",
      "floor": "1F",
      "width": 2,
      "height": 1.2,
      "category": "Utility"
    },
    {
      "x": 41,
      "y": 0.5,
      "id": "eq_foam_f1_1",
      "code": "F1-1",
      "name": "Foam (發泡線主機 F1-1)",
      "zone": "Foam/Latex",
      "color": "#319795",
      "floor": "1F",
      "width": 13,
      "height": 3.8,
      "category": "Foam"
    },
    {
      "x": 65,
      "y": 0.5,
      "id": "eq_eva1_a1_1",
      "code": "A1-1",
      "name": "EVA 1 (EVA 生產線 A1-1)",
      "zone": "EVA",
      "color": "#2C7A7B",
      "floor": "1F",
      "width": 13.6,
      "height": 3.7,
      "category": "EVA"
    },
    {
      "x": 82,
      "y": 6.5,
      "id": "eq_latex_h1_1",
      "code": "H1-1",
      "name": "Latex (乳膠加工機 H1-1)",
      "zone": "Foam/Latex",
      "color": "#319795",
      "floor": "1F",
      "width": 14.82,
      "height": 2,
      "category": "Latex"
    },
    {
      "x": 4.85,
      "y": 15.2,
      "id": "eq_adh2_m2_1",
      "code": "M2-1",
      "name": "ADH 2 (貼合機主機 M2-1)",
      "zone": "ADH 2",
      "color": "#2B6CB0",
      "floor": "1F",
      "width": 28,
      "height": 4.3,
      "category": "ADH"
    },
    {
      "x": 23.91,
      "y": 19.89,
      "id": "eq_qa2_q2_2",
      "code": "Q2-2",
      "name": "QA 2 (品管檢測站 2)",
      "zone": "ADH 2",
      "color": "#3182CE",
      "floor": "1F",
      "width": 4,
      "height": 2.65,
      "category": "QC"
    },
    {
      "x": 23.95,
      "y": 22.94,
      "id": "eq_qa1_q2_1",
      "code": "Q2-1",
      "name": "QA 1 (品管檢測站 1)",
      "zone": "ADH 2",
      "color": "#3182CE",
      "floor": "1F",
      "width": 4,
      "height": 2.65,
      "category": "QC"
    },
    {
      "x": 11.55,
      "y": 25.18,
      "id": "eq_qa3_q2_3",
      "code": "Q2-3",
      "name": "QA 3 (品管檢測站 3)",
      "zone": "ADH 2",
      "color": "#3182CE",
      "floor": "1F",
      "width": 2.65,
      "height": 4,
      "category": "QC"
    },
    {
      "x": 20.09,
      "y": 30.24,
      "id": "eq_lift_west",
      "code": "貨梯",
      "name": "貨梯 (西側重型貨梯)",
      "zone": "Utility",
      "color": "#718096",
      "floor": "1F",
      "width": 3,
      "height": 2.5,
      "category": "Elevator"
    },
    {
      "x": 35,
      "y": 20.2,
      "id": "eq_stairs",
      "code": "連通道",
      "name": "連通道 / 樓梯間",
      "zone": "Utility",
      "color": "#48BB78",
      "floor": "1F",
      "width": 5,
      "height": 5,
      "category": "Stairs"
    },
    {
      "x": 45,
      "y": 30,
      "id": "eq_office",
      "code": "Office",
      "name": "廠務辦公室 (Office)",
      "zone": "Office",
      "color": "#CBD5E0",
      "floor": "1F",
      "width": 5.03,
      "height": 9.64,
      "category": "Office"
    },
    {
      "x": 51.2,
      "y": 15.25,
      "id": "eq_af1_g2_1",
      "code": "G2-1",
      "name": "AF 1 (自動化設備 1)",
      "zone": "QC Line",
      "color": "#4A90E2",
      "floor": "1F",
      "width": 2.4,
      "height": 4.19,
      "category": "Automation"
    },
    {
      "x": 45.23,
      "y": 21.64,
      "id": "eq_af2_g2_2",
      "code": "G2-2",
      "name": "AF 2 (自動化設備 2)",
      "zone": "QC Line",
      "color": "#4A90E2",
      "floor": "1F",
      "width": 4,
      "height": 2.4,
      "category": "Automation"
    },
    {
      "x": 56.97,
      "y": 15.22,
      "id": "eq_qc4_b1_4",
      "code": "B1-4",
      "name": "QC 4 (品檢桌 4)",
      "zone": "QC Line",
      "color": "#63B3ED",
      "floor": "1F",
      "width": 2.35,
      "height": 5,
      "category": "QC"
    },
    {
      "x": 60.53,
      "y": 15.18,
      "id": "eq_qc3_b1_3",
      "code": "B1-3",
      "name": "QC 3 (品檢桌 3)",
      "zone": "QC Line",
      "color": "#63B3ED",
      "floor": "1F",
      "width": 2.2,
      "height": 5,
      "category": "QC"
    },
    {
      "x": 66.63,
      "y": 15.1,
      "id": "eq_qc2_b1_2",
      "code": "B1-2",
      "name": "QC 2 (品檢桌 2)",
      "zone": "QC Line",
      "color": "#63B3ED",
      "floor": "1F",
      "width": 2.85,
      "height": 5,
      "category": "QC"
    },
    {
      "x": 70.59,
      "y": 15.13,
      "id": "eq_qc1_b1_1",
      "code": "B1-1",
      "name": "QC 1 (品檢桌 1)",
      "zone": "QC Line",
      "color": "#63B3ED",
      "floor": "1F",
      "width": 2.85,
      "height": 5,
      "category": "QC"
    },
    {
      "x": 73.5,
      "y": 35.5,
      "id": "eq_eva3",
      "code": "EVA 3",
      "name": "EVA 3 (EVA 產線 3)",
      "zone": "EVA",
      "color": "#2C7A7B",
      "floor": "1F",
      "width": 5,
      "height": 15,
      "category": "EVA",
      "rotation": 270
    },
    {
      "x": 59.89,
      "y": 30.55,
      "id": "eq_pf1_c1_1",
      "code": "C1-1",
      "name": "PF 1 (精密切斷機 1)",
      "zone": "Cutting",
      "color": "#D69E2E",
      "floor": "1F",
      "width": 20.23,
      "height": 4.2,
      "category": "Cutting"
    },
    {
      "x": 81.19,
      "y": 30.77,
      "id": "eq_autocut2_e1_2",
      "code": "E1-2",
      "name": "Auto Cut 2 (自動裁斷機 2)",
      "zone": "Cutting",
      "color": "#F5A623",
      "floor": "1F",
      "width": 3.5,
      "height": 2,
      "category": "Cutting"
    },
    {
      "x": 81.19,
      "y": 36.28,
      "id": "eq_autocut1_e1_1",
      "code": "E1-1",
      "name": "Auto Cut 1 (自動裁斷機 1)",
      "zone": "Cutting",
      "color": "#F5A623",
      "floor": "1F",
      "width": 3.5,
      "height": 1.99,
      "category": "Cutting"
    },
    {
      "x": 75.25,
      "y": 35.34,
      "id": "eq_vcut1_j1_2",
      "code": "J1-2",
      "name": "V Cut 1 (V型裁斷機 1)",
      "zone": "Cutting",
      "color": "#F5A623",
      "floor": "1F",
      "width": 4.45,
      "height": 4.57,
      "category": "Cutting"
    },
    {
      "x": 66.62,
      "y": 35.59,
      "id": "eq_pf2_c1_2",
      "code": "C1-2",
      "name": "PF 2 (精密切斷機 2)",
      "zone": "Cutting",
      "color": "#D69E2E",
      "floor": "1F",
      "width": 6.75,
      "height": 4.2,
      "category": "Cutting"
    },
    {
      "x": 60.2,
      "y": 36.73,
      "id": "eq_diecut_l4_1",
      "code": "L4-1",
      "name": "Die Cut (模切機 L4-1)",
      "zone": "Cutting",
      "color": "#ECC94B",
      "floor": "1F",
      "width": 3.25,
      "height": 3,
      "category": "Cutting"
    },
    {
      "x": 59.97,
      "y": 40.51,
      "id": "eq_vcut3_j1_3",
      "code": "J1-3",
      "name": "V Cut 3 (V型裁斷機 3)",
      "zone": "Cutting",
      "color": "#F5A623",
      "floor": "1F",
      "width": 4,
      "height": 3.4,
      "category": "Cutting"
    },
    {
      "x": 55.76,
      "y": 40.9,
      "id": "eq_diecut_sub",
      "code": "Die Cut",
      "name": "Die Cut (沖床模切機)",
      "zone": "Cutting",
      "color": "#ECC94B",
      "floor": "1F",
      "width": 3.25,
      "height": 3,
      "category": "Cutting"
    },
    {
      "x": 81.5,
      "y": 16.5,
      "id": "eq_eva2_a1_2",
      "code": "A1-2",
      "name": "EVA 2 (EVA 生產線 A1-2)",
      "zone": "EVA",
      "color": "#2C7A7B",
      "floor": "1F",
      "width": 16,
      "height": 2,
      "category": "EVA"
    },
    {
      "x": 80,
      "y": 51,
      "id": "eq_slice1_d1_1",
      "code": "D1-1",
      "name": "Slice 1 (分切機 D1-1)",
      "zone": "Slicing",
      "color": "#9F7AEA",
      "floor": "1F",
      "width": 12,
      "height": 4,
      "category": "Slicing"
    },
    {
      "x": 92.5,
      "y": 51,
      "id": "eq_welding",
      "code": "Welding",
      "name": "Welding (焊接工作站)",
      "zone": "Welding",
      "color": "#805AD5",
      "floor": "1F",
      "width": 5,
      "height": 4,
      "category": "Welding"
    },
    {
      "x": 90.69,
      "y": 33.18,
      "id": "eq_fdc_k1_1",
      "code": "K1-1",
      "name": "FDC 物料架 K1-1",
      "zone": "Storage",
      "color": "#38A169",
      "floor": "1F",
      "width": 2,
      "height": 1.52,
      "category": "Storage"
    },
    {
      "x": 93.43,
      "y": 33.18,
      "id": "eq_fdc_k1_2",
      "code": "K1-2",
      "name": "FDC 物料架 K1-2",
      "zone": "Storage",
      "color": "#38A169",
      "floor": "1F",
      "width": 2,
      "height": 1.52,
      "category": "Storage"
    },
    {
      "x": 92.36,
      "y": 30.65,
      "id": "eq_fdc_i1_1",
      "code": "I1-1",
      "name": "FDC 棧板區 I1-1",
      "zone": "Storage",
      "color": "#38A169",
      "floor": "1F",
      "width": 2.2,
      "height": 1.8,
      "category": "Storage"
    },
    {
      "x": 96.65,
      "y": 32.9,
      "id": "eq_fdc_i1_4",
      "code": "I1-4",
      "name": "FDC 棧板區 I1-4",
      "zone": "Storage",
      "color": "#38A169",
      "floor": "1F",
      "width": 2.2,
      "height": 1.8,
      "category": "Storage"
    },
    {
      "x": 96.65,
      "y": 30.65,
      "id": "eq_fdc_i1_5",
      "code": "I1-5",
      "name": "FDC 棧板區 I1-5",
      "zone": "Storage",
      "color": "#38A169",
      "floor": "1F",
      "width": 2.2,
      "height": 1.8,
      "category": "Storage"
    },
    {
      "x": 81.5,
      "y": 56.5,
      "id": "eq_cnc_room",
      "code": "CNC Room",
      "name": "CNC 精密加工區 (防塵隔間)",
      "zone": "CNC",
      "color": "#E2E8F0",
      "floor": "1F",
      "width": 19.72,
      "height": 10.12,
      "is_room": true,
      "category": "CNC"
    },
    {
      "x": 91.16,
      "y": 63.88,
      "id": "eq_cnc_p1_1",
      "code": "P1-1",
      "name": "CNC 機台 P1-1",
      "zone": "CNC",
      "color": "#4A5568",
      "floor": "1F",
      "width": 2.5,
      "height": 2.5,
      "category": "CNC"
    },
    {
      "x": 94.4,
      "y": 63.88,
      "id": "eq_cnc_p1_2",
      "code": "P1-2",
      "name": "CNC 機台 P1-2",
      "zone": "CNC",
      "color": "#4A5568",
      "floor": "1F",
      "width": 2.5,
      "height": 2.5,
      "category": "CNC"
    },
    {
      "x": 97.64,
      "y": 63.88,
      "id": "eq_cnc_p1_3",
      "code": "P1-3",
      "name": "CNC 機台 P1-3",
      "zone": "CNC",
      "color": "#4A5568",
      "floor": "1F",
      "width": 2.5,
      "height": 2.5,
      "category": "CNC"
    },
    {
      "x": 97.64,
      "y": 60.28,
      "id": "eq_cnc_p1_4",
      "code": "P1-4",
      "name": "CNC 機台 P1-4",
      "zone": "CNC",
      "color": "#4A5568",
      "floor": "1F",
      "width": 2.5,
      "height": 2.5,
      "category": "CNC"
    },
    {
      "x": 97.64,
      "y": 57.16,
      "id": "eq_cnc_p1_5",
      "code": "P1-5",
      "name": "CNC 機台 P1-5",
      "zone": "CNC",
      "color": "#4A5568",
      "floor": "1F",
      "width": 2.5,
      "height": 2.5,
      "category": "CNC"
    },
    {
      "x": -5,
      "y": 55.67,
      "id": "eq_guard",
      "code": "Guard",
      "name": "大門警衛室 (Guard Booth)",
      "zone": "Infrastructure",
      "color": "#ED64A6",
      "floor": "1F",
      "width": 4.52,
      "height": 8,
      "category": "Infrastructure"
    },
    {
      "x": -5,
      "y": 42,
      "id": "eq_gate",
      "code": "GATE",
      "name": "廠區正門出入口 (Main Gate)",
      "zone": "Infrastructure",
      "color": "#ED8936",
      "floor": "1F",
      "width": 4.5,
      "height": 12,
      "category": "Infrastructure"
    },
    {
      "x": 38,
      "y": 52.25,
      "id": "eq_pallet_1",
      "code": "PL-1",
      "name": "物料暫存棧板排 A",
      "zone": "Storage",
      "color": "#2F855A",
      "floor": "1F",
      "width": 18,
      "height": 4,
      "category": "Storage"
    },
    {
      "x": 60,
      "y": 52.25,
      "id": "eq_pallet_2",
      "code": "PL-2",
      "name": "物料暫存棧板排 B",
      "zone": "Storage",
      "color": "#2F855A",
      "floor": "1F",
      "width": 17,
      "height": 4,
      "category": "Storage"
    },
    {
      "x": 20.5,
      "y": 36,
      "id": "arch_conf_table",
      "code": "CONF-08",
      "name": "8人主管會議長桌組",
      "zone": "辦公室",
      "color": "#854D0E",
      "floor": "1F",
      "width": 3.6,
      "height": 1.4,
      "category": "Furniture",
      "rotation": 0
    },
    {
      "x": 42.5,
      "y": 31,
      "id": "furniture_1789539488402",
      "code": "EXEC-DESK",
      "name": "總裁/主管大辦公桌 (2.2×1.1M)",
      "zone": "Furniture",
      "color": "#1E293B",
      "floor": "1F",
      "width": 2.2,
      "height": 1.1,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 15,
      "y": 35,
      "id": "stairs_1789540016247",
      "code": "RAMP-5M",
      "name": "車輛裝卸緩坡 (5.0×2.5M)",
      "zone": "Stairs",
      "color": "#D97706",
      "floor": "1F",
      "width": 5,
      "height": 2.5,
      "category": "Stairs",
      "rotation": 0
    },
    {
      "x": 26.5,
      "y": 35.5,
      "id": "furniture_1789542146617",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 0
    },
    {
      "x": 30,
      "y": 38.5,
      "id": "furniture_1789542163635",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 30,
      "y": 37,
      "id": "furniture_1789542172636",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 32,
      "y": 38.5,
      "id": "furniture_1789542178809",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 32,
      "y": 37,
      "id": "furniture_1789542187831",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 34,
      "y": 38.5,
      "id": "furniture_1789542193308",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 34,
      "y": 37,
      "id": "furniture_1789542199672",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 36,
      "y": 38.5,
      "id": "furniture_1789542207039",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 36,
      "y": 37,
      "id": "furniture_1789542211958",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 38,
      "y": 38.5,
      "id": "furniture_1789542216392",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 38,
      "y": 37,
      "id": "furniture_1789542226308",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 40,
      "y": 38.5,
      "id": "furniture_1789542231758",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 40,
      "y": 37,
      "id": "furniture_1789542237584",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 41.5,
      "y": 38.5,
      "id": "furniture_1789542242429",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 41.5,
      "y": 37,
      "id": "furniture_1789542249861",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 43,
      "y": 38.5,
      "id": "furniture_1789542317670",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 43,
      "y": 37,
      "id": "furniture_1789542324523",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 36.5,
      "y": 32.5,
      "id": "furniture_1789542343896",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 36.5,
      "y": 31,
      "id": "furniture_1789542355490",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 38,
      "y": 32.5,
      "id": "furniture_1789542362195",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 38,
      "y": 31,
      "id": "furniture_1789542369545",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 33.5,
      "y": 31,
      "id": "furniture_1789542394332",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 48.5,
      "y": 38.5,
      "id": "furniture_1789542404892",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 48.5,
      "y": 37,
      "id": "furniture_1789542412115",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 47,
      "y": 38.5,
      "id": "furniture_1789542417882",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 47,
      "y": 37,
      "id": "furniture_1789542424664",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 45.5,
      "y": 38,
      "id": "furniture_1789542431352",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 45.5,
      "y": 30.5,
      "id": "furniture_1789542437796",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 45.5,
      "y": 32,
      "id": "furniture_1789542445639",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 47,
      "y": 30.5,
      "id": "furniture_1789542451242",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 47,
      "y": 32.5,
      "id": "furniture_1789542459754",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 47,
      "y": 34,
      "id": "furniture_1789542467951",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 45.5,
      "y": 34,
      "id": "furniture_1789542473636",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 92.5,
      "y": 22.5,
      "id": "door_1789542509030",
      "code": "DOOR-1800",
      "name": "雙開門 (1800×150mm)",
      "zone": "Door",
      "color": "#2563EB",
      "floor": "1F",
      "width": 5,
      "height": 0.2,
      "category": "Door",
      "rotation": 270
    },
    {
      "x": 90,
      "y": 23.5,
      "id": "furniture_1789542541189",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 91.5,
      "y": 23.5,
      "id": "furniture_1789542546945",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 93,
      "y": 23.5,
      "id": "furniture_1789542552452",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 89,
      "y": 28.5,
      "id": "door_1789542572801",
      "code": "DOOR-1800",
      "name": "雙開門 (1800×150mm)",
      "zone": "Door",
      "color": "#2563EB",
      "floor": "1F",
      "width": 2,
      "height": 0.2,
      "category": "Door",
      "rotation": 270
    },
    {
      "x": 88.5,
      "y": 38,
      "id": "door_1789542589129",
      "code": "DOOR-1800",
      "name": "雙開門 (1800×150mm)",
      "zone": "Door",
      "color": "#2563EB",
      "floor": "1F",
      "width": 3,
      "height": 0.2,
      "category": "Door",
      "rotation": 270
    },
    {
      "x": 80,
      "y": 20,
      "id": "sanitary_1789542614763",
      "code": "WC-STALLS",
      "name": "洗手間隔間組 (3.0×2.0M)",
      "zone": "Sanitary",
      "color": "#0284C7",
      "floor": "1F",
      "width": 5,
      "height": 5,
      "category": "Sanitary",
      "rotation": 0
    },
    {
      "x": 86,
      "y": 56.5,
      "id": "door_1789542733007",
      "code": "DOOR-1800",
      "name": "雙開門 (1800×150mm)",
      "zone": "Door",
      "color": "#2563EB",
      "floor": "1F",
      "width": 3.5,
      "height": 0.2,
      "category": "Door",
      "rotation": 0
    },
    {
      "x": 81.5,
      "y": 57,
      "id": "furniture_1789542786499",
      "code": "DESK-STD",
      "name": "標準職員辦公桌組 (1.6×0.8M)",
      "zone": "Furniture",
      "color": "#475569",
      "floor": "1F",
      "width": 1.6,
      "height": 0.8,
      "category": "Furniture",
      "rotation": 0
    },
    {
      "x": 80,
      "y": 60.5,
      "id": "furniture_1789542795998",
      "code": "CONF-8P",
      "name": "8人中型會議長桌 (3.2×1.2M)",
      "zone": "Furniture",
      "color": "#1E293B",
      "floor": "1F",
      "width": 6,
      "height": 2,
      "category": "Furniture",
      "rotation": 270
    },
    {
      "x": 91,
      "y": 56.5,
      "id": "door_1789542838172",
      "code": "DOOR-1800",
      "name": "雙開門 (1800×150mm)",
      "zone": "Door",
      "color": "#2563EB",
      "floor": "1F",
      "width": 3,
      "height": 0.2,
      "category": "Door",
      "rotation": 0
    },
    {
      "x": 100,
      "y": 63.5,
      "id": "door_1789542856244",
      "code": "DOOR-1800",
      "name": "雙開門 (1800×150mm)",
      "zone": "Door",
      "color": "#2563EB",
      "floor": "1F",
      "width": 1.8,
      "height": 0.15,
      "category": "Door",
      "rotation": 270
    },
    {
      "x": 0.5,
      "y": 35,
      "id": "door_1789543247410",
      "code": "ROLL-4000",
      "name": "工業電動捲門 (4.0×0.35M)",
      "zone": "Door",
      "color": "#D97706",
      "floor": "1F",
      "width": 4,
      "height": 0.35,
      "category": "Door",
      "rotation": 0
    },
    {
      "x": 5.5,
      "y": 35,
      "id": "door_1789543258711",
      "code": "ROLL-4000",
      "name": "工業電動捲門 (4.0×0.35M)",
      "zone": "Door",
      "color": "#D97706",
      "floor": "1F",
      "width": 4,
      "height": 0.35,
      "category": "Door",
      "rotation": 0
    },
    {
      "x": 10.5,
      "y": 35,
      "id": "door_1789543264240",
      "code": "ROLL-4000",
      "name": "工業電動捲門 (4.0×0.35M)",
      "zone": "Door",
      "color": "#D97706",
      "floor": "1F",
      "width": 4,
      "height": 0.35,
      "category": "Door",
      "rotation": 0
    },
    {
      "x": 39.5,
      "y": 34,
      "id": "door_1789543339277",
      "code": "DOOR-900",
      "name": "單開門 (900×150mm)",
      "zone": "Door",
      "color": "#2563EB",
      "floor": "1F",
      "width": 0.9,
      "height": 0.15,
      "category": "Door",
      "rotation": 270
    },
    {
      "x": 35.5,
      "y": 30,
      "id": "door_1789543350526",
      "code": "DOOR-900",
      "name": "單開門 (900×150mm)",
      "zone": "Door",
      "color": "#2563EB",
      "floor": "1F",
      "width": 0.9,
      "height": 0.15,
      "category": "Door",
      "rotation": 0
    },
    {
      "x": 29.5,
      "y": 36,
      "id": "door_1789543356566",
      "code": "DOOR-900",
      "name": "單開門 (900×150mm)",
      "zone": "Door",
      "color": "#2563EB",
      "floor": "1F",
      "width": 0.9,
      "height": 0.15,
      "category": "Door",
      "rotation": 270
    },
    {
      "x": 24.5,
      "y": 39,
      "id": "door_1789543364666",
      "code": "DOOR-900",
      "name": "單開門 (900×150mm)",
      "zone": "Door",
      "color": "#2563EB",
      "floor": "1F",
      "width": 0.9,
      "height": 0.15,
      "category": "Door",
      "rotation": 270
    },
    {
      "x": 48.5,
      "y": 30,
      "id": "door_1789543393984",
      "code": "DOOR-900",
      "name": "單開門 (900×150mm)",
      "zone": "Door",
      "color": "#2563EB",
      "floor": "1F",
      "width": 0.9,
      "height": 0.15,
      "category": "Door",
      "rotation": 0
    },
    {
      "x": 99,
      "y": 15,
      "id": "door_1789550277761",
      "code": "DOOR-1800",
      "name": "雙開門 (1800×150mm)",
      "zone": "Door",
      "color": "#2563EB",
      "floor": "1F",
      "width": 2,
      "height": 0.2,
      "category": "Door",
      "rotation": 270
    },
    {
      "x": 26.5,
      "y": 40,
      "id": "door_1790246720313",
      "code": "DOOR-1800",
      "name": "雙開門 (1800×150mm)",
      "zone": "Door",
      "color": "#2563EB",
      "floor": "1F",
      "width": 1.8,
      "height": 0.15,
      "category": "Door",
      "rotation": 0
    },
    {
      "x": 1.1,
      "y": 0.55,
      "id": "eq_cutting_office_desk",
      "code": "DESK-CUT",
      "name": "裁切分條部門辦公桌",
      "zone": "裁切分條部門",
      "color": "#8B5E3C",
      "floor": "1F",
      "width": 2.4,
      "height": 1.9,
      "category": "Office",
      "rotation": -90,
      "geometryAccuracy": "PDF-arrow/photo-estimate"
    },
    {
      "x": 7.95,
      "y": 0.55,
      "id": "eq_cutting_bench_grinder",
      "code": "GRINDER-CUT",
      "name": "裁切分條部門砂輪機",
      "zone": "裁切分條部門",
      "color": "#8A6A58",
      "floor": "1F",
      "width": 1.1,
      "height": 0.9,
      "category": "Tool",
      "rotation": 0,
      "geometryAccuracy": "PDF-arrow/photo-estimate"
    }
  ],
  "title_block": {
    "x": 1560,
    "y": 1722,
    "rev": "REV USER-BOUNDARY",
    "date": "2026/10/22",
    "spec": "原繪圖100×40M；紅線外棚X35–100／增建X90–100；隔間沿用原繪",
    "scale": "1:150 (Metric)",
    "title": "1F生產動線、建築元件與全廠區配置",
    "width": 460,
    "dwg_no": "CC-ENG-2026-004",
    "height": 175,
    "status": "依使用者原繪圖／紅線更正",
    "company": "金讚科技 · 廠房平面配置工程圖",
    "designer": "Derek Yeh",
    "elevation": "路面0 / 外廠房+1.00M / 原廠房+1.50M"
  },
  "equipment_2f": [
    {
      "x": 1.5,
      "y": 10.5,
      "id": "eq2f_rk_b1",
      "code": "RK-B1",
      "name": "重型鋼製物料架 B1",
      "zone": "Zone B 倉庫",
      "color": "#3182CE",
      "floor": "2F",
      "width": 5.5,
      "height": 1.8,
      "category": "2F Storage",
      "rotation": 0
    },
    {
      "x": 8.5,
      "y": 10.5,
      "id": "eq2f_rk_b2",
      "code": "RK-B2",
      "name": "重型鋼製物料架 B2",
      "zone": "Zone B 倉庫",
      "color": "#3182CE",
      "floor": "2F",
      "width": 5.5,
      "height": 1.8,
      "category": "2F Storage",
      "rotation": 0
    },
    {
      "x": 1.5,
      "y": 14.5,
      "id": "eq2f_rk_b3",
      "code": "RK-B3",
      "name": "重型鋼製物料架 B3",
      "zone": "Zone B 倉庫",
      "color": "#3182CE",
      "floor": "2F",
      "width": 5.5,
      "height": 1.8,
      "category": "2F Storage",
      "rotation": 0
    },
    {
      "x": 8.5,
      "y": 14.5,
      "id": "eq2f_rk_b4",
      "code": "RK-B4",
      "name": "重型鋼製物料架 B4",
      "zone": "Zone B 倉庫",
      "color": "#3182CE",
      "floor": "2F",
      "width": 5.5,
      "height": 1.8,
      "category": "2F Storage",
      "rotation": 0
    },
    {
      "x": 21,
      "y": 20.5,
      "id": "eq2f_pl_a1",
      "code": "PL-A1",
      "name": "棧板儲存排 A1",
      "zone": "Zone A 倉庫",
      "color": "#2F855A",
      "floor": "2F",
      "width": 6,
      "height": 2.4,
      "category": "2F Pallets",
      "rotation": 0
    },
    {
      "x": 28,
      "y": 20.5,
      "id": "eq2f_pl_a2",
      "code": "PL-A2",
      "name": "棧板儲存排 A2",
      "zone": "Zone A 倉庫",
      "color": "#2F855A",
      "floor": "2F",
      "width": 6,
      "height": 2.4,
      "category": "2F Pallets",
      "rotation": 0
    },
    {
      "x": 21,
      "y": 24.5,
      "id": "eq2f_pl_a3",
      "code": "PL-A3",
      "name": "棧板儲存排 A3",
      "zone": "Zone A 倉庫",
      "color": "#2F855A",
      "floor": "2F",
      "width": 6,
      "height": 2.4,
      "category": "2F Pallets",
      "rotation": 0
    },
    {
      "x": 28,
      "y": 24.5,
      "id": "eq2f_pl_a4",
      "code": "PL-A4",
      "name": "棧板儲存排 A4",
      "zone": "Zone A 倉庫",
      "color": "#2F855A",
      "floor": "2F",
      "width": 6,
      "height": 2.4,
      "category": "2F Pallets",
      "rotation": 0
    },
    {
      "x": 2,
      "y": 20,
      "id": "eq2f_ex_1",
      "code": "EX-1",
      "name": "既有夾層物料排 1",
      "zone": "既有夾層",
      "color": "#718096",
      "floor": "2F",
      "width": 5,
      "height": 2.5,
      "category": "2F Existing",
      "rotation": 0
    },
    {
      "x": 8.5,
      "y": 20,
      "id": "eq2f_ex_2",
      "code": "EX-2",
      "name": "既有夾層物料排 2",
      "zone": "既有夾層",
      "color": "#718096",
      "floor": "2F",
      "width": 5,
      "height": 2.5,
      "category": "2F Existing",
      "rotation": 0
    },
    {
      "x": 15.2,
      "y": 20,
      "id": "eq2f_staging",
      "code": "STG-2F",
      "name": "貨梯前置緩衝進出貨區",
      "zone": "垂直梯廳",
      "color": "#DD6B20",
      "floor": "2F",
      "width": 2.8,
      "height": 2.8,
      "category": "2F Staging",
      "rotation": 0
    }
  ],
  "mezzanine_2f": {
    "title": "二樓新建倉庫工程平面圖 (2F Warehouse Mezzanine)",
    "zones": [
      {
        "x": 0,
        "y": 19,
        "id": "zone_existing",
        "name": "既有夾層 (Existing Mezzanine)",
        "color": "#CBD5E0",
        "width": 15,
        "height": 4.75,
        "pattern": "hatch_diagonal",
        "area_sqm": 71.25,
        "elevation": "+4.40M",
        "thai_name": "พื้นที่ชั้นลอยเดิม"
      },
      {
        "x": 0,
        "y": 9.5,
        "id": "zone_b",
        "name": "新建夾層 ZONE B (Mezzanine Zone B)",
        "color": "#4299E1",
        "width": 15,
        "height": 9.5,
        "pattern": "steel_deck_grating",
        "area_sqm": 142.5,
        "elevation": "+4.40M",
        "thai_name": "ชั้นลอย ZONE B"
      },
      {
        "x": 30,
        "y": 14.25,
        "id": "zone_a_north",
        "name": "新建夾層 ZONE A (北翼突起部)",
        "color": "#3182CE",
        "width": 5,
        "height": 4.75,
        "pattern": "steel_deck_grating",
        "area_sqm": 23.75,
        "elevation": "+4.40M",
        "thai_name": "ชั้นลอย ZONE A"
      },
      {
        "x": 20,
        "y": 19,
        "id": "zone_a_main",
        "name": "新建夾層 ZONE A (主倉儲區)",
        "color": "#3182CE",
        "width": 15,
        "height": 9.5,
        "pattern": "steel_deck_grating",
        "area_sqm": 142.5,
        "elevation": "+4.40M",
        "thai_name": "ชั้นลอย ZONE A"
      },
      {
        "x": 15,
        "y": 19,
        "id": "zone_connector",
        "name": "連通走廊與梯廳",
        "color": "#3182CE",
        "width": 3.2,
        "height": 4.75,
        "pattern": "steel_deck_grating",
        "area_sqm": 15.2,
        "elevation": "+4.40M",
        "thai_name": "ทางเชื่อม"
      }
    ],
    "grid_x": {
      "names": [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8"
      ],
      "coords": [
        0,
        5,
        10,
        15,
        20,
        25,
        30,
        35
      ],
      "bay_size": 5,
      "total_width": 35
    },
    "grid_y": {
      "names": [
        "A",
        "B",
        "C",
        "D",
        "E",
        "F",
        "G"
      ],
      "coords": [
        0,
        4.75,
        9.5,
        14.25,
        19,
        23.75,
        28.5
      ],
      "bay_size": 4.75,
      "total_depth": 28.5
    },
    "dwg_scale": "1:150",
    "handrails": [
      {
        "x1": 0,
        "x2": 15,
        "y1": 9.5,
        "y2": 9.5,
        "name": "Zone B 北側防護欄杆 (Hand Rail)"
      },
      {
        "x1": 15,
        "x2": 15,
        "y1": 9.5,
        "y2": 19,
        "name": "Zone B 東側防護欄杆 (Hand Rail)"
      },
      {
        "x1": 30,
        "x2": 35,
        "y1": 14.25,
        "y2": 14.25,
        "name": "Zone A 北側防護欄杆 (Hand Rail)"
      },
      {
        "x1": 30,
        "x2": 30,
        "y1": 14.25,
        "y2": 19,
        "name": "Zone A 西側防護欄杆 (Hand Rail)"
      },
      {
        "x1": 20,
        "x2": 30,
        "y1": 19,
        "y2": 19,
        "name": "Zone A 中段防護欄杆 (Hand Rail)"
      },
      {
        "x1": 15,
        "x2": 16.8,
        "y1": 19,
        "y2": 19,
        "name": "連通道北側欄杆 (Hand Rail)"
      },
      {
        "x1": 16.8,
        "x2": 16.8,
        "y1": 21.2,
        "y2": 23.75,
        "name": "貨梯南側防墜護欄 (Hand Rail)"
      },
      {
        "x1": 18.2,
        "x2": 18.2,
        "y1": 19,
        "y2": 23.75,
        "name": "樓梯側向防護欄杆 (Hand Rail)"
      }
    ],
    "clear_height": "3.80M",
    "elevation_1f": "+0.60M",
    "elevation_2f": "+4.40M",
    "support_posts": [
      {
        "x": 5,
        "y": 9.5,
        "name": "立柱 C2"
      },
      {
        "x": 10,
        "y": 9.5,
        "name": "立柱 C3"
      },
      {
        "x": 15,
        "y": 9.5,
        "name": "立柱 C4"
      },
      {
        "x": 5,
        "y": 14.25,
        "name": "立柱 D2"
      },
      {
        "x": 10,
        "y": 14.25,
        "name": "立柱 D3"
      },
      {
        "x": 15,
        "y": 14.25,
        "name": "立柱 D4"
      }
    ],
    "vertical_circulation": {
      "lift": {
        "x": 16.8,
        "y": 19,
        "code": "LIFT",
        "name": "貨梯 (LIFT EL. +0.60M ~ +4.40M)",
        "width": 1.4,
        "height": 2.2
      },
      "ramp": {
        "x": 15,
        "y": 23.75,
        "code": "RAMP",
        "name": "一樓大門出入口斜坡 (ENTRANCE & RAMP)",
        "width": 5,
        "height": 2.75
      },
      "stair": {
        "x": 18.2,
        "y": 19,
        "code": "ST-01",
        "name": "安全樓梯 STAIR ST-01 (DWG. NO. : S-05)",
        "width": 1.8,
        "height": 4.75
      }
    }
  },
  "drawing_number": "CC-ENG-2026-001",
  "layer_settings": {
    "locks": {
      "walls": false,
      "columns": false,
      "equipment": false
    },
    "lock_behavior_revision": "columns-editable-v1"
  },
  "source_geometry_file": "2026 Layout for AI.eps",
  "source_geometry_revision": "2026-layout-for-ai-eps-v1.2-r4-desk-rotation",
  "building_geometry": {
    "revision": "user-boundary-20261022-r2",
    "source": "使用者原繪圖及2026-10-22紅線更正",
    "main": {
      "x": 0,
      "y": 0,
      "width": 100,
      "height": 40,
      "rise": 1.5,
      "color": "#a855cf"
    },
    "annex": {
      "x": 35,
      "y": 40,
      "width": 65,
      "height": 19,
      "rise": 1,
      "color": "#d3a42b",
      "axisDepth": 18.3,
      "eave": 0.7,
      "clearHeight": 5.5
    },
    "extension": {
      "x": 90,
      "y": 40,
      "width": 10,
      "height": 19,
      "rise": 1,
      "color": "#32984b",
      "axisBays": [
        5,
        5
      ],
      "axisDepth": 18.3,
      "clearHeight": 4.6
    },
    "roof": {
      "x": 35,
      "y": 40,
      "width": 65,
      "height": 19
    },
    "roadRise": 0,
    "partitionAccuracy": "user-drawing",
    "columnStatus": "使用者原繪圖柱位，不重新縮放或推算",
    "derivations": [
      "外棚左界X35、右界X100；增建分界X90，依16:38截圖紅線向右修正一個5米柱距",
      "廠內隔間以使用者原牆線為準，不採A3比例描繪",
      "外棚縱深及示意棚高沿用既有顯示值，未依紅線另行推算"
    ],
    "connectingRamp": {
      "x": 86,
      "y": 40,
      "width": 3,
      "height": 5,
      "source": "已確認電腦版 aisle_3；黃線低端／紅線高端",
      "geometryAccuracy": "corridor-aligned; run-estimate"
    }
  },
  "baseline_revision": "desktop-confirmed-20261103",
  "baseline_origin": {
    "file": "factory_layout_data_v2.json",
    "exportedAt": "2026-10-22T15:21:37+07:00",
    "confirmedAt": "2026-10-23",
    "sha256": "e150493dfa4655778c92587c2829a8219c28b97f3771c448ed839887b72da092",
    "equipment": 108,
    "walls": 35
  }
};

  const SOURCE_GEOMETRY_REVISION = INITIAL_LAYOUT.source_geometry_revision;

  function applySourceGeometryRevision(candidate) {
    if (!candidate || (!candidate.equipment && !candidate.dimensions)) {
      return { layout: candidate, migrated: false };
    }
    // The fixed cutting/slitting PDF adds two independent accessories without
    // replacing any existing CAD record.  Upgrade only the immediately prior
    // confirmed revision; unknown documents and later user deletions are left
    // alone.  Existing equipment objects remain byte-for-byte untouched.
    let working=candidate,accessoriesAdded=false;
    if(candidate.source_geometry_revision==='2026-layout-for-ai-eps-v1.2-r2' && Array.isArray(candidate.equipment)){
      const accessories=[
        {x:1.1,y:.55,id:'eq_cutting_office_desk',code:'DESK-CUT',name:'裁切分條部門辦公桌',zone:'裁切分條部門',color:'#8B5E3C',floor:'1F',width:2.4,height:1.9,category:'Office',rotation:-90,geometryAccuracy:'PDF-arrow/photo-estimate'},
        {x:7.95,y:.55,id:'eq_cutting_bench_grinder',code:'GRINDER-CUT',name:'裁切分條部門砂輪機',zone:'裁切分條部門',color:'#8A6A58',floor:'1F',width:1.1,height:.9,category:'Tool',rotation:0,geometryAccuracy:'PDF-arrow/photo-estimate'}
      ];
      const ids=new Set(candidate.equipment.map(item=>item.id));
      const missing=accessories.filter(item=>!ids.has(item.id));
      if(missing.length){
        working={...candidate,equipment:[...candidate.equipment,...missing.map(item=>({...item}))],source_geometry_revision:SOURCE_GEOMETRY_REVISION};
        accessoriesAdded=true;
      }
    }
    if(candidate.source_geometry_revision==='2026-layout-for-ai-eps-v1.2-r3-cutting-accessories' && Array.isArray(candidate.equipment)){
      const equipment=candidate.equipment.map(item=>item.id==='eq_cutting_office_desk' && (item.rotation ?? 0)===0 ? {...item,rotation:-90} : item);
      working={...candidate,equipment,source_geometry_revision:SOURCE_GEOMETRY_REVISION};
      accessoriesAdded=true;
    }
    // Add the two photo-confirmed accessories once, only on the known original
    // Die Cut / J1-3 arrangement. Keep any existing position unless more room is needed.
    if(working.source_geometry_revision==='2026-layout-for-ai-eps-v1.2-r4-desk-rotation' && !working.diecut_accessories_20261103 && Array.isArray(working.equipment)){
      const die=working.equipment.find(q=>q.id==='eq_diecut_sub' && q.code==='Die Cut');
      const vcut=working.equipment.find(q=>q.id==='eq_vcut3_j1_3' && q.code==='J1-3');
      const valid=q=>q && ['x','y','width','height'].every(k=>Number.isFinite(Number(q[k]))) && Number(q.width)>0 && Number(q.height)>0 && !(Number(q.rotation)||0) && (q.floor || '1F')==='1F';
      const known=valid(die) && valid(vcut) && Number(die.x)>=50 && Number(die.x)<65 && Number(die.y)>=40 && Number(die.y)<44 && Number(vcut.x)>Number(die.x) && Number(vcut.x)<70 && Number(vcut.y)>=40 && Number(vcut.y)<44;
      const ids=new Set(working.equipment.map(q=>q.id));
      if(known && !ids.has('eq_diecut_compressor') && !ids.has('eq_diecut_desk')){
        const round=v=>Math.round(v*1000)/1000;
        const airX=round(Number(die.x)+Number(die.width)+.15), deskX=round(airX+1.9), vcutX=round(Math.max(Number(vcut.x),deskX+1.4));
        const additions=[
          {id:'eq_diecut_compressor',code:'COMPRESSOR-DIECUT',name:'自動裁斷機空壓機',zone:'Cutting',color:'#008e78',floor:'1F',x:airX,y:40.15,width:1.8,height:.8,category:'Tool',rotation:0,geometryAccuracy:'PDF-photo-estimate'},
          {id:'eq_diecut_desk',code:'DESK-DIECUT',name:'自動裁斷機辦公桌',zone:'Cutting',color:'#8B5E3C',floor:'1F',x:deskX,y:40.15,width:1.2,height:1.1,category:'Office',rotation:0,geometryAccuracy:'PDF-photo-estimate'}
        ];
        const proposed=[...additions,{...vcut,x:vcutX}];
        const others=working.equipment.filter(q=>q!==die && q!==vcut && (q.floor || '1F')==='1F' && Number(q.width)>0 && Number(q.height)>0 && !['Door','Window'].includes(q.category));
        const bounds=q=>{const a=(Number(q.rotation)||0)*Math.PI/180,w=Number(q.width),h=Number(q.height),cx=Number(q.x)+w/2,cy=Number(q.y)+h/2,bw=Math.abs(w*Math.cos(a))+Math.abs(h*Math.sin(a)),bh=Math.abs(w*Math.sin(a))+Math.abs(h*Math.cos(a));return [cx-bw/2,cy-bh/2,cx+bw/2,cy+bh/2];};
        const overlap=(a,b)=>{const x=bounds(a),y=bounds(b);return x[0]<y[2] && x[2]>y[0] && x[1]<y[3] && x[3]>y[1];};
        if(!proposed.some(q=>others.some(o=>overlap(q,o)))){
        working={...working,diecut_accessories_20261103:{source:'自動裁斷機位置.pdf',previousVcut:{x:vcut.x,y:vcut.y},accuracy:'photo-estimate'},equipment:[...working.equipment.map(q=>q===vcut?{...q,x:vcutX}:q),...additions]};
        accessoriesAdded=true;
        }
      }
    }
    const boilerAddition=window.ChinChunBoiler?.upgrade(working);
    if(boilerAddition?.migrated){working=boilerAddition.layout;accessoriesAdded=true;}
    const boilerSurround=window.ChinChunBoiler?.upgradeSurround(working);
    if(boilerSurround?.migrated){working=boilerSurround.layout;accessoriesAdded=true;}
    // Fix the three confirmed dock shutters to their 15 m host wall. Run once
    // per document and never replace any unrelated wall or equipment records.
    const dockIds=['door_1789543247410','door_1789543258711','door_1789543264240'];
    const dockWall=(working.walls || []).find(w=>w.id==='wall_11' && w.x1===0 && w.x2===15 && w.y1===35 && w.y2===35);
    if(!working.dock_shutters_fixed && dockWall && dockIds.every(id=>(working.equipment || []).some(q=>q.id===id && q.code==='ROLL-4000'))){
      working={...working,equipment:working.equipment.map(q=>{
        const i=dockIds.indexOf(q.id);
        return i<0?q:{...q,x:.75+i*4.75,y:34.825,width:4,height:.35,rotation:0};
      }),dock_shutters_fixed:true};
      accessoriesAdded=true;
    }
    // Upgrade only known source dimensions; retain the centre and user edits.
    const m2=(working.equipment || []).find(q=>q.id==='eq_adh2_m2_1' && String(q.code).trim().toUpperCase()==='M2-1');
    const m2Revisions=['2026-layout-for-ai-eps-v1.2-r2','2026-layout-for-ai-eps-v1.2-r3-cutting-accessories','2026-layout-for-ai-eps-v1.2-r4-desk-rotation'];
    if(m2Revisions.includes(working.source_geometry_revision) && m2 && !m2.m2_length_3130_20261105 && [28,30].includes(Number(m2.width)) && Number.isFinite(Number(m2.x))){
      working={...working,equipment:working.equipment.map(q=>q!==m2?q:{...q,x:Number(q.x)+(Number(q.width)-31.3)/2,width:31.3,m2_length_3130_20261105:true})};
      accessoriesAdded=true;
    }
    // EVA 3 manual dimensions confirmed by user. Preserve the CAD center,
    // rotation, and all other records; flag once to respect later edits.
    const eva=(working.equipment || []).find(q=>q.id==='eq_eva3');
    if(eva && !eva.ls7as_dimensions_confirmed && Number.isFinite(Number(eva.x)) && Number.isFinite(Number(eva.y)) && Number(eva.width)>0 && Number(eva.height)>0){
      const width=3.817,height=12.47;
      working={...working,equipment:working.equipment.map(q=>q!==eva?q:{...q,x:Number(q.x)+(Number(q.width)-width)/2,y:Number(q.y)+(Number(q.height)-height)/2,width,height,ls7as_dimensions_confirmed:true})};
      accessoriesAdded=true;
    }
    // The user's original drawing wins over both the rejected A3 trace and
    // baseline migrations. Recover only from this document's own archive.
    const buildingRepair=window.ChinChunBuilding?.repair(working);
    if(buildingRepair?.changed || buildingRepair?.blocked)return {
      layout:buildingRepair.layout,migrated:accessoriesAdded || buildingRepair.changed,
      buildingRepaired:buildingRepair.changed,buildingBlocked:buildingRepair.blocked,
      leftBoundaryCorrected:Boolean(buildingRepair.leftBoundaryOnly),accessoriesAdded
    };
    if(window.ChinChunBuilding?.get(working)){
      const access=window.ChinChunAccess?.alignLoadingRamp(working) || {layout:working,migrated:false};
      return {...access,migrated:accessoriesAdded || access.migrated,accessoriesAdded};
    }
    if (working.source_geometry_revision === SOURCE_GEOMETRY_REVISION) {
      return { layout: working, migrated: accessoriesAdded, accessoriesAdded };
    }

    // A default revision is not permission to erase another document's edits.
    // Desktop loading is explicit, backed up and undoable in every entry path.
    return {layout:working,migrated:accessoriesAdded,accessoriesAdded,desktopReview:true};
  }

  // --- State Variables ---
  let layoutData = applySourceGeometryRevision(JSON.parse(JSON.stringify(INITIAL_LAYOUT))).layout;
  let sourceGeometryMigrated = false;
  let buildingRepairedOnLoad = false;
  let leftBoundaryCorrectedOnLoad = false;
  try {
    const savedLayout = localStorage.getItem(STORAGE_KEY_LAYOUT);
    if (savedLayout) {
      const parsed = JSON.parse(savedLayout);
      if (parsed && (parsed.equipment || parsed.dimensions)) {
        const result = applySourceGeometryRevision(parsed);
        layoutData = result.layout;
        sourceGeometryMigrated = result.migrated;
        buildingRepairedOnLoad = Boolean(result.buildingRepaired);
        leftBoundaryCorrectedOnLoad = Boolean(result.leftBoundaryCorrected);
      }
    }
  } catch (err) {
    console.warn("Could not load layout from localStorage:", err);
  }

  if (sourceGeometryMigrated) {
    try {
      localStorage.setItem(STORAGE_KEY_LAYOUT, JSON.stringify(layoutData));
    } catch (err) {
      console.warn("Could not preserve the EPS geometry migration locally:", err);
    }
  }

  let customEquipmentLib = [];
  try {
    const savedLib = localStorage.getItem(STORAGE_KEY_CUSTOM_LIB);
    if (savedLib) {
      customEquipmentLib = JSON.parse(savedLib);
    }
  } catch (err) {
    console.warn("Could not load custom lib from localStorage:", err);
  }

  let siteViewMode = "expanded"; // expanded site context | indoor floor plan | maximum overview
  let currentFloor = "1F";
  let selectedId = null;
  let selectedWaypointIndex = -1;

  // Initialize Dynamic Floors if not present
  if (!layoutData.floors || !Array.isArray(layoutData.floors) || layoutData.floors.length === 0) {
    layoutData.floors = [
      { id: "1F", name: "主廠房生產線", elev: "EL. +0.60M", desc: "100M×40M EPS 精準柱網" },
      { id: "2F", name: "左側倉庫夾層", elev: "EL. +4.40M", desc: "380m² 夾層倉儲區" },
      { id: "OVERLAY", name: "雙層透視疊加", elev: "ALL", desc: "1F+2F 結構對齊" }
    ];
  }

  // Initialize Title Block Data if not present
  if (!layoutData.title_block) {
    layoutData.title_block = {
      company: "金讚科技 · 廠房平面配置工程圖",
      title: "1F生產動線、建築元件與全廠區配置",
      dwg_no: "CC-ENG-2026-004",
      rev: "REV V2.6",
      designer: "Derek Yeh",
      elevation: "1F +0.6M / 2F +4.4M",
      date: "2026/09/14",
      spec: "EPS V1.2 校正 · 100M×40M 柱網",
      scale: "1:150 (Metric)",
      status: "APPROVED 正式版",
      x: null, // null = docked at bottom-right
      y: null,
      width: 460,
      height: 175
    };
  }

  // --- Undo / Redo History Engine ---
  const undoStack = [];
  const redoStack = [];
  const MAX_HISTORY = 35;
  let dragInitialLayoutSnapshot = null;
  let dragHasMoved = false;

  function pushHistoryState(actionName) {
    const snapshot = JSON.stringify(layoutData);
    undoStack.push({ name: actionName, data: snapshot, floor: currentFloor });
    if (undoStack.length > MAX_HISTORY) undoStack.shift();
    redoStack.length = 0;
    updateUndoRedoButtons();
  }

  function undo() {
    if (undoStack.length === 0) {
      showToast("無更早的歷史動作可復原", "info", 1500);
      return;
    }
    const currentSnapshot = JSON.stringify(layoutData);
    const activeLayerLocks = { ...ensureLayerSettings(layoutData).locks };
    const lastState = undoStack.pop();
    redoStack.push({ name: lastState.name, data: currentSnapshot, floor: currentFloor });

    layoutData = JSON.parse(lastState.data);
    ensureLayerSettings(layoutData);
    Object.assign(layoutData.layer_settings.locks, activeLayerLocks);
    updateLayerLockControls();
    if (lastState.floor && lastState.floor !== currentFloor) {
      currentFloor = lastState.floor;
      renderFloorSelector();
    }
    deselectAll();
    renderSvg();
    saveToLocalStorage();
    updateUndoRedoButtons();
    showToast(`↶ 已復原: ${lastState.name}`, "info", 2000);
  }

  function redo() {
    if (redoStack.length === 0) {
      showToast("已是最新步驟，無可重做", "info", 1500);
      return;
    }
    const currentSnapshot = JSON.stringify(layoutData);
    const activeLayerLocks = { ...ensureLayerSettings(layoutData).locks };
    const nextState = redoStack.pop();
    undoStack.push({ name: nextState.name, data: currentSnapshot, floor: currentFloor });

    layoutData = JSON.parse(nextState.data);
    ensureLayerSettings(layoutData);
    Object.assign(layoutData.layer_settings.locks, activeLayerLocks);
    updateLayerLockControls();
    if (nextState.floor && nextState.floor !== currentFloor) {
      currentFloor = nextState.floor;
      renderFloorSelector();
    }
    deselectAll();
    renderSvg();
    saveToLocalStorage();
    updateUndoRedoButtons();
    showToast(`↷ 已重做: ${nextState.name}`, "info", 2000);
  }

  function updateUndoRedoButtons() {
    const btnUndo = document.getElementById("btnUndo");
    const btnRedo = document.getElementById("btnRedo");
    if (btnUndo) {
      btnUndo.disabled = undoStack.length === 0;
      btnUndo.title = undoStack.length > 0 ? `復原: ${undoStack[undoStack.length - 1].name} (Ctrl+Z / Cmd+Z)` : "回到上一步 (Ctrl+Z / Cmd+Z)";
    }
    if (btnRedo) {
      btnRedo.disabled = redoStack.length === 0;
      btnRedo.title = redoStack.length > 0 ? `重做: ${redoStack[redoStack.length - 1].name} (Ctrl+Y / Cmd+Shift+Z)` : "重做下一步 (Ctrl+Y / Cmd+Shift+Z)";
    }
  }

  // --- Magnetic Wall Snapping Engine ---
  let currentWallSnapInfo = null;

  function findWallSnap(curWall, dragType, curX, curY) {
    const SNAP_THRESHOLD = 0.40; // 0.40 meters
    let bestSnap = null;
    const considerSnap = (candidate, distance, priority) => {
      if (distance >= SNAP_THRESHOLD) return;
      if (!bestSnap || priority < bestSnap.priority ||
          (priority === bestSnap.priority && distance < bestSnap.distance)) {
        bestSnap = { ...candidate, priority, distance };
      }
    };

    const allWalls = layoutData.walls || [];
    const otherWalls = allWalls.filter(w => w.id !== curWall.id);

    for (const ow of otherWalls) {
      // Wall endpoints rank after structural column centers. This prevents an
      // existing wall ending at a column face from stealing a center snap.
      const endpoints = [
        { x: ow.x1, y: ow.y1, name: "端點 P1" },
        { x: ow.x2, y: ow.y2, name: "端點 P2" }
      ];

      for (const ep of endpoints) {
        const d = Math.hypot(curX - ep.x, curY - ep.y);
        considerSnap({
            snapX: ep.x,
            snapY: ep.y,
            desc: "② 牆面端點吸附",
            targetWall: ow
        }, d, 2);
      }

      // 2. Wall midpoint snap
      const dx = ow.x2 - ow.x1;
      const dy = ow.y2 - ow.y1;
      const lenSq = dx * dx + dy * dy;
      if (lenSq > 0.04) {
        const midX = (ow.x1 + ow.x2) / 2;
        const midY = (ow.y1 + ow.y2) / 2;
        const dMid = Math.hypot(curX - midX, curY - midY);
        considerSnap({
          snapX: Math.round(midX * 100) / 100,
          snapY: Math.round(midY * 100) / 100,
          desc: "③ 牆面中心點吸附",
          targetWall: ow
        }, dMid, 3);

        // 3. T-junction perpendicular projection
        const t = Math.max(0, Math.min(1, ((curX - ow.x1) * dx + (curY - ow.y1) * dy) / lenSq));
        const projX = ow.x1 + t * dx;
        const projY = ow.y1 + t * dy;
        const dProj = Math.hypot(curX - projX, curY - projY);
        if (dProj < 0.35) {
          considerSnap({
            snapX: Math.round(projX * 100) / 100,
            snapY: Math.round(projY * 100) / 100,
            desc: "④ 牆線垂直接合",
            targetWall: ow
          }, dProj, 4);
        }
      }

      // 3. Parallel double wall snap (吸附成雙面隔牆)
      if (dragType === "translate") {
        const curIsH = Math.abs(curWall.y2 - curWall.y1) < 0.15;
        const owIsH = Math.abs(ow.y2 - ow.y1) < 0.15;
        const combinedThick = (curWall.thickness || 0.3) / 2 + (ow.thickness || 0.3) / 2;

        if (curIsH && owIsH) {
          const dyH = Math.abs(curWall.y1 - ow.y1);
          if (Math.abs(dyH - combinedThick) < SNAP_THRESHOLD) {
            const snapY = curWall.y1 > ow.y1 ? ow.y1 + combinedThick : ow.y1 - combinedThick;
            bestSnap = {
              snapX: curWall.x1,
              snapY: snapY,
              desc: "雙面牆平行吸附",
              targetWall: ow,
              isParallel: true,
              axis: "y",
              offsetY: snapY - curWall.y1
            };
          }
        }

        const curIsV = Math.abs(curWall.x2 - curWall.x1) < 0.15;
        const owIsV = Math.abs(ow.x2 - ow.x1) < 0.15;
        if (curIsV && owIsV) {
          const dxV = Math.abs(curWall.x1 - ow.x1);
          if (Math.abs(dxV - combinedThick) < SNAP_THRESHOLD) {
            const snapX = curWall.x1 > ow.x1 ? ow.x1 + combinedThick : ow.x1 - combinedThick;
            bestSnap = {
              snapX: snapX,
              snapY: curWall.y1,
              desc: "雙面牆平行吸附",
              targetWall: ow,
              isParallel: true,
              axis: "x",
              offsetX: snapX - curWall.x1
            };
          }
        }
      }
    }

    // Structural column centers always win inside the snap threshold.
    if (dragType !== "translate") {
      (layoutData.columns || []).forEach(column => {
        const distance = Math.hypot(curX - column.x, curY - column.y);
        considerSnap({
          snapX: column.x,
          snapY: column.y,
          desc: "① 柱中心點吸附",
          targetColumn: column
        }, distance, 1);
      });
    }

    return bestSnap;
  }
  
  // --- Floating Toast Notifications ---
  function showToast(message, type = "success") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `cad-toast ${type}`;
    toast.innerHTML = `
      <span>${type === 'success' ? '✔' : 'ℹ'}</span>
      <span>${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = "opacity 0.3s ease, transform 0.3s ease";
      toast.style.opacity = "0";
      toast.style.transform = "translateY(12px) scale(0.9)";
      setTimeout(() => toast.remove(), 320);
    }, 2800);
  }

  // --- Auto-save to LocalStorage ---
  let autoSaveTimer = null;
  function saveToLocalStorage() {
    clearTimeout(autoSaveTimer);
    autoSaveTimer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY_LAYOUT, JSON.stringify(layoutData));
        const ind = document.getElementById("autoSaveIndicator");
        if (ind) {
          ind.style.opacity = "1";
          ind.textContent = "✓ 已自動儲存";
        }
        window.ChinChunCloud?.scheduleSave(layoutData, customEquipmentLib);
      } catch (e) {
        console.warn("Auto-save failed:", e);
      }
    }, 250);
  }

  function saveCustomLibToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY_CUSTOM_LIB, JSON.stringify(customEquipmentLib));
      window.ChinChunCloud?.scheduleSave(layoutData, customEquipmentLib);
    } catch (e) {
      console.warn("Custom lib save failed:", e);
    }
  }

  function persistCurrentStateBeforeLeave() {
    clearTimeout(autoSaveTimer);
    autoSaveTimer = null;
    try {
      localStorage.setItem(STORAGE_KEY_LAYOUT, JSON.stringify(layoutData));
      localStorage.setItem(STORAGE_KEY_CUSTOM_LIB, JSON.stringify(customEquipmentLib));
      window.ChinChunCloud?.scheduleSave(layoutData, customEquipmentLib);
      window.ChinChunCloud?.flushPendingSave();
    } catch (error) {
      console.warn("Could not preserve the latest layout before leaving:", error);
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") persistCurrentStateBeforeLeave();
  });
  window.addEventListener("pagehide", persistCurrentStateBeforeLeave);

  
  // Dragging & Editing state
  let isDragging = false;
  let dragMode = "translate"; // 'translate' | 'wall-p1' | 'wall-p2' | 'flow-point'
  let dragPointIndex = -1;
  let dragOffset = { x: 0, y: 0 };
  let dragStartM = { x: 0, y: 0 };
  let wallEndpointDrag = null;
  let currentSnapM = 0.5; // default 0.5m snap

  // Flow Route Drawing Tool state
  let isDrawingRoute = false;
  let activeRoutePoints = [];
  let currentHoverM = { x: 0, y: 0 };

  // Zoom & Pan state
  let viewBox = { x: 0, y: 0, width: SVG_WIDTH, height: SVG_HEIGHT };
  let isPanning = false;
  let panStart = { x: 0, y: 0 };

  // Layer visibility state
  const layerState = {
    grid: true,
    walls: true,
    equipment: true,
    flows: true,
    dims: true,
    aisles: true,
    clearance: true,
    mezzanine: true,
    handrails: true,
    stairs: true
  };

  const LAYER_LOCK_BEHAVIOR_REVISION = "columns-editable-v1";

  function needsLayerLockMigration(targetLayout) {
    return targetLayout?.layer_settings?.lock_behavior_revision !== LAYER_LOCK_BEHAVIOR_REVISION;
  }

  function ensureLayerSettings(targetLayout) {
    if (!targetLayout.layer_settings || typeof targetLayout.layer_settings !== "object") {
      targetLayout.layer_settings = {};
    }
    if (!targetLayout.layer_settings.locks || typeof targetLayout.layer_settings.locks !== "object") {
      targetLayout.layer_settings.locks = {};
    }
    const locks = targetLayout.layer_settings.locks;
    // V2.9.2: the original layer-lock rollout made every existing column
    // non-editable by default. Unlock once for old/local/cloud documents, then
    // preserve any lock choice the user makes from this version onward.
    if (needsLayerLockMigration(targetLayout)) {
      locks.columns = false;
      targetLayout.layer_settings.lock_behavior_revision = LAYER_LOCK_BEHAVIOR_REVISION;
    } else if (typeof locks.columns !== "boolean") {
      locks.columns = false;
    }
    if (typeof locks.walls !== "boolean") locks.walls = false;
    if (typeof locks.equipment !== "boolean") locks.equipment = false;
    return targetLayout.layer_settings;
  }

  const layerLockSettingsMigrated = needsLayerLockMigration(layoutData);
  ensureLayerSettings(layoutData);
  if (layerLockSettingsMigrated) {
    try {
      localStorage.setItem(STORAGE_KEY_LAYOUT, JSON.stringify(layoutData));
    } catch (error) {
      console.warn("Could not preserve the column lock migration locally:", error);
    }
  }

  function getRecordLayerKey(rec) {
    if (!rec) return null;
    if (rec.type === "column") return "columns";
    if (rec.type === "wall") return "walls";
    if (rec.type === "equipment") return "equipment";
    return null;
  }

  function isLayerLocked(layerKey) {
    return Boolean(layerKey && ensureLayerSettings(layoutData).locks[layerKey]);
  }

  function isRecordLayerLocked(rec) {
    return Boolean(rec?.type==='equipment' && layoutData.dock_shutters_fixed && ['door_1789543247410','door_1789543258711','door_1789543264240'].includes(rec.item.id)) || isLayerLocked(getRecordLayerKey(rec));
  }

  function updateLayerLockControls() {
    document.querySelectorAll(".layer-lock-btn[data-lock-layer]").forEach(button => {
      const layerKey = button.getAttribute("data-lock-layer");
      const locked = isLayerLocked(layerKey);
      const layerLabel = layerKey === "columns" ? "柱子" : layerKey === "walls" ? "牆面" : "設備";
      const actionLabel = `${locked ? "解鎖" : "鎖定"}${layerLabel}圖層`;
      // The visible icon is rendered from data-locked in CSS so it cannot be
      // removed by DOM translation or a subsequent SVG re-render.
      button.textContent = "";
      button.dataset.locked = String(locked);
      button.setAttribute("title", actionLabel);
      button.setAttribute("aria-label", actionLabel);
      button.setAttribute("aria-pressed", String(locked));
      button.closest(".toggle-btn")?.classList.toggle("layer-locked", locked);
    });
  }

  function toggleLayerLock(layerKey) {
    const settings = ensureLayerSettings(layoutData);
    settings.locks[layerKey] = !settings.locks[layerKey];
    const selectedRecord = selectedId ? findItemRecord(selectedId) : null;
    if (selectedRecord && getRecordLayerKey(selectedRecord) === layerKey && settings.locks[layerKey]) {
      deselectAll();
    }
    updateLayerLockControls();
    saveToLocalStorage();
    renderSvg();
    const label = layerKey === "columns" ? "柱子" : layerKey === "walls" ? "牆面" : "設備";
    showToast(`${settings.locks[layerKey] ? "🔒 已鎖定" : "🔓 已解鎖"}${label}圖層`, "info", 1800);
  }

  // DOM Elements
  const svgEl = document.getElementById("factorySvg");
  const viewportEl = document.getElementById("canvasViewport");
  const cursorXEl = document.getElementById("cursorX");
  const cursorYEl = document.getElementById("cursorY");
  const nearestColEl = document.getElementById("nearestCol");
  const gridBayInfoEl = document.getElementById("gridBayInfo");
  const floorIndicatorEl = document.getElementById("floorIndicator");
  const mezzanineStatsEl = document.getElementById("mezzanineStats");
  const snapSelect = document.getElementById("snapSelect");

  // Floor buttons
  const btnFloor1F = document.getElementById("btnFloor1F");
  const btnFloor2F = document.getElementById("btnFloor2F");
  const btnFloorOverlay = document.getElementById("btnFloorOverlay");

  // Route & Wall Buttons
  const btnDrawRoute = document.getElementById("btnDrawRoute");
  const btnAddWall = document.getElementById("btnAddWall");

  // Inspector Elements
  const inspectorPanel = document.getElementById("inspectorPanel");
  const inspectorEmptyState = document.getElementById("inspectorEmptyState");
  const inspectorContent = document.getElementById("inspectorContent");
  const selectionBadge = document.getElementById("selectionBadge");

  // General Inspector Fields
  const propName = document.getElementById("propName");
  const propCode = document.getElementById("propCode");
  const propZone = document.getElementById("propZone");

  // Standard Dimension & Coordinate Cards
  const cardStandardDims = document.getElementById("cardStandardDims");
  const cardStandardCoords = document.getElementById("cardStandardCoords");
  const propWidth = document.getElementById("propWidth");
  const propHeight = document.getElementById("propHeight");
  const propArea = document.getElementById("propArea");
  const propMm = document.getElementById("propMm");
  const propX = document.getElementById("propX");
  const propY = document.getElementById("propY");
  const propRotationGroup = document.getElementById("propRotationGroup");
  const rotationAngleDisplay = document.getElementById("rotationAngleDisplay");

  // Wall Specific Card
  const cardWallProps = document.getElementById("cardWallProps");
  const propWallX1 = document.getElementById("propWallX1");
  const propWallY1 = document.getElementById("propWallY1");
  const propWallX2 = document.getElementById("propWallX2");
  const propWallY2 = document.getElementById("propWallY2");
  const propWallThickness = document.getElementById("propWallThickness");
  const propWallLength = document.getElementById("propWallLength");
  const propWallAngle = document.getElementById("propWallAngle");
  const wallAngleDisplay = document.getElementById("wallAngleDisplay");
  const wallRotateLeftBtn = document.getElementById("wallRotateLeftBtn");
  const wallRotateRightBtn = document.getElementById("wallRotateRightBtn");

  // Flow Route Specific Card
  const cardFlowProps = document.getElementById("cardFlowProps");
  const propFlowType = document.getElementById("propFlowType");
  const propFlowWidth = document.getElementById("propFlowWidth");
  const propFlowArrow = document.getElementById("propFlowArrow");
  const propFlowWaypoints = document.getElementById("propFlowWaypoints");
  const propFlowTotalLen = document.getElementById("propFlowTotalLen");

  // Clearance Card
  const cardClearance = document.getElementById("cardClearance");
  const distToCol = document.getElementById("distToCol");
  const distToAisle = document.getElementById("distToAisle");

  // Universal Entity Finder: returns { item, type, collection }
  function findItemRecord(id) {
    if (!id) return null;

    // 0. Title Block
    if (id === "title_block") {
      return { item: layoutData.title_block, type: "title_block" };
    }

    // 1. equipment (1F)
    let item = (layoutData.equipment || []).find(e => e.id === id);
    if (item) return { item, type: item.category === 'Column' ? 'column' : 'equipment', collection: layoutData.equipment };

    // 2. equipment_2f
    if (layoutData.equipment_2f) {
      item = layoutData.equipment_2f.find(e => e.id === id);
      if (item) return { item, type: 'equipment', collection: layoutData.equipment_2f };
    }

    // Dynamic Floor Equipment Arrays (e.g. equipment_3f, equipment_roof, etc.)
    for (const key of Object.keys(layoutData)) {
      if (key.startsWith("equipment_") && Array.isArray(layoutData[key])) {
        item = layoutData[key].find(e => e.id === id);
        if (item) return { item, type: 'equipment', collection: layoutData[key] };
      }
    }
    // 3. columns
    if (layoutData.columns) {
      item = layoutData.columns.find(e => e.id === id);
      if (item) return { item, type: 'column', collection: layoutData.columns };
    }
    // 4. walls
    if (layoutData.walls) {
      item = layoutData.walls.find(w => w.id === id);
      if (item) return { item, type: 'wall', collection: layoutData.walls };
    }
    // 5. aisles
    if (layoutData.aisles) {
      item = layoutData.aisles.find(a => a.id === id);
      if (item) return { item, type: 'aisle', collection: layoutData.aisles };
    }
    // 6. 2F mezzanine zones
    if (layoutData.mezzanine_2f && layoutData.mezzanine_2f.zones) {
      item = layoutData.mezzanine_2f.zones.find(z => z.id === id);
      if (item) return { item, type: 'zone', collection: layoutData.mezzanine_2f.zones };
    }
    // 7. flows
    if (layoutData.flows) {
      item = layoutData.flows.find(f => f.id === id);
      if (item) return { item, type: 'flow', collection: layoutData.flows };
    }
    return null;
  }

  function findItemById(id) {
    const rec = findItemRecord(id);
    return rec ? rec.item : null;
  }

  function initializeCloudSync() {
    if (!window.ChinChunCloud) {
      console.warn("Cloud sync bundle is unavailable; continuing in local mode.");
      return;
    }
    window.ChinChunCloud.init({
      getLayout: () => layoutData,
      getInitialLayout: () => applySourceGeometryRevision(JSON.parse(JSON.stringify(INITIAL_LAYOUT))).layout,
      getCustomLibrary: () => customEquipmentLib,
      applyRemote: (remoteLayout, remoteLibrary) => {
        if (!remoteLayout || (!remoteLayout.equipment && !remoteLayout.dimensions)) return;
        const geometryResult = applySourceGeometryRevision(
          JSON.parse(JSON.stringify(remoteLayout))
        );
        layoutData = geometryResult.layout;
        const layerLockMigrated = needsLayerLockMigration(layoutData);
        ensureLayerSettings(layoutData);
        customEquipmentLib = Array.isArray(remoteLibrary) ? JSON.parse(JSON.stringify(remoteLibrary)) : [];
        try {
          localStorage.setItem(STORAGE_KEY_LAYOUT, JSON.stringify(layoutData));
          localStorage.setItem(STORAGE_KEY_CUSTOM_LIB, JSON.stringify(customEquipmentLib));
        } catch (error) {
          console.warn("Could not preserve remote data locally:", error);
        }
        if (!layoutData.floors?.some(floor => floor.id === currentFloor)) currentFloor = "1F";
        undoStack.length = 0;
        redoStack.length = 0;
        updateLayerLockControls();
        deselectAll();
        renderFloorSelector();
        populateLibrary();
        renderSvg();
        updateUndoRedoButtons();
        if (geometryResult.migrated || layerLockMigrated) {
          window.setTimeout(() => {
            window.ChinChunCloud?.scheduleSave(layoutData, customEquipmentLib);
            if (geometryResult.leftBoundaryCorrected) {
              showToast('外棚左界已依紅線右移一個柱距；隔間、設備及右界未改動','success');
            } else if (geometryResult.buildingRepaired) {
              showToast('已從本檔封存還原原繪隔間，外棚邊界依紅線更正；設備未搬動','success');
            } else if (geometryResult.migrated) {
              showToast("已套用 2026 EPS 精準尺寸、牆面與 152 支柱位", "success");
            } else {
              showToast("柱子圖層已恢復為可編輯；需要時仍可按鎖頭鎖定", "success");
            }
          }, 0);
        }
      },
      notify: (message, type) => showToast(message, type)
    }).catch((error) => {
      console.warn("Cloud sync initialization failed:", error);
    });
  }

  // --- Initialize Application ---
  function init() {
    svgEl.setAttribute("viewBox", `${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`);
    
    renderFloorSelector();
    populateLibrary();
    renderSvg();
    bindEvents();
    fitToScreen();
    updateViewBox();
    updateUndoRedoButtons();
    initializeCloudSync();

    setTimeout(() => {
      if(leftBoundaryCorrectedOnLoad)showToast('外棚左界已依紅線右移一個柱距，其他配置未改動','success');
      else if(buildingRepairedOnLoad)showToast('已還原你原本的牆線與隔間，外棚邊界依紅線更正','success');
      else if(!window.ChinChunBuilding?.get(layoutData))showToast("📐 V2.6：已依 2026 Layout for AI.eps 校正設備尺寸、牆面與柱位", "info", 5000);
    }, 600);
  }

  // --- Coordinate Transformations ---
  function clientToSvgCoords(clientX, clientY) {
    const rect = svgEl.getBoundingClientRect();
    const svgX = viewBox.x + ((clientX - rect.left) / rect.width) * viewBox.width;
    const svgY = viewBox.y + ((clientY - rect.top) / rect.height) * viewBox.height;
    return { x: svgX, y: svgY };
  }

  function svgToMeters(svgX, svgY) {
    const xm = (svgX - OFFSET_X) / SCALE;
    const ym = (svgY - OFFSET_Y) / SCALE;
    return { x: xm, y: ym };
  }

  function metersToSvg(xm, ym) {
    const sx = OFFSET_X + xm * SCALE;
    const sy = OFFSET_Y + ym * SCALE;
    return { x: sx, y: sy };
  }

  function snapValue(val, step) {
    if (step <= 0) return val;
    return Math.round(val / step) * step;
  }

  function normalizeDegrees(angle) {
    const numericAngle = Number(angle);
    if (!Number.isFinite(numericAngle)) return 0;
    return ((numericAngle % 360) + 360) % 360;
  }

  function getWallAngle(wall) {
    return normalizeDegrees(Math.atan2(wall.y2 - wall.y1, wall.x2 - wall.x1) * 180 / Math.PI);
  }

  function setWallAngle(wall, angle) {
    const length = Math.hypot(wall.x2 - wall.x1, wall.y2 - wall.y1);
    if (length < 0.001) return false;

    const radians = normalizeDegrees(angle) * Math.PI / 180;
    const cleanCoordinate = value => {
      const rounded = Math.round(value * 10000) / 10000;
      return Math.abs(rounded) < 0.00005 ? 0 : rounded;
    };
    wall.x2 = cleanCoordinate(wall.x1 + Math.cos(radians) * length);
    wall.y2 = cleanCoordinate(wall.y1 + Math.sin(radians) * length);
    return true;
  }

  function syncWallInspector(wall) {
    propWallX1.value = wall.x1.toFixed(2);
    propWallY1.value = wall.y1.toFixed(2);
    propWallX2.value = wall.x2.toFixed(2);
    propWallY2.value = wall.y2.toFixed(2);
    propWallThickness.value = (wall.thickness || 0.3).toFixed(2);
    propWallLength.textContent = Math.hypot(wall.x2 - wall.x1, wall.y2 - wall.y1).toFixed(2);

    const roundedAngle = Math.round(getWallAngle(wall) * 100) / 100;
    propWallAngle.value = String(roundedAngle);
    wallAngleDisplay.textContent = `${roundedAngle}°`;
  }

  // Helper: calculate 4-vertex polygon for double-line wall
  function getWallPolygon(w) {
    const dx = w.x2 - w.x1;
    const dy = w.y2 - w.y1;
    const len = Math.hypot(dx, dy);
    if (len < 0.001) return null;
    const nx = -dy / len;
    const ny = dx / len;
    const ht = (w.thickness || 0.3) / 2;
    const ox = nx * ht;
    const oy = ny * ht;
    const p1 = metersToSvg(w.x1 + ox, w.y1 + oy);
    const p2 = metersToSvg(w.x2 + ox, w.y2 + oy);
    const p3 = metersToSvg(w.x2 - ox, w.y2 - oy);
    const p4 = metersToSvg(w.x1 - ox, w.y1 - oy);
    return {
      points: `${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y} ${p4.x},${p4.y}`,
      c1: metersToSvg(w.x1, w.y1),
      c2: metersToSvg(w.x2, w.y2),
      lenM: len
    };
  }

  // Helper: calculate polyline path string from point array
  function getPolylinePathD(points) {
    if (!points || points.length === 0) return "";
    let d = `M ${metersToSvg(points[0].x, points[0].y).x} ${metersToSvg(points[0].x, points[0].y).y}`;
    for (let i = 1; i < points.length; i++) {
      const pt = metersToSvg(points[i].x, points[i].y);
      d += ` L ${pt.x} ${pt.y}`;
    }
    return d;
  }

  function calculatePolylineLength(points) {
    if (!points || points.length < 2) return 0;
    let total = 0;
    for (let i = 0; i < points.length - 1; i++) {
      total += Math.hypot(points[i + 1].x - points[i].x, points[i + 1].y - points[i].y);
    }
    return total;
  }


  // --- Render Outdoor Space & Site Master Plan Elements ---
  function renderOutdoorSiteMasterPlan() {
    if (siteViewMode === "indoor") return "";

    const marginX = siteViewMode === "max" ? 30.0 : SITE_MARGIN_X_M;
    const marginY = siteViewMode === "max" ? 25.0 : SITE_MARGIN_Y_M;
    const siteW_M = TOTAL_W_M + marginX * 2;
    const siteH_M = TOTAL_H_M + marginY * 2;

    const siteX = OFFSET_X - marginX * SCALE;
    const siteY = OFFSET_Y - marginY * SCALE;
    const siteW = siteW_M * SCALE;
    const siteH = siteH_M * SCALE;

    let outHtml = `
      <!-- Layer: Outdoor Master Plan -->
      <g id="layerOutdoorSite" opacity="0.95">
        <!-- Site Boundary Property Ground -->
        <rect x="${siteX}" y="${siteY}" width="${siteW}" height="${siteH}" fill="#F8FAFC" rx="8"/>

        <!-- Remaining satellite-reference context, outside the factory. -->
        <path d="M ${OFFSET_X - 19 * SCALE} ${OFFSET_Y + (TOTAL_H_M + 10) * SCALE} L ${OFFSET_X - 4 * SCALE} ${OFFSET_Y + (TOTAL_H_M + 10) * SCALE} L ${OFFSET_X - 4 * SCALE} ${OFFSET_Y + (TOTAL_H_M + 18) * SCALE} L ${OFFSET_X - 19 * SCALE} ${OFFSET_Y + (TOTAL_H_M + 18) * SCALE} Z" fill="#E7E2D8" stroke="#A39C8F" stroke-width="1.5"/>
        <text x="${OFFSET_X - 11.5 * SCALE}" y="${OFFSET_Y + (TOTAL_H_M + 14) * SCALE}" font-size="9" font-weight="700" fill="#6B6256" text-anchor="middle">南側鄰棟示意</text>

        <!-- Schematic extent only: satellite screenshots do not establish cadastral boundaries. -->
        <rect x="${siteX}" y="${siteY}" width="${siteW}" height="${siteH}" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="8,6" rx="8"/>
        <text x="${siteX + 20}" y="${siteY + 22}" font-size="11" font-weight="800" fill="#475569">廠區周邊示意 · 非地籍測量圖</text>

        <!-- Six-metre perimeter roads, with the previously confirmed floor plan unchanged. -->
        <!-- West Road -->
        <rect x="${OFFSET_X - 8 * SCALE}" y="${OFFSET_Y - 8 * SCALE}" width="${6 * SCALE}" height="${(TOTAL_H_M + 16) * SCALE}" class="outdoor-road-band" rx="4"/>
        <line x1="${OFFSET_X - 5 * SCALE}" y1="${OFFSET_Y - 8 * SCALE}" x2="${OFFSET_X - 5 * SCALE}" y2="${OFFSET_Y + (TOTAL_H_M + 8) * SCALE}" stroke="#F59E0B" stroke-width="1.8" stroke-dasharray="8,6"/>
        <text x="${OFFSET_X - 5 * SCALE}" y="${OFFSET_Y + 25 * SCALE}" font-size="11" font-weight="800" fill="#64748B" text-anchor="middle" transform="rotate(-90 ${OFFSET_X - 5 * SCALE} ${OFFSET_Y + 25 * SCALE})">環廠西側車道 6.0M</text>

        <!-- North Road -->
        <rect x="${OFFSET_X - 8 * SCALE}" y="${OFFSET_Y - 8 * SCALE}" width="${(TOTAL_W_M + 16) * SCALE}" height="${6 * SCALE}" class="outdoor-road-band" rx="4"/>
        <line x1="${OFFSET_X - 8 * SCALE}" y1="${OFFSET_Y - 5 * SCALE}" x2="${OFFSET_X + (TOTAL_W_M + 8) * SCALE}" y2="${OFFSET_Y - 5 * SCALE}" stroke="#F59E0B" stroke-width="1.8" stroke-dasharray="8,6"/>
        <text x="${OFFSET_X + 50 * SCALE}" y="${OFFSET_Y - 5 * SCALE}" font-size="11" font-weight="800" fill="#64748B" text-anchor="middle" dominant-baseline="central">環廠北側車道 6.0M</text>

        <!-- East Road -->
        <rect x="${OFFSET_X + (TOTAL_W_M + 2) * SCALE}" y="${OFFSET_Y - 8 * SCALE}" width="${6 * SCALE}" height="${(TOTAL_H_M + 16) * SCALE}" class="outdoor-road-band" rx="4"/>
        <line x1="${OFFSET_X + (TOTAL_W_M + 5) * SCALE}" y1="${OFFSET_Y - 8 * SCALE}" x2="${OFFSET_X + (TOTAL_W_M + 5) * SCALE}" y2="${OFFSET_Y + (TOTAL_H_M + 8) * SCALE}" stroke="#F59E0B" stroke-width="1.8" stroke-dasharray="8,6"/>
        <text x="${OFFSET_X + (TOTAL_W_M + 5) * SCALE}" y="${OFFSET_Y + 25 * SCALE}" font-size="11" font-weight="800" fill="#64748B" text-anchor="middle" transform="rotate(90 ${OFFSET_X + (TOTAL_W_M + 5) * SCALE} ${OFFSET_Y + 25 * SCALE})">環廠東側車道 6.0M</text>

        <!-- South Road -->
        <rect x="${OFFSET_X - 8 * SCALE}" y="${OFFSET_Y + (TOTAL_H_M + 2) * SCALE}" width="${(TOTAL_W_M + 16) * SCALE}" height="${6 * SCALE}" class="outdoor-road-band" rx="4"/>
        <line x1="${OFFSET_X - 8 * SCALE}" y1="${OFFSET_Y + (TOTAL_H_M + 5) * SCALE}" x2="${OFFSET_X + (TOTAL_W_M + 8) * SCALE}" y2="${OFFSET_Y + (TOTAL_H_M + 5) * SCALE}" stroke="#F59E0B" stroke-width="1.8" stroke-dasharray="8,6"/>
        <text x="${OFFSET_X + 50 * SCALE}" y="${OFFSET_Y + (TOTAL_H_M + 5) * SCALE}" font-size="11" font-weight="800" fill="#64748B" text-anchor="middle" dominant-baseline="central">環廠南側車道 6.0M</text>

      </g>
    `;
    return outHtml;
  }

  // --- Render Full Layout SVG ---
  function renderSvg() {
    refreshDesktopBaselineReview();
    refreshBuildingReview();
    window.ChinChunTwin?.update(layoutData, currentFloor);
    let html = `
      <defs>
        ${window.ChinChunAccess?.routeMaskSvg(layoutData,SCALE,{x:OFFSET_X,y:OFFSET_Y},SVG_WIDTH,SVG_HEIGHT,currentFloor) || ''}
        <!-- Fine Grid Pattern -->
        <pattern id="gridPatternFine" width="${SCALE}" height="${SCALE}" patternUnits="userSpaceOnUse">
          <path d="M ${SCALE} 0 L 0 0 0 ${SCALE}" fill="none" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.1"/>
        </pattern>
        <!-- Aisle Zebra Hatch -->
        <pattern id="aisleHatch" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="10" height="20" fill="#ECC94B" fill-opacity="0.3"/>
          <rect x="10" width="10" height="20" fill="#4A5568" fill-opacity="0.15"/>
        </pattern>
        <!-- 2F Mezzanine Grating Pattern (Steel Deck) -->
        <pattern id="mezzanineGrating" width="12" height="6" patternUnits="userSpaceOnUse">
          <rect width="12" height="6" fill="#EBF8FF" fill-opacity="0.85"/>
          <line x1="0" y1="0" x2="12" y2="0" stroke="#3182CE" stroke-width="0.8" stroke-opacity="0.4"/>
          <line x1="0" y1="3" x2="12" y2="3" stroke="#90CDF4" stroke-width="0.5" stroke-opacity="0.3"/>
        </pattern>
        <!-- Existing Mezzanine Diagonal Hatch (///) -->
        <pattern id="existingMezzHatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="14" height="14" fill="#EDF2F7" fill-opacity="0.9"/>
          <line x1="0" y1="0" x2="0" y2="14" stroke="#4A5568" stroke-width="1.2" stroke-opacity="0.55"/>
          <line x1="7" y1="0" x2="7" y2="14" stroke="#718096" stroke-width="0.8" stroke-opacity="0.35"/>
        </pattern>
        <!-- Dimension Arrows -->
        <marker id="dimArrowStart" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 10 2 L 0 5 L 10 8 Z" fill="currentColor"/>
        </marker>
        <marker id="dimArrowEnd" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 2 L 10 5 L 0 8 Z" fill="currentColor"/>
        </marker>

        <!-- Flow Directional Markers -->
        <marker id="flowArrowForklift" viewBox="0 0 12 12" refX="6" refY="6" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 2 2 L 10 6 L 2 10 Z" fill="#F59E0B"/>
        </marker>
        <marker id="flowArrowPedestrian" viewBox="0 0 12 12" refX="6" refY="6" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 2 2 L 10 6 L 2 10 Z" fill="#10B981"/>
        </marker>
        <marker id="flowArrowProcess" viewBox="0 0 12 12" refX="6" refY="6" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 2 2 L 10 6 L 2 10 Z" fill="#3B82F6"/>
        </marker>
        <marker id="flowArrowEvacuation" viewBox="0 0 12 12" refX="6" refY="6" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 2 2 L 10 6 L 2 10 Z" fill="#EF4444"/>
        </marker>
      </defs>

      <!-- Background Sheet -->
      <rect width="${SVG_WIDTH}" height="${SVG_HEIGHT}" fill="var(--bg-canvas)"/>

      ${renderOutdoorSiteMasterPlan()}

      <!-- Factory Building Main Envelope Ground (No fixed stroke - formed by independent single walls) -->
      <rect x="${OFFSET_X - 10}" y="${OFFSET_Y - 10}" width="${TOTAL_W_M * SCALE + 20}" height="${TOTAL_H_M * SCALE + 20}" fill="var(--bg-panel)" stroke="none" rx="6"/>
      <rect x="${OFFSET_X}" y="${OFFSET_Y}" width="${TOTAL_W_M * SCALE}" height="${TOTAL_H_M * SCALE}" fill="url(#gridPatternFine)"/>
    `;

    const is2F = currentFloor === "2F";
    const isOverlay = currentFloor === "OVERLAY";
    const is1F = currentFloor === "1F";
    if (is1F || isOverlay) html += window.ChinChunBuilding?.svg(layoutData, SCALE, {x:OFFSET_X,y:OFFSET_Y}) || '';

    // 1. Aisles Layer (1F) - 可點選、移動、微調尺寸與刪除之色塊走道
    if (layerState.aisles && (is1F || isOverlay)) {
      html += `<g id="layerAisles" ${window.ChinChunAccess?'mask="url(#accessRouteMask)"':''} opacity="${isOverlay ? '0.4' : '1.0'}">`;
      (layoutData.aisles || []).forEach(a => {
        const ax = OFFSET_X + a.x * SCALE;
        const ay = OFFSET_Y + a.y * SCALE;
        const aw = a.width * SCALE;
        const ah = a.height * SCALE;
        const isSelected = a.id === selectedId;

        html += `
          <g id="${a.id}" class="svg-aisle-group svg-interactive-item ${isSelected ? 'selected' : ''}" data-id="${a.id}">
            <rect x="${ax}" y="${ay}" width="${aw}" height="${ah}" fill="url(#aisleHatch)"
                  stroke="${isSelected ? 'var(--cad-selection)' : '#D69E2E'}"
                  stroke-width="${isSelected ? '3.5' : '1.5'}"
                  stroke-dasharray="${isSelected ? 'none' : '6,4'}" rx="3"/>
            <text x="${ax + aw / 2}" y="${ay + ah / 2}" font-size="11" font-weight="700" fill="${isSelected ? 'var(--cad-selection)' : '#B7791F'}" text-anchor="middle" dominant-baseline="central">${a.name}</text>
        `;

        if (isSelected) {
          html += `
            <g class="selection-dims">
              <line x1="${ax}" y1="${ay - 10}" x2="${ax + aw}" y2="${ay - 10}" stroke="var(--cad-selection)" stroke-width="1.5" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
              <text x="${ax + aw / 2}" y="${ay - 14}" font-size="9" font-weight="700" fill="var(--cad-selection)" text-anchor="middle">${a.width.toFixed(2)} m</text>
              <line x1="${ax + aw + 10}" y1="${ay}" x2="${ax + aw + 10}" y2="${ay + ah}" stroke="var(--cad-selection)" stroke-width="1.5" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
              <text x="${ax + aw + 14}" y="${ay + ah / 2}" font-size="9" font-weight="700" fill="var(--cad-selection)" dominant-baseline="central">${a.height.toFixed(2)} m</text>
            </g>
          `;
        }

        html += `</g>`;
      });
      html += `</g>`;
    }

    // 2. Double-line Architectural Walls Layer (可選取、移動、調整端點與厚度、刪除之單面實體雙線牆)
    if (layerState.walls) {
      html += `<g id="layerWalls" class="${isLayerLocked('walls') ? 'svg-layer-locked' : ''}" opacity="${is2F ? '0.35' : (isOverlay ? '0.55' : '1.0')}">`;
      (layoutData.walls || []).forEach(w => {
        const poly = getWallPolygon(w);
        if (!poly) return;
        const isSelected = w.id === selectedId;
        const ghostWall = !isWallOnActiveFloor(w);

        html += `
          <g id="${w.id}" class="svg-wall-group svg-interactive-item ${isSelected ? 'selected' : ''} ${ghostWall ? 'svg-layer-locked' : ''}" data-id="${w.id}">
            <polygon points="${poly.points}" class="wall-double-poly" stroke-linejoin="round"/>
            <line x1="${poly.c1.x}" y1="${poly.c1.y}" x2="${poly.c2.x}" y2="${poly.c2.y}" class="wall-centerline"/>
        `;

        html += `</g>`;
      });

      // Render Active Magnetic Snap Guide & Indicator
      if (currentWallSnapInfo) {
        const spx = metersToSvg(currentWallSnapInfo.snapX, currentWallSnapInfo.snapY);
        html += `
          <g class="wall-snap-indicator">
            <circle cx="${spx.x}" cy="${spx.y}" r="12" class="wall-snap-ring"/>
            <circle cx="${spx.x}" cy="${spx.y}" r="4" class="wall-snap-dot"/>
            <rect x="${spx.x - 55}" y="${spx.y - 30}" width="110" height="20" rx="4" fill="#BE185D" opacity="0.92"/>
            <text x="${spx.x}" y="${spx.y - 16}" class="wall-snap-badge-text" text-anchor="middle">⌖ ${currentWallSnapInfo.desc}</text>
          </g>
        `;
      }

      html += `</g>`;
    }

    // 3. Grid Axis Lines & Columns Layer
    if (layerState.grid) {
      html += `<g id="layerGrid">`;
      
      if (is2F) {
        // --- 2F Specific Grid (Cols 1~8 at 5.0m, Rows A~G at 4.75m) ---
        const mezzX = layoutData.mezzanine_2f.grid_x;
        const mezzY = layoutData.mezzanine_2f.grid_y;

        for (let i = 0; i < mezzX.coords.length; i++) {
          const xm = mezzX.coords[i];
          const px = OFFSET_X + xm * SCALE;
          const py1 = OFFSET_Y - 40;
          const py2 = OFFSET_Y + mezzY.total_depth * SCALE + 30;

          html += `
            <line x1="${px}" y1="${py1}" x2="${px}" y2="${py2}" stroke="#4F46E5" stroke-width="1.2" stroke-dasharray="8,4,2,4" stroke-opacity="0.75"/>
            <circle cx="${px}" cy="${py1 - 18}" r="13" fill="var(--bg-panel)" stroke="#4F46E5" stroke-width="2"/>
            <text x="${px}" y="${py1 - 18}" font-size="11" font-weight="800" fill="#4F46E5" text-anchor="middle" dominant-baseline="central">${mezzX.names[i]}</text>
          `;
        }

        for (let j = 0; j < mezzY.coords.length; j++) {
          const ym = mezzY.coords[j];
          const py = OFFSET_Y + ym * SCALE;
          const px1 = OFFSET_X - 40;
          const px2 = OFFSET_X + mezzX.total_width * SCALE + 30;

          html += `
            <line x1="${px1}" y1="${py}" x2="${px2}" y2="${py}" stroke="#4F46E5" stroke-width="1.2" stroke-dasharray="8,4,2,4" stroke-opacity="0.75"/>
            <circle cx="${px1 - 18}" cy="${py}" r="13" fill="var(--bg-panel)" stroke="#4F46E5" stroke-width="2"/>
            <text x="${px1 - 18}" y="${py}" font-size="11" font-weight="800" fill="#4F46E5" text-anchor="middle" dominant-baseline="central">${mezzY.names[j]}</text>
          `;
        }

        const colPx = COL_SIZE_M * SCALE;
        for (let i = 0; i < mezzX.coords.length; i++) {
          for (let j = 0; j < mezzY.coords.length; j++) {
            const cx = OFFSET_X + mezzX.coords[i] * SCALE - colPx / 2;
            const cy = OFFSET_Y + mezzY.coords[j] * SCALE - colPx / 2;
            html += `<rect x="${cx}" y="${cy}" width="${colPx}" height="${colPx}" fill="#334155" stroke="#1E293B" stroke-width="1.5" rx="2"/>`;
          }
        }

      } else {
        // --- 1F / OVERLAY Grid Axes (X1~X21, Y1~Y9) ---
        for (let i = 0; i < COLS_X; i++) {
          const xm = i * BAY_SIZE_M;
          const px = OFFSET_X + xm * SCALE;
          const py1 = OFFSET_Y - 40;
          const py2 = OFFSET_Y + TOTAL_H_M * SCALE + 20;

          html += `
            <line x1="${px}" y1="${py1}" x2="${px}" y2="${py2}" stroke="var(--cad-grid-axis)" stroke-width="1" stroke-dasharray="8,4,2,4" stroke-opacity="0.6"/>
            <circle cx="${px}" cy="${py1 - 18}" r="12" fill="var(--bg-panel)" stroke="var(--cad-col-bubble)" stroke-width="1.5"/>
            <text x="${px}" y="${py1 - 18}" font-size="11" font-weight="800" fill="var(--cad-col-bubble)" text-anchor="middle" dominant-baseline="central">X${i + 1}</text>
          `;
        }

        for (let j = 0; j < COLS_Y; j++) {
          const ym = j * BAY_SIZE_M;
          const py = OFFSET_Y + ym * SCALE;
          const px1 = OFFSET_X - 40;
          const px2 = OFFSET_X + TOTAL_W_M * SCALE + 20;

          html += `
            <line x1="${px1}" y1="${py}" x2="${px2}" y2="${py}" stroke="var(--cad-grid-axis)" stroke-width="1" stroke-dasharray="8,4,2,4" stroke-opacity="0.6"/>
            <circle cx="${px1 - 18}" cy="${py}" r="12" fill="var(--bg-panel)" stroke="var(--cad-col-bubble)" stroke-width="1.5"/>
            <text x="${px1 - 18}" y="${py}" font-size="11" font-weight="800" fill="var(--cad-col-bubble)" text-anchor="middle" dominant-baseline="central">Y${j + 1}</text>
          `;
        }

        // --- Interactive Movable & Deletable 1F Columns ---
        (layoutData.columns || []).forEach(col => {
          const cw = (col.width || COL_SIZE_M) * SCALE;
          const ch = (col.height || COL_SIZE_M) * SCALE;
          const cx = OFFSET_X + col.x * SCALE - cw / 2;
          const cy = OFFSET_Y + col.y * SCALE - ch / 2;
          const isSelected = col.id === selectedId;

          html += `
            <g id="${col.id}" class="svg-column-group svg-equipment-group svg-interactive-item ${isSelected ? 'selected' : ''} ${isLayerLocked('columns') ? 'svg-layer-locked' : ''}"
               data-id="${col.id}" data-floor="1F" style="cursor: move;">
              <rect class="column-box main-box" x="${cx}" y="${cy}" width="${cw}" height="${ch}"
                    fill="${isSelected ? 'var(--cad-selection)' : (col.color || '#334155')}"
                    stroke="${isSelected ? '#1D4ED8' : 'var(--cad-wall)'}"
                    stroke-width="${isSelected ? '2.5' : '1.2'}" rx="2"/>
              <line x1="${cx}" y1="${cy}" x2="${cx + cw}" y2="${cy + ch}" stroke="${isSelected ? '#FFFFFF' : '#94A3B8'}" stroke-width="0.8" stroke-opacity="0.6"/>
              <line x1="${cx + cw}" y1="${cy}" x2="${cx}" y2="${cy + ch}" stroke="${isSelected ? '#FFFFFF' : '#94A3B8'}" stroke-width="0.8" stroke-opacity="0.6"/>
              <text x="${cx + cw / 2}" y="${cy - 4}" class="col-tag" text-anchor="middle">${col.code}</text>
          `;

          if (isSelected) {
            html += `
              <g class="selection-dims">
                <line x1="${cx}" y1="${cy - 10}" x2="${cx + cw}" y2="${cy - 10}" stroke="var(--cad-selection)" stroke-width="1.5" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
                <text x="${cx + cw / 2}" y="${cy - 14}" font-size="9" font-weight="700" fill="var(--cad-selection)" text-anchor="middle">${col.width.toFixed(2)} m</text>
                <line x1="${cx + cw + 10}" y1="${cy}" x2="${cx + cw + 10}" y2="${cy + ch}" stroke="var(--cad-selection)" stroke-width="1.5" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
                <text x="${cx + cw + 14}" y="${cy + ch / 2}" font-size="9" font-weight="700" fill="var(--cad-selection)" dominant-baseline="central">${col.height.toFixed(2)} m</text>
              </g>
            `;
          }

          html += `</g>`;
        });
      }
      html += `</g>`;
    }

    // 4. Dimensions Chains Layer
    if (layerState.dims) {
      html += `<g id="layerDimensions">`;
      if (is2F) {
        const dimY1 = OFFSET_Y - 80;
        const dimY2 = OFFSET_Y - 130;
        const mezzX = layoutData.mezzanine_2f.grid_x;
        const mezzY = layoutData.mezzanine_2f.grid_y;

        for (let i = 0; i < mezzX.coords.length - 1; i++) {
          const x1 = OFFSET_X + mezzX.coords[i] * SCALE;
          const x2 = OFFSET_X + mezzX.coords[i + 1] * SCALE;
          html += `
            <line x1="${x1}" y1="${OFFSET_Y - 30}" x2="${x1}" y2="${dimY1 - 5}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
            <line x1="${x2}" y1="${OFFSET_Y - 30}" x2="${x2}" y2="${dimY1 - 5}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
            <line x1="${x1 + 4}" y1="${dimY1}" x2="${x2 - 4}" y2="${dimY1}" stroke="#4F46E5" stroke-width="1.3" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
            <text x="${(x1 + x2) / 2}" y="${dimY1 - 6}" font-size="10" font-weight="700" fill="#4F46E5" text-anchor="middle">5.00 m</text>
          `;
        }

        const totalX1 = OFFSET_X;
        const totalX2 = OFFSET_X + mezzX.total_width * SCALE;
        html += `
          <line x1="${totalX1}" y1="${OFFSET_Y - 30}" x2="${totalX1}" y2="${dimY2 - 5}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
          <line x1="${totalX2}" y1="${OFFSET_Y - 30}" x2="${totalX2}" y2="${dimY2 - 5}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
          <line x1="${totalX1 + 4}" y1="${dimY2}" x2="${totalX2 - 4}" y2="${dimY2}" stroke="#4F46E5" stroke-width="1.6" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
          <text x="${(totalX1 + totalX2) / 2}" y="${dimY2 - 8}" font-size="12" font-weight="800" fill="#4F46E5" text-anchor="middle">二樓倉庫總面寬 35.00 M (1~8 軸 · 7 跨 × 5.00 M)</text>
        `;

        const dimX1 = OFFSET_X - 80;
        const dimX2 = OFFSET_X - 130;
        for (let j = 0; j < mezzY.coords.length - 1; j++) {
          const y1 = OFFSET_Y + mezzY.coords[j] * SCALE;
          const y2 = OFFSET_Y + mezzY.coords[j + 1] * SCALE;
          html += `
            <line x1="${OFFSET_X - 30}" y1="${y1}" x2="${dimX1 - 5}" y2="${y1}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
            <line x1="${OFFSET_X - 30}" y1="${y2}" x2="${dimX1 - 5}" y2="${y2}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
            <line x1="${dimX1}" y1="${y1 + 4}" x2="${dimX1}" y2="${y2 - 4}" stroke="#4F46E5" stroke-width="1.3" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
            <text x="${dimX1 - 8}" y="${(y1 + y2) / 2}" font-size="10" font-weight="700" fill="#4F46E5" text-anchor="end" dominant-baseline="central">4.75 m</text>
          `;
        }

        const totalY1 = OFFSET_Y;
        const totalY2 = OFFSET_Y + mezzY.total_depth * SCALE;
        html += `
          <line x1="${OFFSET_X - 30}" y1="${totalY1}" x2="${dimX2 - 5}" y2="${totalY1}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
          <line x1="${OFFSET_X - 30}" y1="${totalY2}" x2="${dimX2 - 5}" y2="${totalY2}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
          <line x1="${dimX2}" y1="${totalY1 + 4}" x2="${dimX2}" y2="${totalY2 - 4}" stroke="#4F46E5" stroke-width="1.6" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
          <text x="${dimX2 - 10}" y="${(totalY1 + totalY2) / 2}" font-size="12" font-weight="800" fill="#4F46E5" text-anchor="end" dominant-baseline="central" transform="rotate(-90 ${dimX2 - 10} ${(totalY1 + totalY2) / 2})">倉庫總縱深 28.50 M (A~G 軸 · 6 跨 × 4.75 M)</text>
        `;

      } else {
        const dimY1 = OFFSET_Y - 80;
        const dimY2 = OFFSET_Y - 125;

        for (let i = 0; i < COLS_X - 1; i++) {
          const x1 = OFFSET_X + i * BAY_SIZE_M * SCALE;
          const x2 = OFFSET_X + (i + 1) * BAY_SIZE_M * SCALE;
          html += `
            <line x1="${x1}" y1="${OFFSET_Y - 30}" x2="${x1}" y2="${dimY1 - 5}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
            <line x1="${x2}" y1="${OFFSET_Y - 30}" x2="${x2}" y2="${dimY1 - 5}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
            <line x1="${x1 + 4}" y1="${dimY1}" x2="${x2 - 4}" y2="${dimY1}" stroke="var(--cad-dim-line)" stroke-width="1.2" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
            <text x="${(x1 + x2) / 2}" y="${dimY1 - 6}" font-size="10" font-weight="700" fill="var(--cad-dim-text)" text-anchor="middle">5.00 m</text>
          `;
        }

        const totalX1 = OFFSET_X;
        const totalX2 = OFFSET_X + TOTAL_W_M * SCALE;
        html += `
          <line x1="${totalX1}" y1="${OFFSET_Y - 30}" x2="${totalX1}" y2="${dimY2 - 5}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
          <line x1="${totalX2}" y1="${OFFSET_Y - 30}" x2="${totalX2}" y2="${dimY2 - 5}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
          <line x1="${totalX1 + 4}" y1="${dimY2}" x2="${totalX2 - 4}" y2="${dimY2}" stroke="var(--cad-dim-line)" stroke-width="1.5" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
          <text x="${(totalX1 + totalX2) / 2}" y="${dimY2 - 8}" font-size="13" font-weight="800" fill="var(--cad-dim-text)" text-anchor="middle">廠房總寬度 100.00 M (20 跨 × 5.00 M)</text>
        `;

        const dimX1 = OFFSET_X - 80;
        const dimX2 = OFFSET_X - 125;
        for (let j = 0; j < COLS_Y - 1; j++) {
          const y1 = OFFSET_Y + j * BAY_SIZE_M * SCALE;
          const y2 = OFFSET_Y + (j + 1) * BAY_SIZE_M * SCALE;
          html += `
            <line x1="${OFFSET_X - 30}" y1="${y1}" x2="${dimX1 - 5}" y2="${y1}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
            <line x1="${OFFSET_X - 30}" y1="${y2}" x2="${dimX1 - 5}" y2="${y2}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
            <line x1="${dimX1}" y1="${y1 + 4}" x2="${dimX1}" y2="${y2 - 4}" stroke="var(--cad-dim-line)" stroke-width="1.2" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
            <text x="${dimX1 - 8}" y="${(y1 + y2) / 2}" font-size="10" font-weight="700" fill="var(--cad-dim-text)" text-anchor="end" dominant-baseline="central">5.00 m</text>
          `;
        }

        const totalY1 = OFFSET_Y;
        const totalY2 = OFFSET_Y + (COLS_Y - 1) * BAY_SIZE_M * SCALE;
        html += `
          <line x1="${OFFSET_X - 30}" y1="${totalY1}" x2="${dimX2 - 5}" y2="${totalY1}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
          <line x1="${OFFSET_X - 30}" y1="${totalY2}" x2="${dimX2 - 5}" y2="${totalY2}" stroke="var(--text-muted)" stroke-width="0.8" stroke-dasharray="2,2"/>
          <line x1="${dimX2}" y1="${totalY1 + 4}" x2="${dimX2}" y2="${totalY2 - 4}" stroke="var(--cad-dim-line)" stroke-width="1.5" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
          <text x="${dimX2 - 10}" y="${(totalY1 + totalY2) / 2}" font-size="13" font-weight="800" fill="var(--cad-dim-text)" text-anchor="end" dominant-baseline="central" transform="rotate(-90 ${dimX2 - 10} ${(totalY1 + totalY2) / 2})">廠房總深度 ${((COLS_Y - 1) * BAY_SIZE_M).toFixed(2)} M (${COLS_Y - 1} 跨 × ${BAY_SIZE_M.toFixed(2)} M)</text>
        `;
      }
      html += `</g>`;
    }

    // 5. 2F MEZZANINE STRUCTURE LAYER
    if (layerState.mezzanine && (is2F || isOverlay)) {
      const m2f = layoutData.mezzanine_2f;
      html += `<g id="layer2FMezzanine" opacity="${isOverlay ? '0.78' : '1.0'}">`;

      m2f.zones.forEach(z => {
        const zx = OFFSET_X + z.x * SCALE;
        const zy = OFFSET_Y + z.y * SCALE;
        const zw = z.width * SCALE;
        const zh = z.height * SCALE;
        const pat = z.pattern === "hatch_diagonal" ? "url(#existingMezzHatch)" : "url(#mezzanineGrating)";
        const isSelected = selectedId === z.id;

        html += `
          <g class="mezzanine-zone-group svg-interactive-item ${isSelected ? 'selected' : ''}" data-id="${z.id}" style="cursor: move;">
            <rect class="mezzanine-deck" x="${zx}" y="${zy}" width="${zw}" height="${zh}"
                  fill="${pat}" stroke="${isSelected ? 'var(--cad-selection)' : '#2B6CB0'}" stroke-width="${isSelected ? '3.5' : '2'}" rx="2"/>
            
            <rect x="${zx + zw / 2 - 80}" y="${zy + zh / 2 - 24}" width="160" height="48" rx="6" fill="rgba(255,255,255,0.92)" stroke="#2B6CB0" stroke-width="1.2"/>
            <text x="${zx + zw / 2}" y="${zy + zh / 2 - 10}" font-size="11" font-weight="800" fill="#1E3A8A" text-anchor="middle">${z.thai_name} ${z.name.split(' ')[0]}</text>
            <text x="${zx + zw / 2}" y="${zy + zh / 2 + 5}" font-size="10" font-weight="800" fill="#DC2626" text-anchor="middle">[2] EL. +4.40M</text>
            <text x="${zx + zw / 2}" y="${zy + zh / 2 + 18}" font-size="9" font-weight="600" fill="#475569" text-anchor="middle">面積 ${z.area_sqm} m² (${z.width}m × ${z.height}m)</text>
        `;

        if (isSelected) {
          html += `
            <g class="selection-dims">
              <line x1="${zx}" y1="${zy - 10}" x2="${zx + zw}" y2="${zy - 10}" stroke="var(--cad-selection)" stroke-width="1.5" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
              <text x="${zx + zw / 2}" y="${zy - 14}" font-size="9" font-weight="700" fill="var(--cad-selection)" text-anchor="middle">${z.width.toFixed(2)} m</text>
              <line x1="${zx + zw + 10}" y1="${zy}" x2="${zx + zw + 10}" y2="${zy + zh}" stroke="var(--cad-selection)" stroke-width="1.5" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
              <text x="${zx + zw + 14}" y="${zy + zh / 2}" font-size="9" font-weight="700" fill="var(--cad-selection)" dominant-baseline="central">${z.height.toFixed(2)} m</text>
            </g>
          `;
        }

        html += `</g>`;
      });

      if (layerState.handrails) {
        html += `<g id="layerHandrails">`;
        m2f.handrails.forEach((hr) => {
          const p1 = metersToSvg(hr.x1, hr.y1);
          const p2 = metersToSvg(hr.x2, hr.y2);
          const mx = (p1.x + p2.x) / 2;
          const my = (p1.y + p2.y) / 2;
          const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x) * (180 / Math.PI);

          html += `
            <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" class="handrail-line-glow"/>
            <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" class="handrail-line"/>
            <g transform="translate(${mx}, ${my}) rotate(${angle < -90 || angle > 90 ? angle + 180 : angle})">
              <rect x="-36" y="-18" width="72" height="15" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="1"/>
              <text x="0" y="-8" font-size="8.5" font-weight="800" fill="#92400E" text-anchor="middle" dominant-baseline="central">HAND RAIL</text>
            </g>
          `;
        });
        html += `</g>`;
      }

      if (layerState.stairs) {
        const vc = m2f.vertical_circulation;
        html += `<g id="layerVerticalCirculation">`;

        // Lift
        const lx = OFFSET_X + vc.lift.x * SCALE;
        const ly = OFFSET_Y + vc.lift.y * SCALE;
        const lw = vc.lift.width * SCALE;
        const lh = vc.lift.height * SCALE;
        html += `
          <g class="lift-block">
            <rect x="${lx}" y="${ly}" width="${lw}" height="${lh}" fill="#334155" stroke="#E2E8F0" stroke-width="2" rx="3"/>
            <line x1="${lx}" y1="${ly}" x2="${lx + lw}" y2="${ly + lh}" stroke="#94A3B8" stroke-width="1.2"/>
            <line x1="${lx + lw}" y1="${ly}" x2="${lx}" y2="${ly + lh}" stroke="#94A3B8" stroke-width="1.2"/>
            <rect x="${lx + 4}" y="${ly + lh / 2 - 10}" width="${lw - 8}" height="20" fill="rgba(15,23,42,0.85)" rx="3"/>
            <text x="${lx + lw / 2}" y="${ly + lh / 2}" font-size="10" font-weight="800" fill="#38BDF8" text-anchor="middle" dominant-baseline="central">LIFT 貨梯</text>
          </g>
        `;

        // Stair ST-01
        const sx = OFFSET_X + vc.stair.x * SCALE;
        const sy = OFFSET_Y + vc.stair.y * SCALE;
        const sw = vc.stair.width * SCALE;
        const sh = vc.stair.height * SCALE;
        const steps = 14;
        const stepH = sh / steps;
        
        html += `<g class="stair-block">`;
        html += `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="#F8FAFC" stroke="#475569" stroke-width="2" rx="2"/>`;
        for (let s = 1; s < steps; s++) {
          html += `<line x1="${sx}" y1="${sy + s * stepH}" x2="${sx + sw}" y2="${sy + s * stepH}" stroke="#94A3B8" stroke-width="1"/>`;
        }
        html += `
          <line x1="${sx + sw / 2}" y1="${sy + sh - 8}" x2="${sx + sw / 2}" y2="${sy + 8}" stroke="#2563EB" stroke-width="2" marker-end="url(#dimArrowStart)"/>
          <rect x="${sx - 12}" y="${sy - 24}" width="${sw + 24}" height="20" rx="3" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1"/>
          <text x="${sx + sw / 2}" y="${sy - 13}" font-size="8.5" font-weight="800" fill="#1D4ED8" text-anchor="middle" dominant-baseline="central">STAIR ST-01 (S-05)</text>
        `;
        html += `</g>`;

        // Ramp
        const rx = OFFSET_X + vc.ramp.x * SCALE;
        const ry = OFFSET_Y + vc.ramp.y * SCALE;
        const rw = vc.ramp.width * SCALE;
        const rh = vc.ramp.height * SCALE;
        html += `
          <g class="ramp-block">
            <rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5" rx="2"/>
            <line x1="${rx + rw / 2}" y1="${ry + 8}" x2="${rx + rw / 2}" y2="${ry + rh - 8}" stroke="#D97706" stroke-width="1.5" marker-end="url(#dimArrowStart)"/>
            <text x="${rx + rw / 2}" y="${ry + rh / 2}" font-size="9" font-weight="700" fill="#B45309" text-anchor="middle" dominant-baseline="central">RAMP 緩坡</text>
          </g>
        `;

        html += `</g>`;
      }

      // Void opening is optional in the source drawing.
      const vo = m2f.void_opening;
      if (vo) {
        const vx = OFFSET_X + vo.x * SCALE;
        const vy = OFFSET_Y + vo.y * SCALE;
        const vw = vo.width * SCALE;
        const vh = vo.height * SCALE;
        html += `
          <g id="layerVoidOpening">
            <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="var(--bg-canvas)" stroke="#DC2626" stroke-width="2" stroke-dasharray="6,4"/>
            <line x1="${vx}" y1="${vy}" x2="${vx + vw}" y2="${vy + vh}" stroke="#DC2626" stroke-width="1" stroke-dasharray="4,4" stroke-opacity="0.6"/>
            <line x1="${vx + vw}" y1="${vy}" x2="${vx}" y2="${vy + vh}" stroke="#DC2626" stroke-width="1" stroke-dasharray="4,4" stroke-opacity="0.6"/>
            <rect x="${vx + vw / 2 - 70}" y="${vy + vh / 2 - 12}" width="140" height="24" rx="4" fill="#FEF2F2" stroke="#DC2626" stroke-width="1"/>
            <text x="${vx + vw / 2}" y="${vy + vh / 2}" font-size="10" font-weight="800" fill="#DC2626" text-anchor="middle" dominant-baseline="central">沖壓機挑空區 (VOID)</text>
          </g>
        `;
      }

      html += `</g>`;
    }

    // 6. Interactive Circulation Flow Planning Layer (動線規劃層)
    if (layerState.flows) {
      html += `<g id="layerFlows" ${window.ChinChunAccess?'mask="url(#accessRouteMask)"':''}>`;
      (layoutData.flows || []).forEach(f => {
        const isSelected = f.id === selectedId;
        const d = getPolylinePathD(f.points);
        if (!d) return;

        let markerEnd = "";
        let markerStart = "";
        const arrowMarkerId = f.type === "forklift" ? "flowArrowForklift" :
                              f.type === "pedestrian" ? "flowArrowPedestrian" :
                              f.type === "process" ? "flowArrowProcess" : "flowArrowEvacuation";

        if (f.arrow_direction === "forward" || f.arrow_direction === "both") {
          markerEnd = `url(#${arrowMarkerId})`;
        }
        if (f.arrow_direction === "backward" || f.arrow_direction === "both") {
          markerStart = `url(#${arrowMarkerId})`;
        }

        const strokeCol = f.color || "#F59E0B";
        const strokeW = Math.max(3, (f.width_m || 2.0) * SCALE * 0.35);

        html += `
          <g id="${f.id}" class="svg-flow-group svg-interactive-item ${isSelected ? 'selected' : ''}" data-id="${f.id}">
            <!-- Invisible Wide Hit Area for easy clicking/dragging -->
            <path d="${d}" class="flow-hit-area"/>
            <!-- Semi-transparent corridor ground band -->
            <path d="${d}" stroke="${strokeCol}" stroke-width="${strokeW}" stroke-opacity="0.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            <!-- Animated centerline route with directional arrows -->
            <path d="${d}" class="flow-line-main flow-line-animated"
                  stroke="${strokeCol}" stroke-width="${isSelected ? '3.5' : '2.2'}"
                  stroke-dasharray="${f.dash || '8,4'}" fill="none"
                  marker-start="${markerStart}" marker-end="${markerEnd}"
                  stroke-linecap="round" stroke-linejoin="round"/>
        `;

        // Midpoint label showing full route name
        if (f.points && f.points.length >= 2) {
          const midIdx = Math.floor(f.points.length / 2);
          const pMid = metersToSvg(f.points[midIdx].x, f.points[midIdx].y);
          const displayName = f.name || "動線";
          const labelW = Math.max(70, displayName.length * 12 + 16);
          html += `
            <g class="cad-flow-label">
              <rect x="${pMid.x - labelW / 2}" y="${pMid.y - 11}" width="${labelW}" height="22" rx="4" fill="var(--bg-panel)" stroke="${strokeCol}" stroke-width="1.2" fill-opacity="0.95"/>
              <text x="${pMid.x}" y="${pMid.y}" font-size="9" font-weight="700" fill="${strokeCol}" text-anchor="middle" dominant-baseline="central">${displayName}</text>
            </g>
          `;
        }

        // Draggable waypoint handles when selected (with title tooltip)
        if (isSelected && f.points) {
          f.points.forEach((pt, idx) => {
            const svgPt = metersToSvg(pt.x, pt.y);
            const isWpSel = idx === selectedWaypointIndex;
            html += `
              <circle cx="${svgPt.x}" cy="${svgPt.y}" r="${isWpSel ? 8 : 6}" class="flow-waypoint-handle ${isWpSel ? 'active-waypoint' : ''}"
                      data-flow-id="${f.id}" data-point-index="${idx}"
                      fill="${isWpSel ? '#EF4444' : '#FFFFFF'}" stroke="${isWpSel ? '#FFFFFF' : '#2563EB'}" stroke-width="2.5">
                <title>端點 ${idx + 1} (按住滑鼠拖曳移動 / 滑鼠右鍵點擊可刪除此端點)</title>
              </circle>
            `;
          });
        }

        html += `</g>`;
      });

      // Active drawing preview route
      if (isDrawingRoute && activeRoutePoints.length > 0) {
        const previewPts = [...activeRoutePoints, currentHoverM];
        const prevD = getPolylinePathD(previewPts);
        html += `
          <g id="flowDrawingPreview">
            <path d="${prevD}" stroke="#DC2626" stroke-width="3" stroke-dasharray="6,4" fill="none"/>
        `;
        previewPts.forEach(pt => {
          const spt = metersToSvg(pt.x, pt.y);
          html += `<circle cx="${spt.x}" cy="${spt.y}" r="5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.5"/>`;
        });
        html += `</g>`;
      }

      html += `</g>`;
    }

    // 7. EQUIPMENT, FURNITURE, DOORS & WINDOWS LAYER
    if (layerState.equipment) html += `<g id="layerEquipment" class="${isLayerLocked('equipment') ? 'svg-layer-locked' : ''}">`;

    // 1F Equipment & Components
    if (layerState.equipment && (is1F || isOverlay)) {
      const eq1List = layoutData.equipment || [];
      eq1List.forEach(eq => {
        html += renderSingleItemSvg(eq, "1F", isOverlay ? "0.38" : "1.0");
      });
      html += renderDieCutSiteSvg(layoutData);
    }

    // 2F Equipment & Components
    if (layerState.equipment && (is2F || isOverlay)) {
      const eq2List = layoutData.equipment_2f || [];
      eq2List.forEach(eq => {
        html += renderSingleItemSvg(eq, "2F", "1.0");
      });
    }

    if (layerState.equipment) html += `</g>`;

    // 8. Movable & Editable Engineering Title Block
    const tb = layoutData.title_block || {};
    const tbW = tb.width || 460;
    const tbH = tb.height || 175;
    const defaultTbX = OFFSET_X + TOTAL_W_M * SCALE - tbW;
    const defaultTbY = OFFSET_Y + TOTAL_H_M * SCALE - tbH;
    const curTbX = typeof tb.x === "number" ? tb.x : defaultTbX;
    const curTbY = typeof tb.y === "number" ? tb.y : defaultTbY;
    const isTbSelected = selectedId === "title_block";

    html += `
      <g id="layerTitleBlock" class="svg-interactive-item svg-title-block-group ${isTbSelected ? 'selected' : ''}"
         data-id="title_block" transform="translate(${curTbX}, ${curTbY})">
        <rect width="${tbW}" height="${tbH}" fill="var(--bg-panel)" stroke="${isTbSelected ? 'var(--cad-selection)' : 'var(--cad-wall)'}" stroke-width="${isTbSelected ? '3' : '2'}" rx="4"/>
        <g transform="scale(${tbW / 460}, ${tbH / 175})">
          <rect width="460" height="32" fill="#1E3A8A" rx="4"/>
          <text x="12" y="22" font-size="15" font-weight="800" fill="#FFFFFF" data-fit-width="436">${tb.company || '金讚科技 · 廠房平面配置工程圖'}</text>
          <path d="M0 32H460 M0 62H460 M0 99H460 M0 136H460 M150 62V136 M310 62V175" fill="none" stroke="var(--border-cad)" stroke-width="1.2"/>

          <text x="12" y="41" font-size="8" fill="var(--text-muted)" font-weight="600">圖名 / TITLE</text>
          <text x="12" y="59" font-size="11" fill="var(--text-main)" font-weight="800" data-fit-width="436">${tb.title || '1F生產動線、建築元件與全廠區配置'}</text>
          <text x="12" y="75" font-size="8" fill="var(--text-muted)" font-weight="600">圖號 / DWG NO.</text>
          <text x="12" y="91" font-size="11" fill="var(--text-main)" font-weight="800" data-fit-width="126">${tb.dwg_no || 'CC-ENG-2026-004'}</text>
          <text x="162" y="75" font-size="8" fill="var(--text-muted)" font-weight="600">版次 / REV</text>
          <text x="162" y="91" font-size="11" fill="var(--text-main)" font-weight="800" data-fit-width="136">${tb.rev || 'REV V2.2'}</text>
          <text x="322" y="75" font-size="8" fill="var(--text-muted)" font-weight="600">日期 / DATE</text>
          <text x="322" y="91" font-size="11" fill="var(--text-main)" font-weight="800" data-fit-width="126">${tb.date || '2026/09/09'}</text>

          <text x="12" y="112" font-size="8" fill="var(--text-muted)" font-weight="600">繪製 / DESIGNER</text>
          <text x="12" y="128" font-size="11" fill="var(--text-main)" font-weight="800" data-fit-width="126">${tb.designer || 'Derek Yeh'}</text>
          <text x="162" y="112" font-size="8" fill="var(--text-muted)" font-weight="600">標高 / ELEVATION</text>
          <text x="162" y="128" font-size="11" fill="#DC2626" font-weight="800" data-fit-width="136">${tb.elevation || '1F +0.6M / 2F +4.4M'}</text>
          <text x="322" y="112" font-size="8" fill="var(--text-muted)" font-weight="600">比例 / SCALE</text>
          <text x="322" y="128" font-size="11" fill="var(--text-main)" font-weight="800" data-fit-width="126">${tb.scale || '1:150 (Metric)'}</text>

          <text x="12" y="150" font-size="8" fill="var(--text-muted)" font-weight="600">規格 / SPEC</text>
          <text x="12" y="166" font-size="11" fill="#16A34A" font-weight="800" data-fit-width="286">${tb.spec || '廠區/6M車道/設備 · 周邊示意'}</text>
          <text x="322" y="150" font-size="8" fill="var(--text-muted)" font-weight="600">狀態 / STATUS</text>
          <text x="322" y="166" font-size="11" fill="#16A34A" font-weight="800" data-fit-width="126">${tb.status || 'APPROVED 正式版'}</text>
        </g>
      </g>
    `;

    if (is1F || isOverlay) html += window.ChinChunBuilding?.svg(layoutData, SCALE, {x:OFFSET_X,y:OFFSET_Y}, true, document.documentElement.lang.startsWith('th')) || '';

    // L1 remains visually below equipment, but its narrow picking surface must
    // not be intercepted by equipment fills, clearance zones or column labels.
    html += renderWallHitTargets();

    // L4 edit controls stay above equipment/columns and wall picking surfaces.
    const selectedWallRecord = selectedId ? findItemRecord(selectedId) : null;
    if (selectedWallRecord?.type === "wall" && layerState.walls && !isLayerLocked("walls") && isWallOnActiveFloor(selectedWallRecord.item)) {
      const selectedWall = selectedWallRecord.item;
      const poly = getWallPolygon(selectedWall);
      if (poly) {
        const centerX = (poly.c1.x + poly.c2.x) / 2;
        const centerY = (poly.c1.y + poly.c2.y) / 2;
        html += `
          <g id="layerControls" data-layer-rank="L4">
            <circle cx="${poly.c1.x}" cy="${poly.c1.y}" r="6" class="wall-endpoint-handle" data-handle="p1" data-wall-id="${selectedWall.id}"><title>P1 端點 · L4 優先吸附</title></circle>
            <circle cx="${poly.c2.x}" cy="${poly.c2.y}" r="6" class="wall-endpoint-handle" data-handle="p2" data-wall-id="${selectedWall.id}"><title>P2 端點 · L4 優先吸附</title></circle>
            <rect x="${centerX - 5}" y="${centerY - 5}" width="10" height="10" transform="rotate(45 ${centerX} ${centerY})"
                  class="wall-center-handle" data-wall-id="${selectedWall.id}"><title>牆面中心控制點 · 拖曳整面牆</title></rect>
            <text x="${centerX}" y="${centerY - 13}" font-size="9" font-weight="700" fill="var(--cad-selection)" text-anchor="middle">L=${poly.lenM.toFixed(2)}m (T=${(selectedWall.thickness || 0.3).toFixed(2)}m)</text>
          </g>
        `;
      }
    }

    svgEl.innerHTML = html;
    scaleDrawingText();
    attachSvgClickListeners();
    refreshAnnotationVisibility();
  }

  function refreshDesktopBaselineReview() {
    const thai=document.documentElement.lang.startsWith('th'),current=window.ChinChunDesktop?.isConfirmed(layoutData);
    const status=document.getElementById('desktopBaselineStatus'),button=document.getElementById('loadDesktopBaselineBtn');
    if(status){
      status.textContent=current
        ? (thai?'ยึดไฟล์คอมพิวเตอร์ที่ยืนยันแล้ว':'依確認電腦版繪圖')+` · ${layoutData.equipment?.length || 0} ${thai?'อุปกรณ์':'設備'} / ${layoutData.walls?.length || 0} ${thai?'ผนัง':'牆面'}`
        : (thai?'ไฟล์ปัจจุบันยังไม่ใช่ฐานคอมพิวเตอร์ที่ยืนยัน เก็บไฟล์นี้ไว้ก่อน ไม่มีการเขียนทับอัตโนมัติ':'目前開啟的不是確認電腦版；已保留此檔，不會自動覆蓋。');
      status.parentElement.dataset.current=String(Boolean(current));
    }
    if(button)button.textContent=thai?'โหลดฐานคอมพิวเตอร์ (สำรองไฟล์ปัจจุบันก่อน)':'載入確認電腦版（先備份目前配置）';
  }
  function loadConfirmedDesktopBaseline() {
    const thai=document.documentElement.lang.startsWith('th');
    const prompt=thai
      ? 'แทนที่ไฟล์ปัจจุบันด้วยไฟล์คอมพิวเตอร์ที่ยืนยันแล้ว (108 อุปกรณ์ / 35 ผนัง) ระบบจะสำรองและดาวน์โหลดไฟล์เดิมก่อน และย้อนกลับได้ คลังอุปกรณ์ส่วนตัวคงเดิม หากมีสิทธิ์แก้ไขคลาวด์จะซิงค์ไปยังไฟล์คลาวด์ที่เลือก ยืนยันหรือไม่?'
      : '要以已確認電腦版（108 設備／35 面牆）取代目前配置嗎？會先保存並下載目前配置備份，也可按復原；自訂設備庫不變。若已登入且有雲端編輯權限，會同步到目前選取的雲端檔案。';
    if(!confirm(prompt))return;
    let prepared;
    try{
      prepared=window.ChinChunDesktop.prepare(layoutData,INITIAL_LAYOUT,localStorage);
      const blob=new Blob([JSON.stringify(layoutData,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');
      link.href=url;link.download=prepared.backupKey+'.json';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    }catch(error){
      showToast(thai?'สำรองไฟล์ไม่สำเร็จ จึงยังไม่เปลี่ยนแบบ':'備份未完成，未更動目前配置','error');return;
    }
    pushHistoryState('載入已確認電腦版（已備份）');
    layoutData=applySourceGeometryRevision(prepared.layout).layout;currentFloor='1F';ensureLayerSettings(layoutData);updateLayerLockControls();
    deselectAll();renderFloorSelector();renderSvg();fitToScreen();updateViewBox();saveToLocalStorage();
    showToast(thai?'โหลดไฟล์คอมพิวเตอร์แล้ว และเก็บสำเนาแบบเดิมไว้':'已載入確認電腦版；原配置已備份，可復原','success');
  }
  function refreshBuildingReview() {
    const b=window.ChinChunBuilding?.get(layoutData),thai=document.documentElement.lang.startsWith('th');
    const blocked=window.ChinChunBuilding?.recoveryProblem(layoutData);
    const button=document.getElementById('btnApplyA3'),panel=document.getElementById('buildingReview');
    if(button){button.disabled=Boolean(b || blocked);button.textContent=b?(thai?'✓ ยึดแปลนเดิมและเส้นแดง':'✓ 原繪隔間／紅線邊界'):(thai?'📐 ใช้ขอบเส้นแดง ไม่เปลี่ยนผนัง':'📐 套用紅線邊界（不動隔間）');}
    if(panel){
      panel.hidden=!b && !blocked;
      const list=document.getElementById('buildingReviewIssues');list.replaceChildren();
      if(blocked){
        document.getElementById('buildingReviewSummary').textContent=thai?'⚠ ต้องใช้ไฟล์สำรองเดิมเพื่อกู้ผนัง':'⚠ 原繪隔間待還原';
        document.getElementById('buildingReviewNote').textContent=thai?'ไม่มีข้อมูลผนังเดิมครบถ้วน ไม่ได้ใช้แปลนตั้งต้นแทน กรุณานำเข้าไฟล์สำรองเดิม':blocked;
      }
      if(b){
        document.getElementById('buildingReviewSummary').textContent=thai?'ยึดแปลนเดิม · ขอบตามเส้นแดง':'以你的原繪圖為準 · 紅線邊界';
        document.getElementById('buildingReviewNote').textContent=thai?'ผนังกั้นใช้แบบเดิมของผู้ใช้ ไม่ใช้ผนังประมาณจาก A3 ขอบภายนอก X35–100 ส่วนต่อเติม X90–100 เครื่อง เสา ประตูและทางเดินไม่ย้าย พื้นเดิม +1.50 / ภายนอก +1.00 / ถนน 0 ม. ความลึกเดิมคงอยู่ ไม่ได้ประมาณใหม่':'廠內牆線與隔間沿用你的原繪圖，不採A3比例描繪。外棚左界X35、右界X100；最新增建X90–100。設備、柱位、門窗與動線未搬動。原廠+1.50／外棚+1.00／路面0米；外棚縱深沿用現值，不另行推算。';
        if(b.restoration){const li=document.createElement('li');li.textContent=thai?`กู้ผนังเดิม ${b.restoration.restoredWalls} ชิ้น คงผนังอื่น ${b.restoration.retainedWalls} ชิ้น`:`從本檔封存還原 ${b.restoration.restoredWalls} 段原牆；保留其他 ${b.restoration.retainedWalls} 段牆。被撤回的推算牆另行封存，未永久刪除。`;list.append(li);}
      }
    }
    if(currentFloor==='1F'){
      floorIndicatorEl.textContent=b?'1F 原廠 +1.50M / 外棚 +1.00M':'1F 主廠房 (EL.+0.60M)';
      gridBayInfoEl.textContent=b?'以你的原繪牆線、隔間及柱網為準':'5.00 m 柱距 · 立柱與牆體自由編輯/移動/刪除';
      mezzanineStatsEl.textContent=b?'原廠100×40M · 外棚X35–100／增建X90–100':'廠房總跨度: 100.0 M × 40.0 M';
      const pill=document.querySelector('#btnFloor_1F .floor-elev'),first=layoutData.floors?.find(q=>q.id==='1F');
      if(pill && first){pill.textContent=first.elev;pill.closest('.floor-btn').title=first.desc || '';}
    }
  }

  function applyA3Building() {
    if(!window.ChinChunBuilding || window.ChinChunBuilding.get(layoutData))return;
    const problem=window.ChinChunBuilding.recoveryProblem(layoutData);
    if(problem)return showToast(problem,'error');
    const thai=document.documentElement.lang.startsWith('th');
    if(!confirm(thai?'ใช้ขอบเส้นแดง X35–100 ต่อเติม X90–100 โดยไม่เปลี่ยนผนังกั้นเดิมหรือย้ายเครื่อง?':'套用紅線邊界：外棚X35–100、增建X90–100？\n廠內隔間以你的原繪圖為準，不重新描繪、不搬動設備。'))return;
    const calibrated=window.ChinChunBuilding.apply(layoutData);
    pushHistoryState('套用紅線邊界（保留原繪隔間）');
    layoutData=calibrated;
    deselectAll();renderFloorSelector();renderSvg();saveToLocalStorage();
    document.getElementById('buildingReview').open=true;
    showToast(thai?'ใช้ขอบเส้นแดงแล้ว คงผนังกั้นเดิมและตำแหน่งเครื่อง':'已依紅線修正外棚邊界；廠內隔間沿用原繪，設備未搬動','success',5000);
  }

  function isWallOnActiveFloor(wall) {
    return currentFloor === "OVERLAY" || (wall.floor || "1F") === currentFloor;
  }

  function renderWallHitTargets() {
    if (!layerState.walls || isLayerLocked("walls")) return "";
    const walls=(layoutData.walls || []).filter(isWallOnActiveFloor);
    // The selected wall wins at wall/wall junctions. L4 endpoint/center handles
    // are rendered afterwards and still have the highest interaction priority.
    walls.sort((a,b)=>Number(a.id===selectedId)-Number(b.id===selectedId));
    let html='<g id="layerWallHitTargets" data-layer-rank="wall-picking">';
    for (const wall of walls) {
      const poly=getWallPolygon(wall);
      if (!poly) continue;
      const id=escapeEquipmentText(wall.id);
      html+=`<g class="svg-wall-hit-target svg-interactive-item ${wall.id===selectedId?'selected':''}" data-id="${id}">
        <title>點選牆線可選取，拖曳可平移整面牆 / Select and drag wall</title>
        <polygon points="${poly.points}" class="wall-hit-body"/>
        <line x1="${poly.c1.x}" y1="${poly.c1.y}" x2="${poly.c2.x}" y2="${poly.c2.y}" class="wall-hit-line"/>
      </g>`;
    }
    return html+'</g>';
  }

  function refreshAnnotationVisibility() {
    if (!svgEl || !viewportEl || !viewBox.width) return;
    const matrix = svgEl.getScreenCTM();
    const scale = matrix ? Math.hypot(matrix.a,matrix.b) : svgEl.getBoundingClientRect().width / viewBox.width;
    const accepted = [];
    const overlaps = (rect, group) => accepted.some(entry => entry.group !== group &&
      rect.left < entry.rect.right + 2 && rect.right + 2 > entry.rect.left &&
      rect.top < entry.rect.bottom + 2 && rect.bottom + 2 > entry.rect.top);
    const place = (element, group, force=false) => {
      element.style.visibility = '';
      const rect = element.getBoundingClientRect();
      if (!force && overlaps(rect, group)) {
        element.style.visibility = 'hidden';
        return;
      }
      accepted.push({rect,group});
    };
    const groups = Array.from(svgEl.querySelectorAll('.svg-equipment-group.svg-interactive-item')).filter(group => !group.classList.contains('svg-column-group'));
    groups.sort((a,b) => Number(b.classList.contains('selected'))-Number(a.classList.contains('selected')) ||
      (b.querySelector('.main-box')?.getBoundingClientRect().width || 0)-(a.querySelector('.main-box')?.getBoundingClientRect().width || 0));
    for (const group of groups) {
      const labels = Array.from(group.querySelectorAll('text')).filter(el => el.parentElement === group);
      if (!labels.length) continue;
      const selected = group.classList.contains('selected');
      const footprint = (group.querySelector('.main-box') || group.querySelector('rect'))?.getBoundingClientRect();
      // Equipment identifiers are essential drawing information, not optional
      // detail. Fit them to their own footprint rather than dropping small ones.
      const item = findItemRecord(group.dataset.id)?.item;
      if (item && !['Door', 'Window', 'Stairs', 'Elevator', 'Furniture', 'Sanitary'].includes(item.category)) {
        const primary = labels[0];
        const baseSize = Number(primary.dataset.cadFontSize) || 11;
        const size = Math.min(Math.max(baseSize, 10 / Math.max(scale, .01)), item.height * SCALE * .72);
        const center = metersToSvg(item.x + item.width / 2, item.y + item.height / 2);
        applyDrawingTextScale(primary, size, center.x, scale < .95 ? center.y : Number(primary.dataset.cadY));
      }
      place(labels[0],group,true);
      for (const label of labels.slice(1)) {
        label.style.visibility = '';
        const rect = label.getBoundingClientRect();
        if (scale >= .95 && footprint && rect.width <= footprint.width * 1.05 && !overlaps(rect,group)) place(label,group,selected);
        else label.style.visibility = 'hidden';
      }
    }
    for (const group of svgEl.querySelectorAll('.svg-aisle-group, .svg-flow-group')) {
      const selected = group.classList.contains('selected');
      const label = group.querySelector('.cad-flow-label') || Array.from(group.children).find(el => el.tagName.toLowerCase() === 'text');
      if (!label) continue;
      if (selected || scale >= .95) place(label,group,selected);
      else label.style.visibility = 'hidden';
    }
    for (const group of svgEl.querySelectorAll('.svg-column-group')) {
      const label = group.querySelector('.col-tag');
      if (!label) continue;
      const selected = group.classList.contains('selected');
      if (selected || scale >= 1.2) place(label,group,selected);
      else label.style.visibility = 'hidden';
    }
    // Engineering metadata remains present even in a zoomed-out drawing.
    svgEl.querySelectorAll('#layerTitleBlock text').forEach(label => label.style.visibility = '');
  }

  function scaleDrawingText() {
    svgEl.querySelectorAll('.svg-equipment-group:not(.svg-column-group)').forEach(group => {
      const record = findItemRecord(group.dataset.id);
      if (!record?.item?.width) return;
      Array.from(group.children).filter(child => child.tagName.toLowerCase() === 'text').forEach(label => {
        label.dataset.fitWidth = Math.max(8, record.item.width * SCALE - 8);
      });
    });
    // Render large glyphs and scale them in SVG coordinates. Browser minimum-font
    // preferences otherwise enlarge small CAD labels independently of the drawing.
    svgEl.querySelectorAll('text').forEach(label => {
      // Safari reports a minimum-font-adjusted computed size. Preserve the CAD
      // size declared by the drawing instead of baking that adjustment back in.
      const size = parseFloat(label.getAttribute('font-size')) || parseFloat(getComputedStyle(label).fontSize) || 10;
      const x = Number(label.getAttribute('x')) || 0;
      const y = Number(label.getAttribute('y')) || 0;
      const transform = label.getAttribute('transform') || '';
      label.dataset.cadFontSize = size;
      label.dataset.cadX = x;
      label.dataset.cadY = y;
      label.dataset.cadTransform = transform;
      label.setAttribute('x', '0');
      label.setAttribute('y', '0');
      label.style.fontSize = '100px';
      label.style.textRendering = 'geometricPrecision';
      label.style.webkitTextSizeAdjust = 'none';
      label.setAttribute('font-size', '100');
      applyDrawingTextScale(label, size, x, y);
    });
  }

  function applyDrawingTextScale(label, size, x, y) {
    let ratio = size / 100;
    const fitWidth = Number(label.dataset.fitWidth);
    if (fitWidth > 0) {
      const textWidth = label.getComputedTextLength() * ratio;
      if (textWidth > fitWidth) ratio *= fitWidth / textWidth;
    }
    label.setAttribute('transform', `${label.dataset.cadTransform || ''} translate(${x} ${y}) scale(${ratio})`);
  }

  // --- Specialized Architectural Component SVG Renderer ---
  function escapeEquipmentText(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"})[c]);
  }

  function renderDieCutSiteSvg(layout) {
    const site=window.ChinChunModels?.dieCutSite?.(layout);
    if(!site)return '';
    const {opening:o,collection:r,out,feed}=site;
    const a=metersToSvg(r.x,r.y),b=metersToSvg(o.x,o.y),p=metersToSvg(...out),q=metersToSvg(...feed);
    const thai=document.documentElement.lang.startsWith('th');
    return `<g id="dieCutSiteOverlay" pointer-events="none" data-height-difference="0.5">
      <rect x="${a.x}" y="${a.y}" width="${r.width*SCALE}" height="${r.height*SCALE}" fill="#10b981" fill-opacity="0.10" stroke="#059669" stroke-width="1.4" stroke-dasharray="4,3"/>
      <text x="${a.x+r.width*SCALE/2}" y="${a.y+14}" font-size="8" font-weight="700" fill="#047857" text-anchor="middle">${thai?'พื้นที่รับงาน Die Cut':'Die Cut 出料收集區'}</text>
      <line data-site-part="wall-opening" x1="${b.x}" y1="${b.y}" x2="${b.x+o.width*SCALE}" y2="${b.y}" stroke="#f59e0b" stroke-width="6"/>
      <text x="${b.x+o.width*SCALE/2}" y="${b.y-6}" font-size="7" fill="#a16207" text-anchor="middle">${thai?'ช่องส่งงาน (ประมาณ)':'出料牆洞（示意）'}</text>
      <path d="M ${q.x} ${q.y-5} L ${p.x} ${p.y} L ${b.x+o.width*SCALE/2} ${b.y-12}" fill="none" stroke="#059669" stroke-width="1.6" stroke-dasharray="4,3"/>
      <path d="M ${b.x+o.width*SCALE/2-4} ${b.y-6} L ${b.x+o.width*SCALE/2} ${b.y-12} L ${b.x+o.width*SCALE/2+4} ${b.y-6}" fill="none" stroke="#059669" stroke-width="1.6"/>
      <text x="${q.x}" y="${q.y+10}" font-size="7" fill="#047857" text-anchor="middle">${thai?'ป้อนเข้า · พื้นต่าง 0.5 ม.':'擴建區入料 · 高差 0.5 m'}</text>
    </g>`;
  }

  function renderRestroomSvg(eq, pos) {
    const l=window.ChinChunModels.restroomLayout(eq),s=SCALE,t=l.wall;
    const rect=(x,y,w,h,attrs='')=>`<rect x="${pos.x+x*s}" y="${pos.y+y*s}" width="${w*s}" height="${h*s}" ${attrs}/>`;
    let html=rect(0,0,l.width,l.height,'class="main-box" fill="#edf5f4" stroke="none"');
    html+='<g fill="#779195" stroke="#405e63" stroke-width="0.6">';
    html+=rect(0,0,l.width,t)+rect(0,l.height-t,l.width,t)+rect(l.width-t,t,t,l.height-2*t);
    html+=rect(0,t,t,l.doorStart-t)+rect(0,l.doorEnd,t,l.height-t-l.doorEnd)+'</g>';
    const hx=pos.x+t*s,hy=pos.y+l.doorEnd*s,d=l.doorWidth*s;
    html+=`<g data-fixture="entrance" data-width="${l.doorWidth}"><line x1="${hx}" y1="${hy}" x2="${hx+d}" y2="${hy}" stroke="#98683e" stroke-width="1.5"/><path d="M ${hx} ${hy-d} A ${d} ${d} 0 0 1 ${hx+d} ${hy}" fill="none" stroke="#98683e" stroke-width="0.7" stroke-dasharray="2,1"/></g>`;
    for(const u of l.urinals){
      html+='<g data-fixture="urinal">'+rect(u.x,u.y,u.width,u.height,'rx="2" fill="white" stroke="#407d91" stroke-width="0.7"');
      html+=rect(u.x+u.width*.3,u.y+u.height*.2,u.width*.5,u.height*.6,'rx="1" fill="#b7dce4"')+'</g>';
    }
    for(const st of l.stalls){
      const front=pos.y+(st.y+st.height)*s,gap=(st.width-st.doorWidth)/2;
      html+=`<g data-fixture="stall" fill="none" stroke="#56757a" stroke-width="1"><path d="M ${pos.x+st.x*s} ${pos.y+st.y*s} V ${front} H ${pos.x+(st.x+gap)*s} M ${pos.x+(st.x+gap+st.doorWidth)*s} ${front} H ${pos.x+(st.x+st.width)*s}"/>`;
      html+=`<line data-fixture="stall-door" x1="${pos.x+(st.x+gap)*s}" y1="${front}" x2="${pos.x+(st.x+gap+st.doorWidth)*s}" y2="${front}" stroke="#98683e" stroke-width="1.3"/>`;
      const cx=pos.x+(st.x+st.width/2)*s,cy=pos.y+(st.y+st.height*.48)*s;
      html+=`<ellipse data-fixture="toilet" cx="${cx}" cy="${cy}" rx="${Math.min(.18,st.width*.24)*s}" ry="${Math.min(.25,st.height*.25)*s}" fill="white" stroke="#407d91" stroke-width="0.7"/></g>`;
    }
    const sk=l.sink;
    html+=`<g data-fixture="sink" data-length="${sk.width}">`+rect(sk.x,sk.y,sk.width,sk.height,'fill="white" stroke="#407d91" stroke-width="1"');
    for(const r of [.27,.73])html+=`<ellipse cx="${pos.x+(sk.x+sk.width*r)*s}" cy="${pos.y+(sk.y+sk.height/2)*s}" rx="${Math.min(.23,sk.width*.16)*s}" ry="${sk.height*.34*s}" fill="#b7dce4"/>`;
    html+=`</g><text x="${pos.x+l.width*.6*s}" y="${pos.y+l.height*.65*s}" font-size="8.5" font-weight="800" fill="#0369a1" text-anchor="middle" dominant-baseline="central">${eq.code}</text>`;
    return html;
  }

  function renderSingleItemSvg(item, floor, opacity) {
    const eq = {...item, name: escapeEquipmentText(item.name), code: escapeEquipmentText(item.code)};
    const pos = metersToSvg(eq.x, eq.y);
    const ew = eq.width * SCALE;
    const eh = eq.height * SCALE;
    const color = eq.color || "#4A90E2";
    const isSelected = eq.id === selectedId;
    const clrPx = 0.5 * SCALE;
    const rot = eq.rotation || 0;
    const centerX = pos.x + ew / 2;
    const centerY = pos.y + eh / 2;
    const cat = eq.category || "General";

    let itemHtml = `
      <g id="${eq.id}" class="svg-equipment-group svg-interactive-item ${isSelected ? 'selected' : ''}" 
         transform="rotate(${rot} ${centerX} ${centerY})"
         data-id="${eq.id}" data-floor="${floor}" opacity="${opacity}">
        <title>雙擊可編輯設備名稱與編號 / Double-click to edit text</title>
    `;

    // Clearance buffer
    if (layerState.clearance && opacity === "1.0" && cat !== "Door" && cat !== "Window") {
      itemHtml += `<rect x="${pos.x - clrPx}" y="${pos.y - clrPx}" width="${ew + clrPx * 2}" height="${eh + clrPx * 2}" fill="${color}" fill-opacity="0.08" stroke="${color}" stroke-width="0.8" stroke-dasharray="3,3" rx="4"/>`;
    }

    if (window.ChinChunModels?.referenceCode(item) === "WC-STALLS" && window.ChinChunModels.restroomLayout) {
      itemHtml += renderRestroomSvg(eq, pos);
    } else if (cat === "Door") {
      // Architectural Door (門片與 90° 開啟擺動弧線)
      itemHtml += `
        <rect x="${pos.x}" y="${pos.y}" width="${ew}" height="${eh}" fill="none" stroke="#2563EB" stroke-width="1.2"/>
        <path d="M ${pos.x} ${pos.y + eh} A ${ew} ${ew} 0 0 1 ${pos.x + ew} ${pos.y}" class="door-swing-arc"/>
        <line x1="${pos.x}" y1="${pos.y + eh}" x2="${pos.x}" y2="${pos.y}" class="door-leaf-line"/>
        <rect x="${pos.x - 3}" y="${pos.y - 3}" width="6" height="6" class="door-frame"/>
        <rect x="${pos.x + ew - 3}" y="${pos.y - 3}" width="6" height="6" class="door-frame"/>
        <text x="${centerX}" y="${centerY - 4}" font-size="8.5" font-weight="700" fill="#1D4ED8" text-anchor="middle">${eq.code}</text>
      `;
    } else if (cat === "Window") {
      // Architectural Window (雙實線與中線玻璃)
      itemHtml += `
        <rect x="${pos.x}" y="${pos.y}" width="${ew}" height="${eh}" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.8"/>
        <line x1="${pos.x}" y1="${pos.y + eh / 2}" x2="${pos.x + ew}" y2="${pos.y + eh / 2}" class="window-glass"/>
        <text x="${centerX}" y="${centerY}" font-size="8" font-weight="700" fill="#0369A1" text-anchor="middle" dominant-baseline="central">${eq.code}</text>
      `;
    } else if (cat === "Stairs") {
      // Vertical Circulation: Stairs (踏階與箭頭)
      const steps = Math.max(6, Math.round(eh / 6));
      const stepH = eh / steps;
      itemHtml += `
        <rect class="main-box" x="${pos.x}" y="${pos.y}" width="${ew}" height="${eh}" fill="#F8FAFC" stroke="#475569" stroke-width="1.8" rx="2"/>
      `;
      for (let s = 1; s < steps; s++) {
        itemHtml += `<line x1="${pos.x}" y1="${pos.y + s * stepH}" x2="${pos.x + ew}" y2="${pos.y + s * stepH}" class="stair-tread-line"/>`;
      }
      itemHtml += `
        <line x1="${centerX}" y1="${pos.y + eh - 6}" x2="${centerX}" y2="${pos.y + 6}" stroke="#2563EB" stroke-width="2" marker-end="url(#dimArrowStart)"/>
        <text x="${centerX}" y="${centerY - 6}" font-size="9" font-weight="800" fill="#1E3A8A" text-anchor="middle">${eq.code}</text>
      `;
    } else if (cat === "Elevator") {
      // Heavy Goods Lift or Passenger Elevator
      itemHtml += `
        <rect class="main-box" x="${pos.x}" y="${pos.y}" width="${ew}" height="${eh}" fill="#1E293B" stroke="#94A3B8" stroke-width="2" rx="3"/>
        <line x1="${pos.x}" y1="${pos.y}" x2="${pos.x + ew}" y2="${pos.y + eh}" stroke="#64748B" stroke-width="1.2"/>
        <line x1="${pos.x + ew}" y1="${pos.y}" x2="${pos.x}" y2="${pos.y + eh}" stroke="#64748B" stroke-width="1.2"/>
        <rect x="${pos.x + 4}" y="${centerY - 10}" width="${ew - 8}" height="20" fill="rgba(15,23,42,0.9)" rx="3"/>
        <text x="${centerX}" y="${centerY}" font-size="9.5" font-weight="800" fill="#38BDF8" text-anchor="middle" dominant-baseline="central">${eq.code} (${eq.name.split(' ')[0]})</text>
      `;
    } else if (cat === "Furniture") {
      // High-precision Architectural Office Furniture
      const c = eq.code || "";
      if (c.startsWith("CONF")) {
        // Conference Table with Chairs
        const chairsX = Math.max(2, Math.floor((ew - 20) / 24));
        itemHtml += `
          <rect class="main-box furniture-conf-top" x="${pos.x}" y="${pos.y}" width="${ew}" height="${eh}" rx="8"/>
          <rect x="${pos.x + 8}" y="${pos.y + 6}" width="${ew - 16}" height="${eh - 12}" fill="none" stroke="#94A3B8" stroke-width="0.8" stroke-dasharray="2,2" rx="4"/>
        `;
        for (let i = 0; i < chairsX; i++) {
          const chX = pos.x + 12 + i * (ew - 24) / chairsX;
          itemHtml += `
            <rect x="${chX}" y="${pos.y - 7}" width="13" height="5" rx="2" fill="#3B82F6" stroke="#1D4ED8" stroke-width="0.8"/>
            <rect x="${chX}" y="${pos.y + eh + 2}" width="13" height="5" rx="2" fill="#3B82F6" stroke="#1D4ED8" stroke-width="0.8"/>
          `;
        }
        itemHtml += `
          <text x="${centerX}" y="${centerY - 4}" font-size="9.5" font-weight="800" fill="#1E3A8A" text-anchor="middle">${eq.code}</text>
          <text x="${centerX}" y="${centerY + 8}" font-size="8" font-weight="600" fill="#64748B" text-anchor="middle">${eq.name}</text>
        `;
      } else if (c.startsWith("STAFF") || c.startsWith("TEAM")) {
        // 4P or 6P Cubicle / Workstation Island with Partition Screen
        itemHtml += `
          <rect class="main-box furniture-desk-top" x="${pos.x}" y="${pos.y}" width="${ew}" height="${eh}" rx="3"/>
          <line x1="${pos.x}" y1="${centerY}" x2="${pos.x + ew}" y2="${centerY}" class="furniture-screen-line"/>
        `;
        const bays = c.startsWith("TEAM") ? 3 : 2;
        const bayW = ew / bays;
        for (let b = 0; b < bays; b++) {
          const bx = pos.x + b * bayW;
          if (b > 0) itemHtml += `<line x1="${bx}" y1="${pos.y}" x2="${bx}" y2="${pos.y + eh}" stroke="#CBD5E1" stroke-width="1"/>`;
          itemHtml += `
            <rect x="${bx + bayW / 2 - 10}" y="${centerY - 8}" width="20" height="3" fill="#334155" rx="1"/>
            <rect x="${bx + bayW / 2 - 10}" y="${centerY + 5}" width="20" height="3" fill="#334155" rx="1"/>
            <circle cx="${bx + bayW / 2}" cy="${pos.y + 7}" r="5" fill="#3B82F6" stroke="#1D4ED8" stroke-width="0.8"/>
            <circle cx="${bx + bayW / 2}" cy="${pos.y + eh - 7}" r="5" fill="#3B82F6" stroke="#1D4ED8" stroke-width="0.8"/>
          `;
        }
        itemHtml += `
          <rect x="${centerX - 35}" y="${centerY - 8}" width="70" height="16" fill="rgba(255,255,255,0.9)" rx="3"/>
          <text x="${centerX}" y="${centerY}" font-size="8.5" font-weight="800" fill="#0369A1" text-anchor="middle" dominant-baseline="central">${eq.code} (${eq.name.split(' ')[0]})</text>
        `;
      } else if (c.startsWith("L-DESK")) {
        // L-Shaped Executive Desk
        itemHtml += `
          <path d="M ${pos.x} ${pos.y} L ${pos.x + ew} ${pos.y} L ${pos.x + ew} ${pos.y + eh * 0.45} L ${pos.x + ew * 0.55} ${pos.y + eh * 0.45} L ${pos.x + ew * 0.55} ${pos.y + eh} L ${pos.x} ${pos.y + eh} Z"
                class="main-box furniture-desk-top"/>
          <rect x="${pos.x + 10}" y="${pos.y + 6}" width="20" height="4" fill="#334155" rx="1"/>
          <circle cx="${pos.x + 22}" cy="${pos.y + 24}" r="7" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1"/>
          <text x="${pos.x + ew * 0.6}" y="${pos.y + eh * 0.75}" font-size="8.5" font-weight="800" fill="#1E293B" text-anchor="middle">${eq.code}</text>
        `;
      } else if (c.startsWith("ROUND")) {
        // Round Meeting Table
        const r = Math.min(ew, eh) / 2;
        itemHtml += `
          <circle class="main-box furniture-conf-top" cx="${centerX}" cy="${centerY}" r="${r}"/>
          <circle cx="${centerX}" cy="${centerY}" r="${r * 0.6}" fill="none" stroke="#CBD5E1" stroke-width="0.8"/>
          <circle cx="${centerX}" cy="${centerY - r - 4}" r="5" fill="#3B82F6" stroke="#1D4ED8" stroke-width="0.8"/>
          <circle cx="${centerX}" cy="${centerY + r + 4}" r="5" fill="#3B82F6" stroke="#1D4ED8" stroke-width="0.8"/>
          <circle cx="${centerX - r - 4}" cy="${centerY}" r="5" fill="#3B82F6" stroke="#1D4ED8" stroke-width="0.8"/>
          <circle cx="${centerX + r + 4}" cy="${centerY}" r="5" fill="#3B82F6" stroke="#1D4ED8" stroke-width="0.8"/>
          <text x="${centerX}" y="${centerY}" font-size="9" font-weight="800" fill="#1E293B" text-anchor="middle" dominant-baseline="central">${eq.code}</text>
        `;
      } else if (c.startsWith("SOFA")) {
        // Lounge Sofa
        itemHtml += `
          <rect class="main-box" x="${pos.x}" y="${pos.y}" width="${ew}" height="${eh}" fill="#E2E8F0" stroke="#475569" stroke-width="1.6" rx="6"/>
          <rect x="${pos.x + 4}" y="${pos.y + 4}" width="8" height="${eh - 8}" fill="#CBD5E1" rx="3"/>
          <rect x="${pos.x + ew - 12}" y="${pos.y + 4}" width="8" height="${eh - 8}" fill="#CBD5E1" rx="3"/>
          <rect x="${pos.x + 14}" y="${pos.y + 4}" width="${ew - 28}" height="${eh * 0.35}" fill="#94A3B8" rx="3"/>
          <text x="${centerX}" y="${centerY + 6}" font-size="9" font-weight="800" fill="#334155" text-anchor="middle">${eq.code} 沙發</text>
        `;
      } else if (c.startsWith("FILE") || c.startsWith("SIDE") || c.startsWith("CAB")) {
        // File Cabinet / Lateral Credenza
        itemHtml += `
          <rect class="main-box" x="${pos.x}" y="${pos.y}" width="${ew}" height="${eh}" fill="#F1F5F9" stroke="#64748B" stroke-width="1.5" rx="2"/>
          <line x1="${pos.x + ew / 2}" y1="${pos.y}" x2="${pos.x + ew / 2}" y2="${pos.y + eh}" stroke="#94A3B8" stroke-width="1"/>
          <line x1="${pos.x + 6}" y1="${pos.y + 3}" x2="${pos.x + ew / 2 - 6}" y2="${pos.y + 3}" stroke="#334155" stroke-width="1.5"/>
          <line x1="${pos.x + ew / 2 + 6}" y1="${pos.y + 3}" x2="${pos.x + ew - 6}" y2="${pos.y + 3}" stroke="#334155" stroke-width="1.5"/>
          <text x="${centerX}" y="${centerY}" font-size="8.5" font-weight="800" fill="#475569" text-anchor="middle" dominant-baseline="central">${eq.code}</text>
        `;
      } else if (c.startsWith("PRINTER")) {
        // Multi-function Printer Station
        itemHtml += `
          <rect class="main-box" x="${pos.x}" y="${pos.y}" width="${ew}" height="${eh}" fill="#0F766E" fill-opacity="0.15" stroke="#0F766E" stroke-width="1.8" rx="4"/>
          <rect x="${pos.x + 6}" y="${pos.y + 6}" width="${ew * 0.6}" height="${eh - 12}" fill="#FFFFFF" stroke="#0F766E" stroke-width="1" rx="2"/>
          <rect x="${pos.x + ew * 0.7}" y="${pos.y + 8}" width="${ew * 0.22}" height="${eh * 0.4}" fill="#047857" rx="2"/>
          <text x="${centerX}" y="${centerY}" font-size="8" font-weight="800" fill="#065F46" text-anchor="middle" dominant-baseline="central">事務機</text>
        `;
      } else {
        // Standard Desk
        itemHtml += `
          <rect class="main-box furniture-desk-top" x="${pos.x}" y="${pos.y}" width="${ew}" height="${eh}" rx="3"/>
          <rect x="${centerX - 10}" y="${pos.y + 5}" width="20" height="4" fill="#334155" rx="1"/>
          <circle cx="${centerX}" cy="${pos.y + eh - 6}" r="6" fill="#3B82F6" stroke="#1D4ED8" stroke-width="0.8"/>
          <text x="${centerX}" y="${centerY - 2}" font-size="9" font-weight="800" fill="#334155" text-anchor="middle">${eq.code}</text>
          <text x="${centerX}" y="${centerY + 10}" font-size="7.5" fill="#64748B" text-anchor="middle">${eq.name}</text>
        `;
      }
    } else if (cat === "Sanitary") {
      // Sanitary / WC fixtures
      itemHtml += `
        <rect class="main-box sanitary-fixture-body" x="${pos.x}" y="${pos.y}" width="${ew}" height="${eh}" rx="4"/>
        <ellipse cx="${centerX}" cy="${centerY}" rx="${ew * 0.35}" ry="${eh * 0.35}" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.2"/>
        <text x="${centerX}" y="${centerY}" font-size="8.5" font-weight="800" fill="#0369A1" text-anchor="middle" dominant-baseline="central">${eq.code}</text>
      `;
    } else {
      // Standard Production Machine / Workstation
      itemHtml += `
        <rect class="main-box" x="${pos.x}" y="${pos.y}" width="${ew}" height="${eh}" 
              fill="${color}" fill-opacity="${isSelected ? '0.55' : '0.25'}" 
              stroke="${color}" stroke-width="${isSelected ? '3' : '1.8'}" rx="3"/>
        <line x1="${pos.x}" y1="${pos.y + 4}" x2="${pos.x + ew}" y2="${pos.y + 4}" stroke="${color}" stroke-width="2"/>
      `;

      if (eh > 34) {
        itemHtml += `
          <text x="${centerX}" y="${centerY - 8}" font-size="11" font-weight="800" fill="var(--text-main)" text-anchor="middle" dominant-baseline="central">${eq.code}</text>
          <text x="${centerX}" y="${centerY + 6}" font-size="9" font-weight="600" fill="var(--text-muted)" text-anchor="middle" dominant-baseline="central">${eq.name}</text>
          <text x="${centerX}" y="${centerY + 18}" font-size="8" font-family="'JetBrains Mono', monospace" fill="var(--cad-dim-text)" text-anchor="middle">${eq.width.toFixed(1)}m × ${eq.height.toFixed(1)}m</text>
        `;
      } else if (eh > 18) {
        itemHtml += `
          <text x="${centerX}" y="${centerY - 4}" font-size="9.5" font-weight="800" fill="var(--text-main)" text-anchor="middle" dominant-baseline="central">${eq.code}</text>
          <text x="${centerX}" y="${centerY + 6}" font-size="8" font-weight="600" fill="var(--text-muted)" text-anchor="middle" dominant-baseline="central">${eq.name}</text>
        `;
      } else {
        itemHtml += `<text x="${centerX}" y="${centerY}" font-size="9" font-weight="800" fill="var(--text-main)" text-anchor="middle" dominant-baseline="central">${eq.code}</text>`;
      }
    }

    // Selection dimensions
    if (isSelected) {
      itemHtml += `
        <g class="selection-dims">
          <line x1="${pos.x}" y1="${pos.y - 12}" x2="${pos.x + ew}" y2="${pos.y - 12}" stroke="var(--cad-selection)" stroke-width="1.5" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
          <text x="${centerX}" y="${pos.y - 16}" font-size="10" font-weight="700" fill="var(--cad-selection)" text-anchor="middle">${eq.width.toFixed(2)} m</text>
          <line x1="${pos.x + ew + 12}" y1="${pos.y}" x2="${pos.x + ew + 12}" y2="${pos.y + eh}" stroke="var(--cad-selection)" stroke-width="1.5" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)"/>
          <text x="${pos.x + ew + 18}" y="${centerY}" font-size="10" font-weight="700" fill="var(--cad-selection)" dominant-baseline="central">${eq.height.toFixed(2)} m</text>
        </g>
      `;
    }

    itemHtml += `</g>`;
    return itemHtml;
  }

  // --- Attach Event Listeners to SVG Inner Elements (Called after innerHTML re-render) ---
  function attachSvgClickListeners() {
    // 1. Interactive Item Selection & Double-click Quick Rename
    svgEl.querySelectorAll(".svg-interactive-item").forEach(el => {
      el.addEventListener("click", (e) => {
        if (isDrawingRoute) return;
        e.stopPropagation();
        const id = el.getAttribute("data-id");
        selectItem(id);
      });

      // Double-click to quick rename directly on canvas
      el.addEventListener("dblclick", (e) => {
        if (isDrawingRoute) return;
        e.stopPropagation();
        e.preventDefault();
        const id = el.getAttribute("data-id");
        // Equipment double-clicks are tracked by ID across SVG re-renders.
        if (findItemRecord(id)?.type === "equipment") return;
        selectItem(id);
        openQuickRenameBox(id, e.clientX, e.clientY);
      });
    });

    // 2. Flow Waypoint Right-click (Delete Waypoint) & Selection
    svgEl.querySelectorAll(".flow-waypoint-handle").forEach(handle => {
      handle.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const fid = handle.getAttribute("data-flow-id");
        const pidx = parseInt(handle.getAttribute("data-point-index"), 10);
        const rec = findItemRecord(fid);
        if (rec && rec.item && rec.item.points) {
          if (rec.item.points.length <= 2) {
            alert("動線至少需保留起點與終點 2 個折點。如需刪除整條動線，請點擊右側「刪除物件」或按 Delete 鍵。");
            return;
          }
          rec.item.points.splice(pidx, 1);
          selectedWaypointIndex = -1;
          saveToLocalStorage();
          renderSvg();
          selectItem(fid);
        }
      });

      handle.addEventListener("click", (e) => {
        e.stopPropagation();
        const pidx = parseInt(handle.getAttribute("data-point-index"), 10);
        selectedWaypointIndex = pidx;
        renderSvg();
      });
    });

    // 3. Flow Line Click (Insert New Waypoint into Selected Flow)
    svgEl.querySelectorAll(".svg-flow-group.selected .flow-hit-area").forEach(hitArea => {
      hitArea.addEventListener("click", (e) => {
        if (isDrawingRoute) return;
        e.stopPropagation();
        const group = hitArea.closest(".svg-flow-group");
        if (!group) return;
        const fid = group.getAttribute("data-id");
        const rec = findItemRecord(fid);
        if (!rec || !rec.item || !rec.item.points || rec.item.points.length < 2) return;

        const svgPt = clientToSvgCoords(e.clientX, e.clientY);
        const mPt = svgToMeters(svgPt.x, svgPt.y);
        const snapX = snapValue(mPt.x, currentSnapM);
        const snapY = snapValue(mPt.y, currentSnapM);

        // Find the closest segment to insert the new point
        const pts = rec.item.points;
        let bestIdx = 0;
        let minSegDist = Infinity;
        for (let i = 0; i < pts.length - 1; i++) {
          const p1 = pts[i];
          const p2 = pts[i + 1];
          const dist = distToSegment({ x: snapX, y: snapY }, p1, p2);
          if (dist < minSegDist) {
            minSegDist = dist;
            bestIdx = i + 1;
          }
        }
        pts.splice(bestIdx, 0, { x: snapX, y: snapY });
        selectedWaypointIndex = bestIdx;
        saveToLocalStorage();
        renderSvg();
        selectItem(fid);
      });
    });
  }

  // Distance from point P to line segment AB (in meters)
  function distToSegment(p, v, w) {
    const l2 = (w.x - v.x) ** 2 + (w.y - v.y) ** 2;
    if (l2 === 0) return Math.hypot(p.x - v.x, p.y - v.y);
    let t = ((p.x - v.x) * (w.x - v.x) + (p.y - v.y) * (w.y - v.y)) / l2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(p.x - (v.x + t * (w.x - v.x)), p.y - (v.y + t * (w.y - v.y)));
  }

  // --- Deselect All ---
  function deselectAll() {
    selectedId = null;
    inspectorEmptyState.style.display = "block";
    inspectorContent.style.display = "none";
    selectionBadge.textContent = "未選取";
    selectionBadge.classList.remove("active");
    renderSvg();
  }

  // --- Universal Item Selection & Inspector Update ---
  function selectItem(id) {
    selectedId = id;
    const rec = findItemRecord(id);

    if (!rec) {
      deselectAll();
      return;
    }

    const item = rec.item;

    inspectorEmptyState.style.display = "none";
    inspectorContent.style.display = "flex";

    const cardTitleBlockProps = document.getElementById("cardTitleBlockProps");

    // Configure card visibility based on item type
    if (rec.type === "title_block") {
      selectionBadge.textContent = "📑 工程圖說明欄 (可拖曳)";
      selectionBadge.classList.add("active");

      cardStandardDims.style.display = "none";
      cardStandardCoords.style.display = "none";
      cardFlowProps.style.display = "none";
      cardWallProps.style.display = "none";
      cardClearance.style.display = "none";
      if (cardTitleBlockProps) cardTitleBlockProps.style.display = "block";

      const tb = rec.item;
      const propTbTitle = document.getElementById("propTbTitle");
      const propTbDwgNo = document.getElementById("propTbDwgNo");
      const propTbRev = document.getElementById("propTbRev");
      const propTbDesigner = document.getElementById("propTbDesigner");
      const propTbElevation = document.getElementById("propTbElevation");
      const propTbDate = document.getElementById("propTbDate");
      const propTbStatus = document.getElementById("propTbStatus");
      const propTbSpec = document.getElementById("propTbSpec");

      if (propTbTitle) propTbTitle.value = tb.title || "";
      if (propTbDwgNo) propTbDwgNo.value = tb.dwg_no || "";
      if (propTbRev) propTbRev.value = tb.rev || "";
      if (propTbDesigner) propTbDesigner.value = tb.designer || "";
      if (propTbElevation) propTbElevation.value = tb.elevation || "";
      if (propTbDate) propTbDate.value = tb.date || "";
      if (propTbStatus) propTbStatus.value = tb.status || "";
      if (propTbSpec) propTbSpec.value = tb.spec || "";

      renderSvg();
      return;
    }

    if (cardTitleBlockProps) cardTitleBlockProps.style.display = "none";

    if (rec.type === "wall") {
      selectionBadge.textContent = `🧱 雙線牆 · ${item.id}`;
      selectionBadge.classList.add("active");

      propName.value = item.description || "建築隔間實體牆";
      propCode.value = item.type === "exterior" ? "外牆 (Exterior)" : "隔間牆 (Interior)";
      propZone.value = `${item.floor || '1F'} · 建築隔間雙線牆 (可調整/刪除)`;

      cardStandardDims.style.display = "none";
      cardStandardCoords.style.display = "none";
      cardFlowProps.style.display = "none";
      cardWallProps.style.display = "block";
      cardClearance.style.display = "none";

      syncWallInspector(item);

    } else if (rec.type === "flow") {
      selectionBadge.textContent = `📍 動線 · ${item.name.split(' ')[0]}`;
      selectionBadge.classList.add("active");

      propName.value = item.name;
      propCode.value = item.type.toUpperCase();
      propZone.value = "廠區規劃動線 (可拖曳節點/刪除)";

      cardStandardDims.style.display = "none";
      cardStandardCoords.style.display = "none";
      cardWallProps.style.display = "none";
      cardFlowProps.style.display = "block";
      cardClearance.style.display = "none";

      propFlowType.value = item.type;
      propFlowWidth.value = (item.width_m || 2.0).toFixed(1);
      propFlowArrow.value = item.arrow_direction || "both";
      propFlowWaypoints.textContent = item.points ? item.points.length : 0;
      propFlowTotalLen.textContent = calculatePolylineLength(item.points).toFixed(2);

    } else if (rec.type === "aisle") {
      selectionBadge.textContent = `🟩 走道色塊 · ${item.name}`;
      selectionBadge.classList.add("active");

      propName.value = item.name;
      propCode.value = "AISLE";
      propZone.value = "1F · 主物流通道 (可移動/刪除)";

      cardWallProps.style.display = "none";
      cardFlowProps.style.display = "none";
      cardStandardDims.style.display = "block";
      cardStandardCoords.style.display = "block";
      propRotationGroup.style.display = "none";
      cardClearance.style.display = "none";

      propWidth.value = item.width.toFixed(2);
      propHeight.value = item.height.toFixed(2);
      propX.value = item.x.toFixed(2);
      propY.value = item.y.toFixed(2);
      propArea.textContent = (item.width * item.height).toFixed(2);
      propMm.textContent = `${Math.round(item.width * 1000)} × ${Math.round(item.height * 1000)} mm`;

    } else if (rec.type === "zone") {
      selectionBadge.textContent = `2F 夾層 · ${item.name.split(' ')[0]}`;
      selectionBadge.classList.add("active");

      propName.value = `${item.thai_name} (${item.name})`;
      propCode.value = "MEZZ-2F";
      propZone.value = "二樓倉庫夾層 (EL. +4.40M)";

      cardWallProps.style.display = "none";
      cardFlowProps.style.display = "none";
      cardStandardDims.style.display = "block";
      cardStandardCoords.style.display = "block";
      propRotationGroup.style.display = "none";
      cardClearance.style.display = "none";

      propWidth.value = item.width.toFixed(2);
      propHeight.value = item.height.toFixed(2);
      propX.value = item.x.toFixed(2);
      propY.value = item.y.toFixed(2);
      propArea.textContent = (item.width * item.height).toFixed(2);
      propMm.textContent = `${Math.round(item.width * 1000)} × ${Math.round(item.height * 1000)} mm`;

    } else {
      // Equipment, Column, Furniture, Doors, Windows
      const isCol = item.category === "Column";
      selectionBadge.textContent = `${item.floor || '1F'} · ${item.code}`;
      selectionBadge.classList.add("active");

      propName.value = item.name;
      propCode.value = item.code;
      propZone.value = isCol ? "1F · 結構立柱 (可移動/刪除)" : `${item.floor || '1F'} · ${item.zone || item.category}`;

      cardWallProps.style.display = "none";
      cardFlowProps.style.display = "none";
      cardStandardDims.style.display = "block";
      cardStandardCoords.style.display = "block";
      propRotationGroup.style.display = "block";
      cardClearance.style.display = "block";

      propWidth.value = item.width.toFixed(2);
      propHeight.value = item.height.toFixed(2);
      propX.value = item.x.toFixed(2);
      propY.value = item.y.toFixed(2);
      rotationAngleDisplay.textContent = `${item.rotation || 0}°`;
      propArea.textContent = (item.width * item.height).toFixed(2);
      propMm.textContent = `${Math.round(item.width * 1000)} × ${Math.round(item.height * 1000)} mm`;

      updateClearanceReadouts(item);
    }

    renderSvg();
  }

  function updateClearanceReadouts(eq) {
    if (!eq || typeof eq.x !== 'number') return;
    let minColDist = Infinity;
    (layoutData.columns || []).forEach(col => {
      if (col.id === eq.id) return;
      const d = Math.hypot(eq.x + eq.width / 2 - col.x, eq.y + eq.height / 2 - col.y);
      if (d < minColDist) minColDist = d;
    });

    let minAisleDist = Infinity;
    (layoutData.aisles || []).forEach(a => {
      const d = Math.max(0, Math.min(
        Math.abs(eq.x - (a.x + a.width)),
        Math.abs(a.x - (eq.x + eq.width))
      ));
      if (d < minAisleDist) minAisleDist = d;
    });

    distToCol.textContent = isFinite(minColDist) ? `${minColDist.toFixed(2)} m` : "-- m";
    distToAisle.textContent = isFinite(minAisleDist) ? `${minAisleDist.toFixed(2)} m` : "-- m";
  }

  // --- Universal Deletion ---
  function deleteSelected() {
    if (!selectedId) return;
    const rec = findItemRecord(selectedId);
    if (!rec || !rec.collection) return;
    if (isRecordLayerLocked(rec)) {
      showToast("此圖層已鎖定，請先點擊圖層鎖頭解鎖", "info", 2200);
      return;
    }

    pushHistoryState(`刪除物件 ${rec.item.name || rec.item.code || ''}`);
    const idx = rec.collection.findIndex(item => item.id === selectedId);
    if (idx !== -1) {
      rec.collection.splice(idx, 1);
    }
    deselectAll();
    saveToLocalStorage();
    renderSvg();
    showToast("已刪除所選物件 (可按 Ctrl+Z 復原)", "info", 1800);
  }

  // --- Universal Duplication ---
  function moveTwinEquipment(id, dx, dy) {
    const rec = findItemRecord(id);
    const deltaX = Number(dx);
    const deltaY = Number(dy);
    if (rec?.type !== "equipment" || !Number.isFinite(deltaX) || !Number.isFinite(deltaY)) {
      return { ok: false, reason: "invalid" };
    }
    if (isRecordLayerLocked(rec)) {
      showToast("設備圖層已鎖定，請先解鎖再移動機台", "info", 2200);
      return { ok: false, reason: "locked" };
    }
    const item = rec.item;
    const x = Number(item.x);
    const y = Number(item.y);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return { ok: false, reason: "invalid" };

    pushHistoryState(`2.5D 移動機台 ${item.code || item.name || ""}`);
    item.x = Math.round((x + deltaX) * 1e6) / 1e6;
    item.y = Math.round((y + deltaY) * 1e6) / 1e6;
    selectItem(item.id);
    saveToLocalStorage();
    renderSvg();
    return { ok: true, id: item.id, x: item.x, y: item.y };
  }

  function duplicateTwinEquipment(id) {
    const rec = findItemRecord(id);
    if (rec?.type !== "equipment" || !rec.collection) return { ok: false, reason: "invalid" };
    if (isRecordLayerLocked(rec)) {
      showToast("設備圖層已鎖定，無法複製機台", "info", 2200);
      return { ok: false, reason: "locked" };
    }

    const item = rec.item;
    const cloned = JSON.parse(JSON.stringify(item));
    let suffix = 0;
    do {
      cloned.id = `equipment_${Date.now()}${suffix ? `_${suffix}` : ""}`;
      suffix += 1;
    } while (findItemRecord(cloned.id));
    cloned.photoModelCode ||= item.code;
    cloned.code = `${item.code || item.name || "設備"}-COPY`;
    cloned.x = Math.round((Number(item.x) + 1) * 1e6) / 1e6;
    cloned.y = Math.round((Number(item.y) + 1) * 1e6) / 1e6;

    pushHistoryState(`2.5D 複製機台 ${item.code || item.name || ""}`);
    // Keep the clone in the exact source collection. Some legacy 2F records
    // do not carry item.floor, so inferring the floor from that field is unsafe.
    rec.collection.push(cloned);
    selectItem(cloned.id);
    saveToLocalStorage();
    renderSvg();
    return { ok: true, id: cloned.id, x: cloned.x, y: cloned.y };
  }

  function duplicateSelected() {
    if (!selectedId) return;
    const rec = findItemRecord(selectedId);
    if (!rec) return;
    if (isRecordLayerLocked(rec)) {
      showToast("此圖層已鎖定，無法複製物件", "info", 2200);
      return;
    }

    const item = rec.item;
    const cloned = JSON.parse(JSON.stringify(item));
    cloned.id = `${rec.type}_${Date.now()}`;

    pushHistoryState(`複製物件 ${item.name || item.code || ''}`);

    if (rec.type === "wall") {
      cloned.x1 += 1.5;
      cloned.y1 += 1.5;
      cloned.x2 += 1.5;
      cloned.y2 += 1.5;
      layoutData.walls.push(cloned);
    } else if (rec.type === "flow") {
      cloned.name = `${item.name} (複製)`;
      if (cloned.points) {
        cloned.points = cloned.points.map(p => ({ x: p.x + 1.5, y: p.y + 1.5 }));
      }
      layoutData.flows.push(cloned);
    } else if (rec.type === "aisle") {
      cloned.name = `${item.name} (複製)`;
      cloned.x += 1.5;
      cloned.y += 1.5;
      layoutData.aisles.push(cloned);
    } else if (rec.type === "zone") {
      cloned.name = `${item.name} (副分區)`;
      cloned.x += 2.0;
      cloned.y += 2.0;
      layoutData.mezzanine_2f.zones.push(cloned);
    } else {
      // Equipment / Columns
      if (rec.type === "equipment") cloned.photoModelCode ||= item.code;
      cloned.code = `${item.code}-COPY`;
      cloned.x += 1.0;
      cloned.y += 1.0;
      if (item.category === "Column") {
        layoutData.columns.push(cloned);
      } else if (item.floor === "2F") {
        layoutData.equipment_2f.push(cloned);
      } else {
        layoutData.equipment.push(cloned);
      }
    }

    selectItem(cloned.id);
    saveToLocalStorage();
    renderSvg();
  }

  function nudgeSelectedEquipment(event) {
    const directions={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]};
    const delta=directions[event.key];
    if(!delta || !selectedId || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || isDrawingRoute || isDragging) return false;
    if(event.target?.closest?.('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]') || document.querySelector('dialog[open]'))return false;
    const rec=findItemRecord(selectedId);
    if(rec?.type!=='equipment' || !Number.isFinite(Number(rec.item.x)) || !Number.isFinite(Number(rec.item.y)))return false;
    event.preventDefault();
    if(isRecordLayerLocked(rec)){
      if(!event.repeat)showToast('設備圖層已鎖定，請先解鎖再微調位置','info',2200);
      return true;
    }
    pushHistoryState(`微調物件 ${rec.item.code || rec.item.name || ''} 0.1 m`);
    rec.item.x=Math.round((Number(rec.item.x)+delta[0])*1e6)/1e6;
    rec.item.y=Math.round((Number(rec.item.y)+delta[1])*1e6)/1e6;
    selectItem(selectedId);
    saveToLocalStorage();
    return true;
  }

  function rotateSelected(delta) {
    if (!selectedId) return;
    const rec = findItemRecord(selectedId);
    if (!rec || !rec.item) return;
    if (isRecordLayerLocked(rec)) {
      showToast("此圖層已鎖定，無法旋轉", "info", 2200);
      return;
    }
    const item = rec.item;

    if (rec.type === "wall") {
      pushHistoryState(`旋轉牆面 ${item.id || ''}`);
      if (!setWallAngle(item, getWallAngle(item) + delta)) return;
      syncWallInspector(item);
      saveToLocalStorage();
      renderSvg();
      return;
    }

    if (!['equipment', 'column'].includes(rec.type)) return;

    pushHistoryState(`旋轉物件 ${item.code || item.name || ''}`);
    const storedRotation = Number(item.rotation);
    const currentRotation = Number.isFinite(storedRotation) ? storedRotation : 0;
    item.rotation = ((currentRotation + delta) % 360 + 360) % 360;
    rotationAngleDisplay.textContent = `${item.rotation}°`;
    saveToLocalStorage();
    renderSvg();
  }

  // --- Populate Equipment & Architectural Library ---
  function populateLibrary() {
    const container = document.getElementById("libraryContainer");
    if (!container) return;

    const categories = {};

    // 1. My Custom Equipment Library (if any)
    if (customEquipmentLib && customEquipmentLib.length > 0) {
      categories["⭐ 我的自訂設備庫 (Custom)"] = customEquipmentLib;
    }

    // Standard preset categories
    Object.assign(categories, {
      "🚪 門窗開口 (Doors & Windows)": [
        { code: "DOOR-900", name: "單開門 (900×150mm)", w: 0.9, h: 0.15, cat: "Door", col: "#2563EB" },
        { code: "DOOR-1800", name: "雙開門 (1800×150mm)", w: 1.8, h: 0.15, cat: "Door", col: "#2563EB" },
        { code: "ROLL-4000", name: "工業電動捲門 (4.0×0.35M)", w: 4.0, h: 0.35, cat: "Door", col: "#D97706" },
        { code: "SLIDE-2000", name: "自動感應玻璃門 (2.0×0.2M)", w: 2.0, h: 0.2, cat: "Door", col: "#0284C7" },
        { code: "FIRE-1000", name: "逃生推桿防火門 (1.0×0.15M)", w: 1.0, h: 0.15, cat: "Door", col: "#DC2626" },
        { code: "WIN-1500", name: "標準採光氣密窗 (1.5×0.2M)", w: 1.5, h: 0.2, cat: "Window", col: "#0284C7" },
        { code: "WIN-3000", name: "帶形落地觀景窗 (3.0×0.2M)", w: 3.0, h: 0.2, cat: "Window", col: "#0284C7" }
      ],
      "🪜 垂直動線 (Stairs & Lifts)": [
        { code: "ST-STEEL", name: "鋼構單跑樓梯 (3.5×1.2M)", w: 3.5, h: 1.2, cat: "Stairs", col: "#1E3A8A" },
        { code: "ST-SCISSOR", name: "雙跑樓梯組 (3.5×2.4M)", w: 3.5, h: 2.4, cat: "Stairs", col: "#1E3A8A" },
        { code: "LIFT-HEAVY", name: "重型貨梯 3.2×3.0M (載重3T)", w: 3.2, h: 3.0, cat: "Elevator", col: "#334155" },
        { code: "LIFT-PASS", name: "客梯 2.0×2.0M (8人座)", w: 2.0, h: 2.0, cat: "Elevator", col: "#334155" },
        { code: "RAMP-5M", name: "車輛裝卸緩坡 (5.0×2.5M)", w: 5.0, h: 2.5, cat: "Stairs", col: "#D97706" }
      ],
      "🪑 辦公室傢俱模組 (Office Furniture)": [
        { code: "EXEC-DESK", name: "總裁/主管大辦公桌 (2.2×1.1M)", w: 2.2, h: 1.1, cat: "Furniture", col: "#1E293B" },
        { code: "L-DESK", name: "L型經理辦公桌組 (1.8×1.6M)", w: 1.8, h: 1.6, cat: "Furniture", col: "#334155" },
        { code: "DESK-STD", name: "標準職員辦公桌組 (1.6×0.8M)", w: 1.6, h: 0.8, cat: "Furniture", col: "#475569" },
        { code: "STAFF-4P", name: "4人對向屏風辦公卡座 (2.8×1.4M)", w: 2.8, h: 1.4, cat: "Furniture", col: "#0284C7" },
        { code: "TEAM-6P", name: "6人團隊對向工作島 (4.2×1.4M)", w: 4.2, h: 1.4, cat: "Furniture", col: "#0284C7" },
        { code: "CONF-12P", name: "12人大型實木會議桌 (4.2×1.5M)", w: 4.2, h: 1.5, cat: "Furniture", col: "#1E3A8A" },
        { code: "CONF-8P", name: "8人中型會議長桌 (3.2×1.2M)", w: 3.2, h: 1.2, cat: "Furniture", col: "#1E293B" },
        { code: "ROUND-4P", name: "4人圓形洽談討論桌 (1.5×1.5M)", w: 1.5, h: 1.5, cat: "Furniture", col: "#475569" },
        { code: "FILE-CAB", name: "高載重檔案收納鐵櫃 (1.2×0.45M)", w: 1.2, h: 0.45, cat: "Furniture", col: "#64748B" },
        { code: "SIDE-CAB", name: "矮型側邊資料矮櫃 (1.6×0.5M)", w: 1.6, h: 0.5, cat: "Furniture", col: "#64748B" },
        { code: "PRINTER-STN", name: "多功能事務影印工作站 (1.2×0.8M)", w: 1.2, h: 0.8, cat: "Furniture", col: "#0F766E" },
        { code: "PANTRY-BAR", name: "員工茶水間流理台 (2.0×0.6M)", w: 2.0, h: 0.6, cat: "Furniture", col: "#0D9488" },
        { code: "SOFA-L", name: "接待區L型沙發茶几組 (2.8×2.0M)", w: 2.8, h: 2.0, cat: "Furniture", col: "#475569" },
        { code: "SOFA-2P", name: "休憩區商務雙人沙發 (1.8×0.85M)", w: 1.8, h: 0.85, cat: "Furniture", col: "#475569" },
        { code: "PART-GLASS", name: "辦公隔屏玻璃矮屏風 (2.4×0.15M)", w: 2.4, h: 0.15, cat: "Furniture", col: "#0284C7" }
      ],
      "🚻 衛浴與廠務 (Sanitary & Utility)": [
        { code: "WC-STALLS", name: "洗手間隔間組 (3.0×2.0M)", w: 3.0, h: 2.0, cat: "Sanitary", col: "#0284C7" },
        { code: "SINK-IND", name: "工業洗手台水槽 (1.8×0.6M)", w: 1.8, h: 0.6, cat: "Sanitary", col: "#0284C7" },
        { code: "PANTRY", name: "茶水間流理台 (2.4×0.7M)", w: 2.4, h: 0.7, cat: "Sanitary", col: "#0D9488" },
        { code: "ELEC-PANEL", name: "高低壓主配電盤 (2.0×0.8M)", w: 2.0, h: 0.8, cat: "Utility", col: "#DC2626" },
        { code: "FIRE-HOSE", name: "廠房消防栓箱 (0.8×0.4M)", w: 0.8, h: 0.4, cat: "Utility", col: "#EF4444" }
      ],
      "🧱 結構構件與牆體 (Columns & Walls)": [
        { code: "WALL-SINGLE", name: "單面實體隔間雙線牆 (5.0×0.3M)", w: 5.0, h: 0.3, cat: "WallItem", col: "#475569" },
        { code: "COL-500", name: "標準混凝土柱 (500×500)", w: 0.5, h: 0.5, cat: "Column", col: "#334155" },
        { code: "COL-600", name: "重載鋼構柱 (600×600)", w: 0.6, h: 0.6, cat: "Column", col: "#1E293B" }
      ],
      "⚙️ 貼合與原料加工 (ADH Line)": [
        { code: "M1-1", name: "ADH 1 (貼合機主機 M1-1)", w: 30.25, h: 4.0, cat: "ADH", col: "#2B6CB0" },
        { code: "M2-1", name: "ADH 2 (貼合機主機 M2-1)", w: 31.3, h: 4.3, cat: "ADH", col: "#2B6CB0" },
        { code: "N1-1", name: "DC (集塵設備/DC)", w: 1.35, h: 3.74, cat: "ADH", col: "#4A90E2" },
        { code: "F1-1", name: "Foam (發泡原料存放區)", w: 15.0, h: 3.8, cat: "Material", col: "#319795" },
        { code: "A1-1", name: "EVA 1 (EVA 生產線 A1-1)", w: 13.6, h: 3.7, cat: "EVA", col: "#2C7A7B" }
      ],
      "✂️ 裁切與成型精加工 (Cutting)": [
        { code: "T Cut 1", name: "T Cut 1 (裁切機 1)", w: 4.5, h: 2.7, cat: "Cutting", col: "#F5A623" },
        { code: "T Cut 2", name: "T Cut 2 (裁切機 2)", w: 4.5, h: 2.7, cat: "Cutting", col: "#F5A623" },
        { code: "C1-1", name: "PF 1 精密切斷機", w: 20.23, h: 4.2, cat: "Cutting", col: "#D69E2E" },
        { code: "C1-2", name: "PF 2 精密切斷機", w: 6.75, h: 4.2, cat: "Cutting", col: "#D69E2E" },
        { code: "J1-1", name: "V Cut 2 (V型裁斷機)", w: 4.5, h: 4.6, cat: "Cutting", col: "#F5A623" },
        { code: "J1-3", name: "V Cut 3 (V型裁斷機)", w: 4.5, h: 4.5, cat: "Cutting", col: "#F5A623" },
        { code: "L4-1", name: "Die Cut 模切機", w: 4.2, h: 4.0, cat: "Cutting", col: "#ECC94B" }
      ],
      "📦 檢驗、倉儲與自動化": [
        { code: "B1-1", name: "QC 1 品檢桌", w: 2.5, h: 5.2, cat: "QC", col: "#63B3ED" },
        { code: "G2-1", name: "AF 1 自動化設備", w: 2.4, h: 5.5, cat: "Automation", col: "#4A90E2" },
        { code: "RACK-HV", name: "三層重型倉儲貨架 (4.0×1.5M)", w: 4.0, h: 1.5, cat: "Storage", col: "#1E3A8A" },
        { code: "PL", name: "標準暫存棧板排", w: 10.0, h: 3.0, cat: "Storage", col: "#2F855A" }
      ]
    });

    let html = "";
    for (const [groupTitle, items] of Object.entries(categories)) {
      html += `
        <div class="lib-group">
          <div class="lib-group-title">${groupTitle}</div>
          <div class="lib-item-grid">
      `;
      items.forEach(item => {
        html += `
          <div class="lib-item" data-code="${item.code}" data-name="${item.name}" data-w="${item.w}" data-h="${item.h}" data-cat="${item.cat}" data-col="${item.col}">
            <div class="lib-item-info">
              <span class="lib-item-name">${item.name}</span>
              <span class="lib-item-dim">${item.w}m × ${item.h}m</span>
            </div>
            <div class="lib-item-actions">
              <span class="lib-badge" style="border-color: ${item.col}; color: ${item.col}">${item.code}</span>
              <button type="button" class="lib-item-add-btn" title="立即放置到圖面中央" aria-label="放置 ${item.name}">＋</button>
              ${item.isCustom ? `<button type="button" class="lib-item-custom-delete" data-del-code="${item.code}" title="從自訂庫移除">×</button>` : ''}
            </div>
          </div>
        `;
      });
      html += `</div></div>`;
    }
    container.innerHTML = html;

    // Custom item deletion handler
    container.querySelectorAll(".lib-item-custom-delete").forEach(delBtn => {
      delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const codeToDel = delBtn.getAttribute("data-del-code");
        if (confirm(`確定要將自訂設備 [${codeToDel}] 從設備庫中移除嗎？`)) {
          customEquipmentLib = customEquipmentLib.filter(c => c.code !== codeToDel);
          saveCustomLibToStorage();
          populateLibrary();
        }
      });
    });

    container.querySelectorAll(".lib-item").forEach(itemEl => {
      itemEl.addEventListener("click", () => {
        const code = itemEl.getAttribute("data-code");
        const name = itemEl.getAttribute("data-name");
        const w = parseFloat(itemEl.getAttribute("data-w"));
        const h = parseFloat(itemEl.getAttribute("data-h"));
        const cat = itemEl.getAttribute("data-cat");
        const col = itemEl.getAttribute("data-col");

        const centerSvg = {
          x: viewBox.x + viewBox.width / 2,
          y: viewBox.y + viewBox.height / 2
        };
        const centerM = svgToMeters(centerSvg.x, centerSvg.y);
        const snappedX = snapValue(centerM.x - w / 2, currentSnapM);
        const snappedY = snapValue(centerM.y - h / 2, currentSnapM);

        if (cat === "WallItem") {
          addNewWall();
          return;
        }

        const targetFloor = currentFloor === "2F" ? "2F" : "1F";
        const newObj = {
          id: `${cat.toLowerCase()}_${Date.now()}`,
          code: code,
          name: name,
          zone: cat,
          floor: targetFloor,
          x: Math.max(0, snappedX),
          y: Math.max(0, snappedY),
          width: w,
          height: h,
          rotation: 0,
          color: col,
          category: cat
        };

        pushHistoryState(`放置 ${name}`);

        if (cat === "Column") {
          if (!layoutData.columns) layoutData.columns = [];
          layoutData.columns.push(newObj);
        } else if (targetFloor === "2F") {
          if (!layoutData.equipment_2f) layoutData.equipment_2f = [];
          layoutData.equipment_2f.push(newObj);
        } else {
          if (!layoutData.equipment) layoutData.equipment = [];
          layoutData.equipment.push(newObj);
        }

        selectItem(newObj.id);
        saveToLocalStorage();
        renderSvg();
        showToast(`✔ 已將 [${name}] 放置於圖面中央！可在圖面上拖曳擺位`, "success");
      });
    });

    document.getElementById("libSearch").addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      container.querySelectorAll(".lib-item").forEach(el => {
        const txt = el.textContent.toLowerCase();
        el.style.display = txt.includes(q) ? "flex" : "none";
      });
    });
  }

  // --- Circulation Flow Tool Handling ---
  // --- Flow Route Drawing Controls ---
  function startDrawingRoute() {
    isDrawingRoute = true;
    activeRoutePoints = [];
    deselectAll();

    if (btnDrawRoute) {
      btnDrawRoute.classList.add("drawing-mode");
      btnDrawRoute.innerHTML = `<span class="btn-icon">🛑</span> 繪製中...`;
    }

    const routeBar = document.getElementById("routeDrawingBar");
    if (routeBar) routeBar.style.display = "flex";
    const countEl = document.getElementById("routePointCount");
    if (countEl) countEl.textContent = "0";

    viewportEl.style.cursor = "crosshair";
    renderSvg();
  }

  function cancelDrawingRoute() {
    isDrawingRoute = false;
    activeRoutePoints = [];

    if (btnDrawRoute) {
      btnDrawRoute.classList.remove("drawing-mode");
      btnDrawRoute.innerHTML = `<span class="btn-icon">📍</span> 繪製動線`;
    }

    const routeBar = document.getElementById("routeDrawingBar");
    if (routeBar) routeBar.style.display = "none";

    viewportEl.style.cursor = "default";
    renderSvg();
  }

  function toggleDrawingRoute() {
    if (isDrawingRoute) {
      cancelDrawingRoute();
    } else {
      startDrawingRoute();
    }
  }

  function undoRoutePoint() {
    if (activeRoutePoints.length > 0) {
      activeRoutePoints.pop();
      const countEl = document.getElementById("routePointCount");
      if (countEl) countEl.textContent = activeRoutePoints.length;
      renderSvg();
    }
  }

  function finishDrawingRoute() {
    if (activeRoutePoints.length >= 2) {
      const typeSelect = document.getElementById("drawRouteTypeSelect");
      const fType = typeSelect ? typeSelect.value : "forklift";
      const fColor = fType === "forklift" ? "#F59E0B" :
                     fType === "pedestrian" ? "#10B981" :
                     fType === "process" ? "#3B82F6" : "#EF4444";
      const fWidth = fType === "forklift" ? 3.0 :
                     fType === "pedestrian" ? 1.5 : 2.0;
      const typeName = fType === "forklift" ? "叉車主動線" :
                       fType === "pedestrian" ? "人行安全動線" :
                       fType === "process" ? "製程物流動線" : "消防逃生動線";

      if (!layoutData.flows) layoutData.flows = [];
      const newFlow = {
        id: `flow_${Date.now()}`,
        name: `${typeName} ${layoutData.flows.length + 1}`,
        type: fType,
        points: JSON.parse(JSON.stringify(activeRoutePoints)),
        width_m: fWidth,
        color: fColor,
        dash: "8,4",
        arrow_direction: "both"
      };
      layoutData.flows.push(newFlow);
      cancelDrawingRoute();
      saveToLocalStorage();
      selectItem(newFlow.id);
      renderSvg();
    } else {
      alert("動線至少需在圖面上點選 2 個折點才能完成。如欲退出請點擊取消。");
    }
  }

  // --- Add Aisle Zone Function ---
  function addNewAisle() {
    const centerSvg = {
      x: viewBox.x + viewBox.width / 2,
      y: viewBox.y + viewBox.height / 2
    };
    const centerM = svgToMeters(centerSvg.x, centerSvg.y);
    const snapX = snapValue(centerM.x - 4.0, currentSnapM);
    const snapY = snapValue(centerM.y - 1.5, currentSnapM);

    if (!layoutData.aisles) layoutData.aisles = [];
    const newAisle = {
      id: `aisle_${Date.now()}`,
      name: `物流通道 ${layoutData.aisles.length + 1}`,
      x: Math.max(0, snapX),
      y: Math.max(0, snapY),
      width: 8.0,
      height: 3.0
    };

    layoutData.aisles.push(newAisle);
    saveToLocalStorage();
    selectItem(newAisle.id);
    renderSvg();
  }


  // --- Quick Rename Box Controller (Double-click on Canvas) ---
  let activeRenameId = null;
  let equipmentPress = null;
  let lastEquipmentClick = null;
  const equipmentClickSlop = 5;

  function beginEquipmentTextGesture(id, e) {
    const previous = lastEquipmentClick;
    lastEquipmentClick = null;
    if (previous && previous.id === id && previous.floor === currentFloor &&
        Date.now() - previous.time <= 450 &&
        Math.hypot(e.clientX - previous.x, e.clientY - previous.y) <= equipmentClickSlop) {
      equipmentPress = null;
      selectItem(id);
      openQuickRenameBox(id, e.clientX, e.clientY);
      return true;
    }
    equipmentPress = {id, floor: currentFloor, x: e.clientX, y: e.clientY};
    return false;
  }

  function finishEquipmentTextGesture(e) {
    if (!equipmentPress) return;
    const press = equipmentPress;
    lastEquipmentClick = !dragHasMoved && e.button === 0 && press.floor === currentFloor &&
      Math.hypot(e.clientX - press.x, e.clientY - press.y) <= equipmentClickSlop
      ? {...press, time: Date.now()} : null;
    equipmentPress = null;
  }

  function preservePhotoModelReference(item) {
    const models = window.ChinChunModels;
    if (!item.photoModelCode && models?.matches(item)) {
      item.photoModelCode = models.referenceCode(item);
    }
  }

  function openQuickRenameBox(id, clientX, clientY) {
    const rec = findItemRecord(id);
    if (!rec || isRecordLayerLocked(rec)) return;
    activeRenameId = id;

    const box = document.getElementById("quickRenameBox");
    const titleEl = document.getElementById("quickRenameTitle");
    const nameInp = document.getElementById("quickRenameName");
    const codeInp = document.getElementById("quickRenameCode");
    const codeGroup = document.getElementById("quickRenameCodeGroup");

    const item = rec.item;
    titleEl.textContent = `✏️ 編輯名稱 (${item.code || rec.type.toUpperCase()})`;
    nameInp.value = item.name || item.description || "";
    
    if (item.code !== undefined) {
      codeGroup.style.display = "flex";
      codeInp.value = item.code || "";
    } else {
      codeGroup.style.display = "none";
    }

    // Measure the actual popover, keeping both fields and buttons in view.
    box.style.display = "flex";
    const boxRect = box.getBoundingClientRect();
    const vpRect = viewportEl.getBoundingClientRect();
    let left = clientX - vpRect.left + 15;
    let top = clientY - vpRect.top + 15;
    if (left + boxRect.width > vpRect.width) left = vpRect.width - boxRect.width - 10;
    if (top + boxRect.height > vpRect.height) top = vpRect.height - boxRect.height - 10;
    left = Math.max(10, left);
    top = Math.max(10, top);

    box.style.left = `${left}px`;
    box.style.top = `${top}px`;
    box.style.display = "flex";

    const focusInput = item.code !== undefined ? codeInp : nameInp;
    focusInput.focus();
    focusInput.select();
  }

  function closeQuickRenameBox() {
    activeRenameId = null;
    const box = document.getElementById("quickRenameBox");
    if (box) box.style.display = "none";
  }

  function saveQuickRename() {
    if (!activeRenameId) return;
    const rec = findItemRecord(activeRenameId);
    if (!rec || isRecordLayerLocked(rec)) { closeQuickRenameBox(); return; }

    const nameInp = document.getElementById("quickRenameName");
    const codeInp = document.getElementById("quickRenameCode");
    const newName = nameInp.value.trim();
    const newCode = codeInp.value.trim();

    const nameField = rec.type === "wall" ? "description" : "name";
    const nameChanged = Boolean(newName && newName !== rec.item[nameField]);
    const codeChanged = Boolean(newCode && rec.item.code !== undefined && newCode !== rec.item.code);
    if (!nameChanged && !codeChanged) { closeQuickRenameBox(); return; }
    pushHistoryState("編輯設備文字");
    if (codeChanged) preservePhotoModelReference(rec.item);
    if (rec.type === "wall") {
      rec.item.description = newName || rec.item.description;
    } else {
      if (newName) rec.item.name = newName;
      if (newCode && rec.item.code !== undefined) rec.item.code = newCode;
    }

    closeQuickRenameBox();
    saveToLocalStorage();
    selectItem(rec.item.id);
    renderSvg();
  }

  // --- Add Custom Equipment Modal Controller ---
  function openAddEquipmentModal() {
    const modal = document.getElementById("addEquipmentModal");
    if (!modal) return;
    modal.style.display = "flex";

    // Auto-generate code
    const nameInp = document.getElementById("newEqName");
    const codeInp = document.getElementById("newEqCode");
    nameInp.value = "";
    codeInp.value = `M${(layoutData.equipment ? layoutData.equipment.length : 0) + 1}-1`;
    document.getElementById("newEqWidth").value = "4.0";
    document.getElementById("newEqHeight").value = "2.0";
    updateModalStats();
    nameInp.focus();
  }

  function closeAddEquipmentModal() {
    const modal = document.getElementById("addEquipmentModal");
    if (modal) modal.style.display = "none";
  }

  function updateModalStats() {
    const w = Math.max(0.2, parseFloat(document.getElementById("newEqWidth").value) || 1.0);
    const h = Math.max(0.2, parseFloat(document.getElementById("newEqHeight").value) || 1.0);
    const areaEl = document.getElementById("newEqArea");
    const mmEl = document.getElementById("newEqMm");
    if (areaEl) areaEl.textContent = (w * h).toFixed(2);
    if (mmEl) mmEl.textContent = `${Math.round(w * 1000)} × ${Math.round(h * 1000)} mm`;
  }
  // --- Add New Wall Function ---
  function addNewWall() {
    if (isLayerLocked("walls")) {
      showToast("牆面圖層已鎖定，請先解鎖牆面圖層再新增", "info", 2400);
      return;
    }
    const centerSvg = {
      x: viewBox.x + viewBox.width / 2,
      y: viewBox.y + viewBox.height / 2
    };
    const centerM = svgToMeters(centerSvg.x, centerSvg.y);
    const snapX = snapValue(centerM.x, currentSnapM);
    const snapY = snapValue(centerM.y, currentSnapM);

    const newWall = {
      id: `wall_${Date.now()}`,
      x1: snapX - 2.5,
      y1: snapY,
      x2: snapX + 2.5,
      y2: snapY,
      thickness: 0.3,
      type: "interior",
      floor: currentFloor === "OVERLAY" ? "1F" : currentFloor,
      name: "單面實體隔間牆",
      description: "新建單面實體雙線牆 (可端點拉伸與自動磁吸)"
    };

    if (!layoutData.walls) layoutData.walls = [];
    // A newly created wall must not disappear into a hidden wall layer.
    if (!layerState.walls) {
      layerState.walls = true;
      const toggle=document.getElementById("toggleWalls");
      if (toggle) {
        toggle.checked=true;
        toggle.closest("label")?.classList.add("active");
      }
    }
    pushHistoryState("新增單面牆體");
    layoutData.walls.push(newWall);
    saveToLocalStorage();
    selectItem(newWall.id);
    renderSvg();
    showToast("已新增單面隔間雙線牆！可自由拖曳端點與長度，靠近其他牆體自動磁吸", "success", 3000);
  }

  // --- Zoom & Pan Helper Functions ---
  function updateViewBox() {
    svgEl.setAttribute("viewBox", `${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`);
    const zoomResetBtn = document.getElementById("zoomResetBtn");
    if (zoomResetBtn) {
      const zoomPct = Math.round((SVG_WIDTH / viewBox.width) * 100);
      zoomResetBtn.textContent = `${zoomPct}%`;
      zoomResetBtn.title = `當前縮放 ${zoomPct}% · 點擊或單按 Control 鍵恢復 100% 置中`;
    }
    refreshAnnotationVisibility();
  }

  function resetToCenter100() {
    viewBox = { x: 0, y: 0, width: SVG_WIDTH, height: SVG_HEIGHT };
    updateViewBox();
  }

  function fitDrawingBounds(bounds, width, height, padding = 12) {
    const scale = Math.min(Math.max(1, width - padding * 2) / bounds.width,
      Math.max(1, height - padding * 2) / bounds.height);
    const fittedWidth = width / scale, fittedHeight = height / scale;
    return { x: bounds.x + (bounds.width - fittedWidth) / 2,
      y: bounds.y + (bounds.height - fittedHeight) / 2,
      width: fittedWidth, height: fittedHeight };
  }

  function fitToScreen() {
    const vpW = viewportEl.clientWidth;
    const vpH = viewportEl.clientHeight;
    if (vpW === 0 || vpH === 0) return;

    const aspectVp = vpW / vpH;

    // Fit the working drawing on desktop and phone, excluding decorative site
    // margins. Keep a small screen-space inset and preserve the explicit wide view.
    if (currentFloor !== "2F" && siteViewMode !== "max") {
      const groups = svgEl.querySelectorAll("#layerEquipment, #layerWalls, #layerGrid, #layerAisles, #layerDimensions, #layerTitleBlock, #layer2FMezzanine, #layerHandrails, #layerVerticalCirculation, #layerFlows");
      const rects = Array.from(groups, group => group.getBoundingClientRect()).filter(rect => rect.width > 0 && rect.height > 0);
      const matrix = svgEl.getScreenCTM();
      if (rects.length && matrix) {
        const inverse = matrix.inverse();
        const first = new DOMPoint(Math.min(...rects.map(r => r.left)), Math.min(...rects.map(r => r.top))).matrixTransform(inverse);
        const last = new DOMPoint(Math.max(...rects.map(r => r.right)), Math.max(...rects.map(r => r.bottom))).matrixTransform(inverse);
        // Keep the drawing clear of the floating bottom status bar.
        const usableH = Math.max(1, vpH - 36);
        const fitted = fitDrawingBounds({ x: first.x, y: first.y, width: last.x - first.x, height: last.y - first.y }, vpW, usableH);
        Object.assign(viewBox, fitted, { height: fitted.height * vpH / usableH });
        updateViewBox();
        return;
      }
    }

    if (currentFloor === "2F") {
      const targetW = 40.0 * SCALE + OFFSET_X;
      const targetH = 34.0 * SCALE + OFFSET_Y;
      const aspectTarget = targetW / targetH;

      if (aspectVp > aspectTarget) {
        viewBox.height = targetH * 1.15;
        viewBox.width = viewBox.height * aspectVp;
      } else {
        viewBox.width = targetW * 1.15;
        viewBox.height = viewBox.width / aspectVp;
      }
      viewBox.x = 20;
      viewBox.y = 20;

    } else {
      let targetW, targetH;
      if (siteViewMode === "indoor") {
        targetW = TOTAL_W_M * SCALE + OFFSET_X + 160;
        targetH = TOTAL_H_M * SCALE + OFFSET_Y + 120;
      } else {
        const marginX = siteViewMode === "max" ? 30.0 : SITE_MARGIN_X_M;
        const marginY = siteViewMode === "max" ? 25.0 : SITE_MARGIN_Y_M;
        targetW = (TOTAL_W_M + marginX * 2) * SCALE + OFFSET_X + 200;
        targetH = (TOTAL_H_M + marginY * 2) * SCALE + OFFSET_Y + 160;
      }
      const aspectTarget = targetW / targetH;

      if (aspectVp > aspectTarget) {
        viewBox.height = targetH;
        viewBox.width = targetH * aspectVp;
        viewBox.x = (targetW - viewBox.width) / 2;
        viewBox.y = 0;
      } else {
        viewBox.width = targetW;
        viewBox.height = targetW / aspectVp;
        viewBox.x = 0;
        viewBox.y = (targetH - viewBox.height) / 2;
      }
    }
    updateViewBox();
  }

  // On-demand right dropdowns share the same controls on desktop and mobile.
  function bindMobileWorkspace() {
    const libraryPanel = document.getElementById("mobileLibraryPanel");
    const libraryBtn = document.getElementById("mobileLibraryBtn");
    const canvasBtn = document.getElementById("mobileCanvasBtn");
    const inspectorBtn = document.getElementById("mobileInspectorBtn");
    const scrim = document.getElementById("mobilePanelScrim");
    const layers = document.getElementById("layerSidebar");
    const menus = Array.from(document.querySelectorAll(".workspace-menu"));
    const mobileMedia = window.matchMedia("(max-width: 900px)");

    if (!libraryPanel || !libraryBtn || !canvasBtn || !inspectorBtn || !scrim) return;

    const setMobilePanel = (panelName = null) => {
      const libraryOpen = panelName === "library";
      const inspectorOpen = panelName === "inspector";

      libraryPanel.classList.toggle("is-open", libraryOpen);
      inspectorPanel.classList.toggle("is-open", inspectorOpen);
      libraryPanel.inert = !libraryOpen;
      inspectorPanel.inert = !inspectorOpen;
      scrim.classList.toggle("is-open", libraryOpen || inspectorOpen);
      scrim.setAttribute("aria-hidden", String(!(libraryOpen || inspectorOpen)));
      libraryBtn.classList.toggle("active", libraryOpen);
      inspectorBtn.classList.toggle("active", inspectorOpen);
      canvasBtn.classList.toggle("active", !libraryOpen && !inspectorOpen);
      libraryBtn.setAttribute("aria-expanded", String(libraryOpen));
      inspectorBtn.setAttribute("aria-expanded", String(inspectorOpen));
      if (libraryOpen || inspectorOpen) menus.forEach(menu => { menu.open = false; });
    };

    setMobilePanel(null);
    if (layers) {
      layers.open = !mobileMedia.matches;
      layers.addEventListener("toggle", () => requestAnimationFrame(() => {
        if (!mobileMedia.matches) fitToScreen();
      }));
      mobileMedia.addEventListener("change", () => {
        layers.open = !mobileMedia.matches;
        setMobilePanel(null);
      });
    }
    menus.forEach(menu => menu.addEventListener("toggle", () => {
      if (!menu.open) return;
      setMobilePanel(null);
      menus.forEach(other => { if (other !== menu) other.open = false; });
    }));
    document.addEventListener("click", event => {
      menus.forEach(menu => { if (!menu.contains(event.target)) menu.open = false; });
    });
    document.querySelectorAll("[data-close-workspace]").forEach(button => {
      button.addEventListener("click", () => {
        const wasLibrary = libraryPanel.classList.contains("is-open");
        setMobilePanel(null);
        (wasLibrary ? libraryBtn : inspectorBtn).focus();
      });
    });
    libraryPanel.addEventListener("click", event => {
      if (event.target.closest(".lib-item") && !event.target.closest(".lib-item-custom-delete")) {
        setMobilePanel(null);
        libraryBtn.focus();
      }
    });

    libraryBtn.addEventListener("click", () => {
      setMobilePanel(libraryPanel.classList.contains("is-open") ? null : "library");
    });

    inspectorBtn.addEventListener("click", () => {
      setMobilePanel(inspectorPanel.classList.contains("is-open") ? null : "inspector");
    });

    canvasBtn.addEventListener("click", () => {
      setMobilePanel(null);
      requestAnimationFrame(fitToScreen);
    });

    scrim.addEventListener("click", () => setMobilePanel(null));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const trigger = libraryPanel.classList.contains("is-open") ? libraryBtn
          : inspectorPanel.classList.contains("is-open") ? inspectorBtn : null;
        setMobilePanel(null);
        menus.forEach(menu => {
          if (menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
        });
        if (trigger) trigger.focus();
      }
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth > 900) setMobilePanel(null);
        fitToScreen();
      }, 120);
    });
  }


  // --- Dynamic Floor Management Controller ---
  function renderFloorSelector() {
    const selector = document.getElementById("floorSelector");
    if (!selector) return;

    let html = "";
    (layoutData.floors || []).forEach(f => {
      const isActive = currentFloor === f.id;
      const isOverlay = f.id === "OVERLAY";
      const pillClass = isOverlay ? "pill-overlay" : (f.id === "2F" ? "pill-2f" : "");

      html += `
        <button class="floor-btn ${isActive ? 'active' : ''}" data-floor="${f.id}" id="btnFloor_${f.id}" title="${f.desc || ''}">
          <span class="floor-pill ${pillClass}">${f.id}</span>
          <span class="floor-name">${f.name}</span>
          <span class="floor-elev">${f.elev}</span>
        </button>
      `;
    });

    selector.innerHTML = html;

    // Attach click listeners to floor buttons
    selector.querySelectorAll(".floor-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-floor");
        switchFloor(target);
      });
    });

    // Also populate modal floor dropdown
    const modalFloorSelect = document.getElementById("newEqFloor");
    if (modalFloorSelect) {
      let fOpts = "";
      (layoutData.floors || []).forEach(f => {
        if (f.id !== "OVERLAY") {
          fOpts += `<option value="${f.id}" ${f.id === currentFloor ? 'selected' : ''}>${f.id} ${f.name} (${f.elev})</option>`;
        }
      });
      modalFloorSelect.innerHTML = fOpts;
    }
  }

  function openFloorManageModal() {
    const modal = document.getElementById("floorManageModal");
    if (!modal) return;
    document.getElementById("newFloorCode").value = `3F`;
    document.getElementById("newFloorName").value = "研發與辦公中心";
    document.getElementById("newFloorElevation").value = "EL. +8.20M";
    document.getElementById("newFloorDesc").value = "新建研發大樓分層";
    modal.style.display = "flex";
  }

  function closeFloorManageModal() {
    const modal = document.getElementById("floorManageModal");
    if (modal) modal.style.display = "none";
  }

  function submitFloorModal(e) {
    e.preventDefault();
    const code = document.getElementById("newFloorCode").value.trim().toUpperCase();
    const name = document.getElementById("newFloorName").value.trim();
    const elev = document.getElementById("newFloorElevation").value.trim();
    const desc = document.getElementById("newFloorDesc").value.trim();

    if (!code || !name) {
      alert("請輸入樓層代號與名稱！");
      return;
    }

    const existing = (layoutData.floors || []).find(f => f.id === code);
    if (existing) {
      alert(`樓層代號 [${code}] 已存在！`);
      return;
    }

    if (!layoutData.floors) layoutData.floors = [];
    layoutData.floors.push({ id: code, name, elev, desc });

    closeFloorManageModal();
    saveToLocalStorage();
    renderFloorSelector();
    switchFloor(code);
    showToast(`✔ 成功建立樓層 [${code} ${name}] 並切換！`, "success");
  }

  // --- Floor Switching Controller ---
  function switchFloor(targetFloor) {
    currentFloor = targetFloor;

    const selector = document.getElementById("floorSelector");
    if (selector) {
      selector.querySelectorAll(".floor-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-floor") === targetFloor);
      });
    }

    if (targetFloor === "1F") {
      floorIndicatorEl.textContent = "1F 主廠房 (EL.+0.60M)";
      floorIndicatorEl.style.color = "#2563EB";
      gridBayInfoEl.textContent = "5.00 m 柱距 · 立柱與牆體自由編輯/移動/刪除";
      mezzanineStatsEl.innerHTML = "廠房總跨度: <strong>100.0 M × 40.0 M</strong>";
    } else if (targetFloor === "2F") {
      floorIndicatorEl.textContent = "2F 倉庫夾層 (EL.+4.40M)";
      floorIndicatorEl.style.color = "#4F46E5";
      gridBayInfoEl.textContent = "1~8 軸 5.00m · A~G 軸 4.75m 柱距";
      mezzanineStatsEl.innerHTML = "2F夾層面積: <strong style='color:#16A34A'>380.0 m²</strong> (Zone A/B/既有)";
    } else {
      floorIndicatorEl.textContent = "1F+2F 雙層透視疊加";
      floorIndicatorEl.style.color = "#D97706";
      gridBayInfoEl.textContent = "雙層結構與動線對齊基準";
      mezzanineStatsEl.innerHTML = "夾層投影面積: <strong>380.0 m²</strong>";
    }

    deselectAll();
    fitToScreen();
    renderSvg();
  }

  // Windows mouse wheels usually report vertical movement only. When the CAD
  // ribbon overflows, translate that movement into horizontal scrolling while
  // preserving native Magic Mouse and trackpad horizontal gestures.
  function bindHorizontalWheelScroll(element) {
    if (!element || element.dataset.horizontalWheelBound === "true") return;
    element.dataset.horizontalWheelBound = "true";

    element.addEventListener("wheel", (event) => {
      if (element.scrollWidth <= element.clientWidth + 1) return;
      if (event.ctrlKey || event.metaKey) return;
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;

      const atStart = element.scrollLeft <= 0;
      const atEnd = element.scrollLeft + element.clientWidth >= element.scrollWidth - 1;
      if ((event.deltaY < 0 && atStart) || (event.deltaY > 0 && atEnd)) return;

      const unit = event.deltaMode === 1
        ? 24
        : event.deltaMode === 2
          ? element.clientWidth
          : 1;
      event.preventDefault();
      element.scrollLeft += event.deltaY * unit;
    }, { passive: false });
  }

  // --- Event Bindings ---
  function bindEvents() {
    window.ChinChunTwin?.connect({
      edit(id, floor) {
        if (floor !== currentFloor) switchFloor(floor);
        selectItem(id);
        renderSvg();
      },
      move(id, floor, dx, dy) {
        if (floor !== currentFloor) switchFloor(floor);
        return moveTwinEquipment(id, dx, dy);
      },
      duplicate(id, floor) {
        if (floor !== currentFloor) switchFloor(floor);
        return duplicateTwinEquipment(id);
      }
    });
    bindMobileWorkspace();
    bindHorizontalWheelScroll(document.querySelector(".cad-ribbon-bar"));

    if (btnFloor1F) btnFloor1F.addEventListener("click", () => switchFloor("1F"));
    if (btnFloor2F) btnFloor2F.addEventListener("click", () => switchFloor("2F"));
    if (btnFloorOverlay) btnFloorOverlay.addEventListener("click", () => switchFloor("OVERLAY"));

    if (btnDrawRoute) btnDrawRoute.addEventListener("click", toggleDrawingRoute);
    if (btnAddWall) btnAddWall.addEventListener("click", addNewWall);
    document.getElementById('btnApplyA3')?.addEventListener('click',applyA3Building);

    // Site View Mode Switcher
    const siteViewSelect = document.getElementById("siteViewSelect");
    if (siteViewSelect) {
      siteViewSelect.addEventListener("change", (e) => {
        siteViewMode = e.target.value;
        fitToScreen();
        renderSvg();
        showToast(`已切換至：${e.target.options[e.target.selectedIndex].text}`, "info");
      });
    }

    // Floor Modal Triggers
    const btnAddFloorModalBtn = document.getElementById("btnAddFloorModalBtn");
    if (btnAddFloorModalBtn) btnAddFloorModalBtn.addEventListener("click", openFloorManageModal);

    const closeFloorModalBtn = document.getElementById("closeFloorModalBtn");
    if (closeFloorModalBtn) closeFloorModalBtn.addEventListener("click", closeFloorManageModal);

    const cancelFloorModalBtn = document.getElementById("cancelFloorModalBtn");
    if (cancelFloorModalBtn) cancelFloorModalBtn.addEventListener("click", closeFloorManageModal);

    const addFloorForm = document.getElementById("addFloorForm");
    if (addFloorForm) addFloorForm.addEventListener("submit", submitFloorModal);

    // Big Custom Add Equipment Banner Trigger
    const btnSidebarAddCustomBig = document.getElementById("btnSidebarAddCustomBig");
    if (btnSidebarAddCustomBig) btnSidebarAddCustomBig.addEventListener("click", openAddEquipmentModal);

    const btnEmptyStateAddCustom = document.getElementById("btnEmptyStateAddCustom");
    if (btnEmptyStateAddCustom) btnEmptyStateAddCustom.addEventListener("click", openAddEquipmentModal);

    const btnInspectorAddCustom = document.getElementById("btnInspectorAddCustom");
    if (btnInspectorAddCustom) btnInspectorAddCustom.addEventListener("click", openAddEquipmentModal);

    // Title Block Live Input Bindings
    ["propTbTitle", "propTbDwgNo", "propTbRev", "propTbDesigner", "propTbElevation", "propTbDate", "propTbStatus", "propTbSpec"].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", (e) => {
          if (!layoutData.title_block) return;
          const key = id.replace("propTb", "").toLowerCase();
          const keyMap = {
            title: "title",
            dwgno: "dwg_no",
            rev: "rev",
            designer: "designer",
            elevation: "elevation",
            date: "date",
            status: "status",
            spec: "spec"
          };
          layoutData.title_block[keyMap[key] || key] = e.target.value;
          saveToLocalStorage();
          renderSvg();
        });
      }
    });

    // Title Block Quick Corner Docking Buttons
    const btnTbDockBR = document.getElementById("btnTbDockBR");
    if (btnTbDockBR) {
      btnTbDockBR.addEventListener("click", () => {
        if (!layoutData.title_block) return;
        layoutData.title_block.x = null;
        layoutData.title_block.y = null;
        saveToLocalStorage();
        renderSvg();
        showToast("工程說明欄已靠齊：右下角", "info");
      });
    }

    const btnTbDockBL = document.getElementById("btnTbDockBL");
    if (btnTbDockBL) {
      btnTbDockBL.addEventListener("click", () => {
        if (!layoutData.title_block) return;
        layoutData.title_block.x = OFFSET_X + 20;
        layoutData.title_block.y = OFFSET_Y + TOTAL_H_M * SCALE - 175;
        saveToLocalStorage();
        renderSvg();
        showToast("工程說明欄已靠齊：左下角", "info");
      });
    }

    const btnTbDockTR = document.getElementById("btnTbDockTR");
    if (btnTbDockTR) {
      btnTbDockTR.addEventListener("click", () => {
        if (!layoutData.title_block) return;
        layoutData.title_block.x = OFFSET_X + TOTAL_W_M * SCALE - 460;
        layoutData.title_block.y = OFFSET_Y + 20;
        saveToLocalStorage();
        renderSvg();
        showToast("工程說明欄已靠齊：右上角", "info");
      });
    }

    const btnTbDockTL = document.getElementById("btnTbDockTL");
    if (btnTbDockTL) {
      btnTbDockTL.addEventListener("click", () => {
        if (!layoutData.title_block) return;
        layoutData.title_block.x = OFFSET_X + 20;
        layoutData.title_block.y = OFFSET_Y + 20;
        saveToLocalStorage();
        renderSvg();
        showToast("工程說明欄已靠齊：左上角", "info");
      });
    }

    snapSelect.addEventListener("change", (e) => {
      currentSnapM = parseFloat(e.target.value);
    });

    document.querySelectorAll(".layer-lock-btn[data-lock-layer]").forEach(button => {
      button.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();
        toggleLayerLock(button.getAttribute("data-lock-layer"));
      });
      button.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.stopPropagation();
          toggleLayerLock(button.getAttribute("data-lock-layer"));
        }
      });
    });
    updateLayerLockControls();

    document.querySelectorAll(".layer-toggles input[type='checkbox']").forEach(chk => {
      chk.addEventListener("change", (e) => {
        const layer = e.target.closest("label").getAttribute("data-layer");
        layerState[layer] = e.target.checked;
        e.target.closest("label").classList.toggle("active", e.target.checked);
        const selectedRecord = selectedId ? findItemRecord(selectedId) : null;
        const selectedLayer = getRecordLayerKey(selectedRecord);
        if (!e.target.checked && ((layer === "grid" && selectedLayer === "columns") || layer === selectedLayer)) {
          deselectAll();
        }
        renderSvg();
      });
    });

    const themeBtn = document.getElementById("themeToggleBtn");
    const themeLabel = document.getElementById("themeLabel");
    themeBtn.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("theme-cad-dark");
      document.body.classList.toggle("theme-cad-light", !isDark);
      themeLabel.textContent = isDark ? "淺色工程圖" : "深色藍圖";
      renderSvg();
    });

    // Zoom buttons
    document.getElementById("zoomInBtn").addEventListener("click", () => {
      const cx = viewBox.x + viewBox.width / 2;
      const cy = viewBox.y + viewBox.height / 2;
      viewBox.width *= 0.8;
      viewBox.height *= 0.8;
      viewBox.x = cx - viewBox.width / 2;
      viewBox.y = cy - viewBox.height / 2;
      updateViewBox();
    });

    document.getElementById("zoomOutBtn").addEventListener("click", () => {
      const cx = viewBox.x + viewBox.width / 2;
      const cy = viewBox.y + viewBox.height / 2;
      viewBox.width *= 1.25;
      viewBox.height *= 1.25;
      viewBox.x = cx - viewBox.width / 2;
      viewBox.y = cy - viewBox.height / 2;
      updateViewBox();
    });

    document.getElementById("zoomResetBtn").addEventListener("click", () => {
      viewBox = { x: 0, y: 0, width: SVG_WIDTH, height: SVG_HEIGHT };
      updateViewBox();
    });

    document.getElementById("fitScreenBtn").addEventListener("click", fitToScreen);

    // Canvas Mouse Events: Dragging, Waypoints, Panning
    viewportEl.addEventListener("mousemove", (e) => {
      const svgPt = clientToSvgCoords(e.clientX, e.clientY);
      const mPt = svgToMeters(svgPt.x, svgPt.y);
      currentHoverM = { x: snapValue(mPt.x, currentSnapM), y: snapValue(mPt.y, currentSnapM) };

      cursorXEl.textContent = mPt.x.toFixed(2);
      cursorYEl.textContent = mPt.y.toFixed(2);

      if (currentFloor === "2F") {
        const mezzX = layoutData.mezzanine_2f.grid_x;
        const mezzY = layoutData.mezzanine_2f.grid_y;
        const colIdx = Math.max(0, Math.min(mezzX.names.length - 1, Math.round(mPt.x / mezzX.bay_size)));
        const rowIdx = Math.max(0, Math.min(mezzY.names.length - 1, Math.round(mPt.y / mezzY.bay_size)));
        nearestColEl.textContent = `柱軸 ${mezzX.names[colIdx]} - ${mezzY.names[rowIdx]}`;
      } else {
        const colXIdx = Math.max(0, Math.min(COLS_X - 1, Math.round(mPt.x / BAY_SIZE_M)));
        const colYIdx = Math.max(0, Math.min(COLS_Y - 1, Math.round(mPt.y / BAY_SIZE_M)));
        nearestColEl.textContent = `X${colXIdx + 1} - Y${colYIdx + 1}`;
      }

      if (isDrawingRoute && activeRoutePoints.length > 0) {
        renderSvg();
        return;
      }

      if (isDragging && selectedId) {
        // A click or double-click must not snap the machine to a new position.
        if (equipmentPress && !dragHasMoved &&
            Math.hypot(e.clientX - equipmentPress.x, e.clientY - equipmentPress.y) <= equipmentClickSlop) return;
        const rec = findItemRecord(selectedId);
        if (!rec) return;

        if (dragMode === "translate") {
          const deltaX = mPt.x - dragStartM.x;
          const deltaY = mPt.y - dragStartM.y;

          if (rec.type === "title_block") {
            const tb = rec.item;
            const curX = typeof tb.x === "number" ? tb.x : (OFFSET_X + TOTAL_W_M * SCALE - 460);
            const curY = typeof tb.y === "number" ? tb.y : (OFFSET_Y + TOTAL_H_M * SCALE - 175);
            tb.x = Math.round(curX + deltaX * SCALE);
            tb.y = Math.round(curY + deltaY * SCALE);
            dragStartM.x = mPt.x;
            dragStartM.y = mPt.y;
            renderSvg();
            return;
          }

          if (rec.type === "wall") {
            const w = rec.item;
            const snX = snapValue(deltaX, currentSnapM);
            const snY = snapValue(deltaY, currentSnapM);
            if (snX !== 0 || snY !== 0) {
              const candX1 = Math.round((w.x1 + snX) * 100) / 100;
              const candY1 = Math.round((w.y1 + snY) * 100) / 100;
              const candX2 = Math.round((w.x2 + snX) * 100) / 100;
              const candY2 = Math.round((w.y2 + snY) * 100) / 100;

              // Test parallel magnetic snapping when translating the whole wall
              const snap = findWallSnap(w, "translate", candX1, candY1);
              if (snap && snap.isParallel) {
                if (snap.axis === "y") {
                  w.y1 = candY1 + snap.offsetY;
                  w.y2 = candY2 + snap.offsetY;
                  w.x1 = candX1;
                  w.x2 = candX2;
                } else if (snap.axis === "x") {
                  w.x1 = candX1 + snap.offsetX;
                  w.x2 = candX2 + snap.offsetX;
                  w.y1 = candY1;
                  w.y2 = candY2;
                }
                currentWallSnapInfo = { snapX: (w.x1 + w.x2) / 2, snapY: (w.y1 + w.y2) / 2, desc: snap.desc };
              } else {
                w.x1 = candX1;
                w.y1 = candY1;
                w.x2 = candX2;
                w.y2 = candY2;
                currentWallSnapInfo = null;
              }
              dragStartM.x += snX;
              dragStartM.y += snY;
              dragHasMoved = true;
              propWallX1.value = w.x1.toFixed(2);
              propWallY1.value = w.y1.toFixed(2);
              propWallX2.value = w.x2.toFixed(2);
              propWallY2.value = w.y2.toFixed(2);
              renderSvg();
            }
          } else if (rec.type === "flow") {
            const f = rec.item;
            const snX = snapValue(deltaX, currentSnapM);
            const snY = snapValue(deltaY, currentSnapM);
            if ((snX !== 0 || snY !== 0) && f.points) {
              f.points.forEach(p => {
                p.x = Math.round((p.x + snX) * 100) / 100;
                p.y = Math.round((p.y + snY) * 100) / 100;
              });
              dragStartM.x += snX;
              dragStartM.y += snY;
              dragHasMoved = true;
              renderSvg();
            }
          } else {
            // Equipment, Columns, Aisles, Zones
            const item = rec.item;
            const rawX = mPt.x - dragOffset.x;
            const rawY = mPt.y - dragOffset.y;
            item.x = snapValue(rawX, currentSnapM);
            item.y = snapValue(rawY, currentSnapM);
            dragHasMoved = true;
            propX.value = item.x.toFixed(2);
            propY.value = item.y.toFixed(2);
            updateClearanceReadouts(item);
            renderSvg();
          }

        } else if (dragMode === "wall-p1") {
          const w = rec.item;
          if (!wallEndpointDrag) return;
          const snappedDeltaX = snapValue(mPt.x - wallEndpointDrag.startPointer.x, currentSnapM);
          const snappedDeltaY = snapValue(mPt.y - wallEndpointDrag.startPointer.y, currentSnapM);
          if (snappedDeltaX === 0 && snappedDeltaY === 0) return;
          const rawX = wallEndpointDrag.startPoint.x + snappedDeltaX;
          const rawY = wallEndpointDrag.startPoint.y + snappedDeltaY;
          const snap = findWallSnap(w, "p1", rawX, rawY);
          const previousX = w.x1;
          const previousY = w.y1;
          if (snap) {
            w.x1 = snap.snapX;
            w.y1 = snap.snapY;
            currentWallSnapInfo = { snapX: snap.snapX, snapY: snap.snapY, desc: snap.desc };
          } else {
            w.x1 = rawX;
            w.y1 = rawY;
            currentWallSnapInfo = null;
          }
          if (Math.abs(w.x1 - previousX) > 0.0001 || Math.abs(w.y1 - previousY) > 0.0001) {
            dragHasMoved = true;
            syncWallInspector(w);
            renderSvg();
          }

        } else if (dragMode === "wall-p2") {
          const w = rec.item;
          if (!wallEndpointDrag) return;
          const snappedDeltaX = snapValue(mPt.x - wallEndpointDrag.startPointer.x, currentSnapM);
          const snappedDeltaY = snapValue(mPt.y - wallEndpointDrag.startPointer.y, currentSnapM);
          if (snappedDeltaX === 0 && snappedDeltaY === 0) return;
          const rawX = wallEndpointDrag.startPoint.x + snappedDeltaX;
          const rawY = wallEndpointDrag.startPoint.y + snappedDeltaY;
          const snap = findWallSnap(w, "p2", rawX, rawY);
          const previousX = w.x2;
          const previousY = w.y2;
          if (snap) {
            w.x2 = snap.snapX;
            w.y2 = snap.snapY;
            currentWallSnapInfo = { snapX: snap.snapX, snapY: snap.snapY, desc: snap.desc };
          } else {
            w.x2 = rawX;
            w.y2 = rawY;
            currentWallSnapInfo = null;
          }
          if (Math.abs(w.x2 - previousX) > 0.0001 || Math.abs(w.y2 - previousY) > 0.0001) {
            dragHasMoved = true;
            syncWallInspector(w);
            renderSvg();
          }

        } else if (dragMode === "flow-point") {
          const f = rec.item;
          if (f.points && dragPointIndex >= 0 && dragPointIndex < f.points.length) {
            f.points[dragPointIndex].x = Math.max(0, snapValue(mPt.x, currentSnapM));
            f.points[dragPointIndex].y = Math.max(0, snapValue(mPt.y, currentSnapM));
            propFlowTotalLen.textContent = calculatePolylineLength(f.points).toFixed(2);
            renderSvg();
          }
        }
      }

      if (isPanning) {
        const dx = (e.clientX - panStart.x) * (viewBox.width / viewportEl.clientWidth);
        const dy = (e.clientY - panStart.y) * (viewBox.height / viewportEl.clientHeight);
        viewBox.x -= dx;
        viewBox.y -= dy;
        panStart = { x: e.clientX, y: e.clientY };
        updateViewBox();
      }
    });

    viewportEl.addEventListener("mousedown", (e) => {
      if (e.target.closest("#quickRenameBox")) return;
      equipmentPress = null;
      const pressedId = e.target.closest(".svg-interactive-item")?.getAttribute("data-id");
      if (e.button !== 0 || findItemRecord(pressedId)?.type !== "equipment" || isDrawingRoute) lastEquipmentClick = null;
      if (isDrawingRoute) return;

      const svgPt = clientToSvgCoords(e.clientX, e.clientY);
      const mPt = svgToMeters(svgPt.x, svgPt.y);

      dragInitialLayoutSnapshot = JSON.stringify(layoutData);
      dragHasMoved = false;

      // Check if clicking wall handle
      const wallHandle = e.target.closest(".wall-endpoint-handle");
      if (wallHandle && e.button === 0) {
        const wid = wallHandle.getAttribute("data-wall-id");
        const handle = wallHandle.getAttribute("data-handle");
        const rec = findItemRecord(wid);
        if (!rec || rec.type !== "wall" || isRecordLayerLocked(rec)) return;
        e.preventDefault();
        selectedId = wid;
        isDragging = true;
        dragMode = handle === "p1" ? "wall-p1" : "wall-p2";
        let startPoint = handle === "p1"
          ? { x: rec.item.x1, y: rec.item.y1 }
          : { x: rec.item.x2, y: rec.item.y2 };

        // Normalize legacy endpoints that are already sitting on a column face.
        // A sub-grid pointer movement would otherwise round to a zero delta and
        // return before the magnetic snap engine gets a chance to center it.
        const initialSnap = findWallSnap(rec.item, handle, startPoint.x, startPoint.y);
        if (initialSnap?.targetColumn &&
            (Math.abs(startPoint.x - initialSnap.snapX) > 0.0001 ||
             Math.abs(startPoint.y - initialSnap.snapY) > 0.0001)) {
          if (handle === "p1") {
            rec.item.x1 = initialSnap.snapX;
            rec.item.y1 = initialSnap.snapY;
          } else {
            rec.item.x2 = initialSnap.snapX;
            rec.item.y2 = initialSnap.snapY;
          }
          startPoint = { x: initialSnap.snapX, y: initialSnap.snapY };
          currentWallSnapInfo = {
            snapX: initialSnap.snapX,
            snapY: initialSnap.snapY,
            desc: initialSnap.desc
          };
          dragHasMoved = true;
          syncWallInspector(rec.item);
          renderSvg();
        }
        wallEndpointDrag = {
          startPointer: { x: mPt.x, y: mPt.y },
          startPoint
        };
        return;
      }

      // Explicit L4 wall center handle translates the whole wall.
      const wallCenterHandle = e.target.closest(".wall-center-handle");
      if (wallCenterHandle && e.button === 0) {
        const wid = wallCenterHandle.getAttribute("data-wall-id");
        const rec = findItemRecord(wid);
        if (!rec || rec.type !== "wall" || isRecordLayerLocked(rec)) return;
        e.preventDefault();
        selectedId = wid;
        isDragging = true;
        dragMode = "translate";
        dragStartM = { x: mPt.x, y: mPt.y };
        return;
      }

      // Check if clicking flow waypoint
      const flowHandle = e.target.closest(".flow-waypoint-handle");
      if (flowHandle && e.button === 0) {
        const fid = flowHandle.getAttribute("data-flow-id");
        const pidx = parseInt(flowHandle.getAttribute("data-point-index"), 10);
        selectItem(fid);
        isDragging = true;
        dragMode = "flow-point";
        dragPointIndex = pidx;
        return;
      }

      // Check if clicking any interactive entity
      const itemGroup = e.target.closest(".svg-interactive-item");
      if (itemGroup && e.button === 0) {
        const id = itemGroup.getAttribute("data-id");
        const rec = findItemRecord(id);
        if (isRecordLayerLocked(rec)) {
          lastEquipmentClick = null;
          showToast("此圖層已鎖定，物件不會移動", "info", 1600);
          return;
        }
        if (rec?.type === "equipment" && beginEquipmentTextGesture(id, e)) {
          e.preventDefault();
          dragInitialLayoutSnapshot = null;
          return;
        }
        selectItem(id);

        if (rec) {
          isDragging = true;
          dragMode = "translate";
          dragStartM = { x: mPt.x, y: mPt.y };
          if (rec.item.x !== undefined) {
            dragOffset = { x: mPt.x - rec.item.x, y: mPt.y - rec.item.y };
          }
        }
        return;
      }

      // Middle click or drag empty area for canvas panning
      if (e.button === 1 || (!itemGroup && (e.button === 0 || e.ctrlKey))) {
        isPanning = true;
        panStart = { x: e.clientX, y: e.clientY };
        viewportEl.style.cursor = "grabbing";
      }
    });

    window.addEventListener("mouseup", (e) => {
      const equipmentClickOnly = equipmentPress && !dragHasMoved;
      finishEquipmentTextGesture(e);
      if (isDragging) {
        if (dragHasMoved && dragInitialLayoutSnapshot) {
          undoStack.push({ name: "移動或拉伸物件", data: dragInitialLayoutSnapshot, floor: currentFloor });
          if (undoStack.length > MAX_HISTORY) undoStack.shift();
          redoStack.length = 0;
          updateUndoRedoButtons();
        }
        dragInitialLayoutSnapshot = null;
        dragHasMoved = false;
        currentWallSnapInfo = null;
        if (!equipmentClickOnly) {
          saveToLocalStorage();
          renderSvg();
        }
      }
      isDragging = false;
      isPanning = false;
      dragPointIndex = -1;
      dragMode = "translate";
      wallEndpointDrag = null;
      viewportEl.style.cursor = isDrawingRoute ? "crosshair" : "default";
    });

    let ctrlKeyDownTimestamp = 0;
    let ctrlWheelHappened = false;

    viewportEl.addEventListener("wheel", (e) => {
      e.preventDefault();

      if (e.ctrlKey || e.metaKey) {
        ctrlWheelHappened = true;
        const zoomFactor = e.deltaY < 0 ? 0.9 : 1.1;
        const mouseSvg = clientToSvgCoords(e.clientX, e.clientY);

        const newW = viewBox.width * zoomFactor;
        const newH = viewBox.height * zoomFactor;

        viewBox.x = mouseSvg.x - (mouseSvg.x - viewBox.x) * (newW / viewBox.width);
        viewBox.y = mouseSvg.y - (mouseSvg.y - viewBox.y) * (newH / viewBox.height);
        viewBox.width = newW;
        viewBox.height = newH;
        updateViewBox();
      } else {
        // Normal wheel scrolls: pan vertically and horizontally
        const panFactorX = viewBox.width / viewportEl.clientWidth;
        const panFactorY = viewBox.height / viewportEl.clientHeight;
        viewBox.x += e.deltaX * panFactorX;
        viewBox.y += e.deltaY * panFactorY;
        updateViewBox();
      }
    }, { passive: false });

    // Inspector Live Input Bindings with Full Object Type Support
    propName.addEventListener("input", (e) => {
      if (!selectedId) return;
      const rec = findItemRecord(selectedId);
      if (!rec || !rec.item) return;
      const val = e.target.value;
      if (rec.type === "wall") {
        rec.item.description = val;
      } else {
        rec.item.name = val;
      }
      saveToLocalStorage();
      renderSvg();
    });

    propCode.addEventListener("input", (e) => {
      if (!selectedId) return;
      const rec = findItemRecord(selectedId);
      if (!rec || !rec.item) return;
      if (rec.item.code !== undefined) {
        preservePhotoModelReference(rec.item);
        rec.item.code = e.target.value;
        saveToLocalStorage();
        renderSvg();
      }
    });

    [propWidth, propHeight, propX, propY].forEach(inp => {
      inp.addEventListener("change", () => {
        if (!selectedId) return;
        const item = findItemById(selectedId);
        if (!item) return;

        if (item.width !== undefined) item.width = Math.max(0.2, parseFloat(propWidth.value) || 1.0);
        if (item.height !== undefined) item.height = Math.max(0.2, parseFloat(propHeight.value) || 1.0);
        if (item.x !== undefined) item.x = Math.max(0, parseFloat(propX.value) || 0);
        if (item.y !== undefined) item.y = Math.max(0, parseFloat(propY.value) || 0);

        propArea.textContent = (item.width * item.height).toFixed(2);
        propMm.textContent = `${Math.round(item.width * 1000)} × ${Math.round(item.height * 1000)} mm`;

        updateClearanceReadouts(item);
        saveToLocalStorage();
        renderSvg();
      });
    });

    // Wall specific inputs
    [propWallX1, propWallY1, propWallX2, propWallY2, propWallThickness].forEach(inp => {
      inp.addEventListener("change", () => {
        if (!selectedId) return;
        const rec = findItemRecord(selectedId);
        if (!rec || rec.type !== "wall") return;
        const w = rec.item;

        w.x1 = parseFloat(propWallX1.value) || 0;
        w.y1 = parseFloat(propWallY1.value) || 0;
        w.x2 = parseFloat(propWallX2.value) || 0;
        w.y2 = parseFloat(propWallY2.value) || 0;
        w.thickness = Math.max(0.1, parseFloat(propWallThickness.value) || 0.3);

        syncWallInspector(w);
        saveToLocalStorage();
        renderSvg();
      });
    });

    propWallAngle.addEventListener("change", () => {
      if (!selectedId) return;
      const rec = findItemRecord(selectedId);
      if (!rec || rec.type !== "wall") return;
      const requestedAngle = Number(propWallAngle.value);
      if (!Number.isFinite(requestedAngle)) {
        syncWallInspector(rec.item);
        return;
      }

      pushHistoryState(`調整牆面角度 ${rec.item.id || ''}`);
      setWallAngle(rec.item, requestedAngle);
      syncWallInspector(rec.item);
      saveToLocalStorage();
      renderSvg();
    });
    propWallAngle.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        propWallAngle.blur();
      }
    });

    // Flow specific inputs
    propFlowType.addEventListener("change", (e) => {
      if (!selectedId) return;
      const rec = findItemRecord(selectedId);
      if (!rec || rec.type !== "flow") return;
      const f = rec.item;
      f.type = e.target.value;
      f.color = f.type === "forklift" ? "#F59E0B" :
                f.type === "pedestrian" ? "#10B981" :
                f.type === "process" ? "#3B82F6" : "#EF4444";
      saveToLocalStorage();
      renderSvg();
    });

    propFlowWidth.addEventListener("change", (e) => {
      if (!selectedId) return;
      const rec = findItemRecord(selectedId);
      if (!rec || rec.type !== "flow") return;
      rec.item.width_m = Math.max(0.5, parseFloat(e.target.value) || 2.0);
      saveToLocalStorage();
      renderSvg();
    });

    propFlowArrow.addEventListener("change", (e) => {
      if (!selectedId) return;
      const rec = findItemRecord(selectedId);
      if (!rec || rec.type !== "flow") return;
      rec.item.arrow_direction = e.target.value;
      saveToLocalStorage();
      renderSvg();
    });

    document.getElementById("rotateLeftBtn").addEventListener("click", () => rotateSelected(-90));
    document.getElementById("rotateRightBtn").addEventListener("click", () => rotateSelected(90));
    wallRotateLeftBtn.addEventListener("click", () => rotateSelected(-90));
    wallRotateRightBtn.addEventListener("click", () => rotateSelected(90));
    document.getElementById("duplicateBtn").addEventListener("click", duplicateSelected);
    document.getElementById("deleteBtn").addEventListener("click", deleteSelected);

    // Keyboard Shortcuts & History Navigation
    window.addEventListener("keydown", (e) => {
      if (nudgeSelectedEquipment(e)) return;
      if (e.target?.closest?.('input,textarea,select,[contenteditable]:not([contenteditable="false"])') || document.querySelector('dialog[open]')) return;

      if (e.key === "Control") {
        ctrlKeyDownTimestamp = Date.now();
        ctrlWheelHappened = false;
      }

      // Undo: Ctrl+Z / Cmd+Z
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && (e.key === "z" || e.key === "Z")) {
        e.preventDefault();
        undo();
        return;
      }

      // Redo: Ctrl+Y / Cmd+Shift+Z / Ctrl+Shift+Z
      if (((e.ctrlKey || e.metaKey) && (e.key === "y" || e.key === "Y")) ||
          ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "z" || e.key === "Z"))) {
        e.preventDefault();
        redo();
        return;
      }

      if (e.key === "Delete" || e.key === "Backspace") {
        deleteSelected();
      } else if (e.key === "r" || e.key === "R") {
        rotateSelected(90);
      } else if (e.key === "1") {
        switchFloor("1F");
      } else if (e.key === "2") {
        switchFloor("2F");
      } else if (e.key === "3") {
        switchFloor("OVERLAY");
      } else if (e.key === "Enter") {
        if (isDrawingRoute) finishDrawingRoute();
      } else if (e.key === "Escape") {
        if (isDrawingRoute) toggleDrawingRoute();
        else deselectAll();
      }
    });

    window.addEventListener("keyup", (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;

      if (e.key === "Control") {
        const dur = Date.now() - ctrlKeyDownTimestamp;
        if (!ctrlWheelHappened && dur > 10 && dur < 400) {
          resetToCenter100();
          showToast("已重設為置中 100% 最佳視圖", "info", 1500);
        }
        ctrlWheelHappened = false;
      }
    });

    // Undo & Redo Toolbar Buttons
    const btnUndo = document.getElementById("btnUndo");
    if (btnUndo) btnUndo.addEventListener("click", undo);

    const btnRedo = document.getElementById("btnRedo");
    if (btnRedo) btnRedo.addEventListener("click", redo);

    // --- SVG Canvas Click & Double-Click (Single Binding to Avoid Leak) ---
    svgEl.addEventListener("click", (e) => {
      if (isDrawingRoute) {
        const svgPt = clientToSvgCoords(e.clientX, e.clientY);
        const mPt = svgToMeters(svgPt.x, svgPt.y);
        const snapX = Math.round(snapValue(mPt.x, currentSnapM) * 100) / 100;
        const snapY = Math.round(snapValue(mPt.y, currentSnapM) * 100) / 100;

        // Prevent duplicate consecutive points
        const lastPt = activeRoutePoints[activeRoutePoints.length - 1];
        if (lastPt && Math.abs(lastPt.x - snapX) < 0.1 && Math.abs(lastPt.y - snapY) < 0.1) {
          return;
        }

        activeRoutePoints.push({ x: snapX, y: snapY });
        const countEl = document.getElementById("routePointCount");
        if (countEl) countEl.textContent = activeRoutePoints.length;
        renderSvg();
        return;
      }

      if (e.target.tagName === "rect" && e.target.getAttribute("fill") === "var(--bg-canvas)") {
        deselectAll();
      }
    });

    svgEl.addEventListener("dblclick", (e) => {
      if (isDrawingRoute) {
        e.preventDefault();
        finishDrawingRoute();
      }
    });

    // --- Route Floating Bar Buttons ---
    const btnFinishRoute = document.getElementById("btnFinishRoute");
    if (btnFinishRoute) btnFinishRoute.addEventListener("click", finishDrawingRoute);

    const btnUndoRoutePoint = document.getElementById("btnUndoRoutePoint");
    if (btnUndoRoutePoint) btnUndoRoutePoint.addEventListener("click", undoRoutePoint);

    const btnCancelRoute = document.getElementById("btnCancelRoute");
    if (btnCancelRoute) btnCancelRoute.addEventListener("click", cancelDrawingRoute);

    // --- Add Aisle Button ---
    const btnAddAisle = document.getElementById("btnAddAisle");
    if (btnAddAisle) btnAddAisle.addEventListener("click", addNewAisle);

    // --- Flow Actions in Inspector ---
    const btnReverseFlow = document.getElementById("btnReverseFlow");
    if (btnReverseFlow) {
      btnReverseFlow.addEventListener("click", () => {
        if (!selectedId) return;
        const rec = findItemRecord(selectedId);
        if (!rec || rec.type !== "flow") return;
        const f = rec.item;
        if (f.points) f.points.reverse();
        if (f.arrow_direction === "forward") f.arrow_direction = "backward";
        else if (f.arrow_direction === "backward") f.arrow_direction = "forward";
        saveToLocalStorage();
        renderSvg();
      });
    }

    const btnDeleteSelectedWaypoint = document.getElementById("btnDeleteSelectedWaypoint");
    if (btnDeleteSelectedWaypoint) {
      btnDeleteSelectedWaypoint.addEventListener("click", () => {
        if (!selectedId) return;
        const rec = findItemRecord(selectedId);
        if (!rec || rec.type !== "flow") return;
        const f = rec.item;
        if (!f.points || f.points.length <= 2) {
          alert("動線至少需保留 2 個端點。如欲刪除整條動線請點擊「刪除物件」。");
          return;
        }
        const idxToDel = selectedWaypointIndex >= 0 ? selectedWaypointIndex : f.points.length - 1;
        f.points.splice(idxToDel, 1);
        selectedWaypointIndex = -1;
        saveToLocalStorage();
        renderSvg();
        selectItem(f.id);
      });
    }

    // --- Quick Rename Box Handlers ---
    const btnQuickSave = document.getElementById("quickRenameSave");
    if (btnQuickSave) btnQuickSave.addEventListener("click", saveQuickRename);

    const btnQuickCancel = document.getElementById("quickRenameCancel");
    if (btnQuickCancel) btnQuickCancel.addEventListener("click", closeQuickRenameBox);

    const btnQuickClose = document.getElementById("quickRenameClose");
    if (btnQuickClose) btnQuickClose.addEventListener("click", closeQuickRenameBox);

    ["quickRenameName", "quickRenameCode"].forEach(id => {
      document.getElementById(id)?.addEventListener("keydown", (e) => {
        e.stopPropagation();
        if (e.key === "Enter" || e.key === "Escape") e.preventDefault();
        if (e.key === "Enter") saveQuickRename();
        else if (e.key === "Escape") closeQuickRenameBox();
      });
    });

    // --- Add Equipment Modal Handlers ---
    const btnOpenAddModal = document.getElementById("btnOpenAddModal");
    if (btnOpenAddModal) btnOpenAddModal.addEventListener("click", openAddEquipmentModal);

    const btnSidebarAddCustom = document.getElementById("btnSidebarAddCustom");
    if (btnSidebarAddCustom) btnSidebarAddCustom.addEventListener("click", openAddEquipmentModal);

    const closeAddModalBtn = document.getElementById("closeAddModalBtn");
    if (closeAddModalBtn) closeAddModalBtn.addEventListener("click", closeAddEquipmentModal);

    const cancelAddModalBtn = document.getElementById("cancelAddModalBtn");
    if (cancelAddModalBtn) cancelAddModalBtn.addEventListener("click", closeAddEquipmentModal);

    // Color Swatch Selection
    const colorPicker = document.getElementById("newEqColorPicker");
    document.querySelectorAll(".color-swatch").forEach(swatch => {
      swatch.addEventListener("click", () => {
        document.querySelectorAll(".color-swatch").forEach(s => s.classList.remove("active"));
        swatch.classList.add("active");
        const col = swatch.getAttribute("data-color");
        if (colorPicker) colorPicker.value = col;
      });
    });

    if (colorPicker) {
      colorPicker.addEventListener("input", () => {
        document.querySelectorAll(".color-swatch").forEach(s => s.classList.remove("active"));
      });
    }

    // Live Stats update in Modal
    ["newEqWidth", "newEqHeight"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateModalStats);
    });

    // Form Submit: Place New Equipment on Canvas
    const addEquipmentForm = document.getElementById("addEquipmentForm");
    if (addEquipmentForm) {
      addEquipmentForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("newEqName").value.trim();
        const code = document.getElementById("newEqCode").value.trim();
        const cat = document.getElementById("newEqCategory").value;
        const w = Math.max(0.2, parseFloat(document.getElementById("newEqWidth").value) || 2.0);
        const h = Math.max(0.2, parseFloat(document.getElementById("newEqHeight").value) || 2.0);
        const floor = document.getElementById("newEqFloor").value;
        const col = colorPicker ? colorPicker.value : "#2563EB";
        const saveToLib = document.getElementById("saveToCustomLibCheck").checked;

        const centerSvg = {
          x: viewBox.x + viewBox.width / 2,
          y: viewBox.y + viewBox.height / 2
        };
        const centerM = svgToMeters(centerSvg.x, centerSvg.y);
        const snapX = snapValue(centerM.x - w / 2, currentSnapM);
        const snapY = snapValue(centerM.y - h / 2, currentSnapM);

        const newObj = {
          id: `${cat.toLowerCase()}_${Date.now()}`,
          code: code,
          name: name,
          zone: cat,
          floor: floor,
          x: Math.max(0, snapX),
          y: Math.max(0, snapY),
          width: w,
          height: h,
          rotation: 0,
          color: col,
          category: cat
        };

        if (floor === "2F") {
          if (!layoutData.equipment_2f) layoutData.equipment_2f = [];
          layoutData.equipment_2f.push(newObj);
        } else {
          if (!layoutData.equipment) layoutData.equipment = [];
          layoutData.equipment.push(newObj);
        }

        // Add to custom library if checked
        if (saveToLib) {
          const existingIdx = customEquipmentLib.findIndex(c => c.code === code);
          const libItem = { code, name, cat, w, h, col, isCustom: true };
          if (existingIdx >= 0) {
            customEquipmentLib[existingIdx] = libItem;
          } else {
            customEquipmentLib.unshift(libItem);
          }
          saveCustomLibToStorage();
          populateLibrary();
        }

        closeAddEquipmentModal();
        saveToLocalStorage();
        selectItem(newObj.id);
        renderSvg();
      });
    }

    // --- JSON Import Action ---
    const importInput = document.getElementById("importJsonInput");
    if (importInput) {
      importInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (evt) => {
          try {
            const imported = JSON.parse(evt.target.result);
            if (imported && (imported.equipment || imported.dimensions)) {
              const geometryResult = applySourceGeometryRevision(imported);
              layoutData = geometryResult.layout;
              ensureLayerSettings(layoutData);
              updateLayerLockControls();
              saveToLocalStorage();
              deselectAll();
              renderSvg();
              alert("成功匯入廠房配置檔！");
            } else {
              alert("檔案格式不符合廠房平面配置規格。");
            }
          } catch (err) {
            alert("讀取檔案失敗，請確認 JSON 語法格式無誤。");
          }
        };
        reader.readAsText(file);
        importInput.value = "";
      });
    }

    // Export & Persistence Actions
    document.getElementById("exportDxfBtn").addEventListener("click", generateAndDownloadDxf);
    document.getElementById("exportSvgBtn").addEventListener("click", () => {
      // Screen decluttering is temporary; the vector drawing retains every annotation.
      const exportSvg = svgEl.cloneNode(true);
      exportSvg.querySelectorAll('[style*="visibility"]').forEach(el => el.style.removeProperty('visibility'));
      const blob = new Blob([exportSvg.outerHTML], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `chin_chun_factory_layout_${currentFloor}.svg`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    });

    document.getElementById("printBtn").addEventListener("click", () => window.print());

    document.getElementById("saveJsonBtn").addEventListener("click", () => {
      const jsonStr = JSON.stringify(layoutData, null, 2);
      const blob = new Blob([jsonStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `factory_layout_data_v2.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    });

    const forceReloadBtn = document.getElementById("forceReloadBtn");
    if (forceReloadBtn) {
      forceReloadBtn.addEventListener("click", () => {
        showToast("正在重新載入程式，保留本機配置與設備庫...", "info", 1200);
        setTimeout(() => {
          window.location.reload(true);
        }, 300);
      });
    }

    document.getElementById('loadDesktopBaselineBtn').addEventListener('click',loadConfirmedDesktopBaseline);
    document.getElementById('resetLayoutBtn').addEventListener('click',loadConfirmedDesktopBaseline);
  }

  // --- Dynamic Professional AutoCAD DXF Generator ---
  function generateAndDownloadDxf() {
    const bayMm = BAY_SIZE_M * 1000;
    const dxf = [];

    dxf.push("0", "SECTION", "2", "HEADER", "9", "$ACADVER", "1", "AC1009", "9", "$INSUNITS", "70", "4", "0", "ENDSEC");

    dxf.push("0", "SECTION", "2", "TABLES", "0", "TABLE", "2", "LAYER", "70", "14");
    dxf.push("0", "LAYER", "2", "01_GRID_AXIS", "70", "0", "62", "1", "6", "CENTER");
    dxf.push("0", "LAYER", "2", "02_COLUMNS", "70", "0", "62", "7", "6", "CONTINUOUS");
    dxf.push("0", "LAYER", "2", "03_WALLS", "70", "0", "62", "7", "6", "CONTINUOUS");
    dxf.push("0", "LAYER", "2", "04_AISLES", "70", "0", "62", "2", "6", "DASHED");
    dxf.push("0", "LAYER", "2", "05_EQUIPMENT_1F", "70", "0", "62", "4", "6", "CONTINUOUS");
    dxf.push("0", "LAYER", "2", "06_DIMENSIONS", "70", "0", "62", "3", "6", "CONTINUOUS");
    dxf.push("0", "LAYER", "2", "07_TEXT", "70", "0", "62", "7", "6", "CONTINUOUS");
    dxf.push("0", "LAYER", "2", "08_TITLE_BLOCK", "70", "0", "62", "6", "6", "CONTINUOUS");
    dxf.push("0", "LAYER", "2", "09_2F_MEZZANINE", "70", "0", "62", "5", "6", "CONTINUOUS");
    dxf.push("0", "LAYER", "2", "10_2F_HANDRAIL", "70", "0", "62", "2", "6", "DASHED");
    dxf.push("0", "LAYER", "2", "11_FLOW_ROUTES", "70", "0", "62", "1", "6", "DASHED");
    dxf.push("0", "LAYER", "2", "12_ARCH_DOORS_WINDOWS", "70", "0", "62", "4", "6", "CONTINUOUS");
    dxf.push("0", "LAYER", "2", "13_FURNITURE", "70", "0", "62", "8", "6", "CONTINUOUS");
    dxf.push("0", "ENDTAB", "0", "ENDSEC");

    dxf.push("0", "SECTION", "2", "ENTITIES");

    // Grid Axis Lines
    for (let i = 0; i < COLS_X; i++) {
      const xMm = i * bayMm;
      dxf.push("0", "LINE", "8", "01_GRID_AXIS", "10", xMm.toString(), "20", "0", "30", "0", "11", xMm.toString(), "21", (TOTAL_H_M * 1000).toString(), "31", "0");
      dxf.push("0", "TEXT", "8", "01_GRID_AXIS", "10", xMm.toString(), "20", "-1500", "30", "0", "40", "350", "1", `X${i + 1}`);
    }
    for (let j = 0; j < COLS_Y; j++) {
      const yMm = j * bayMm;
      dxf.push("0", "LINE", "8", "01_GRID_AXIS", "10", "0", "20", yMm.toString(), "30", "0", "11", (TOTAL_W_M * 1000).toString(), "21", yMm.toString(), "31", "0");
      dxf.push("0", "TEXT", "8", "01_GRID_AXIS", "10", "-1500", "20", yMm.toString(), "30", "0", "40", "350", "1", `Y${j + 1}`);
    }

    // Columns
    (layoutData.columns || []).forEach(col => {
      const cxMm = col.x * 1000;
      const cyMm = (TOTAL_H_M - col.y) * 1000;
      const halfW = (col.width * 1000) / 2;
      const halfH = (col.height * 1000) / 2;
      dxf.push("0", "POLYLINE", "8", "02_COLUMNS", "66", "1", "70", "1");
      dxf.push("0", "VERTEX", "8", "02_COLUMNS", "10", (cxMm - halfW).toString(), "20", (cyMm - halfH).toString(), "30", "0");
      dxf.push("0", "VERTEX", "8", "02_COLUMNS", "10", (cxMm + halfW).toString(), "20", (cyMm - halfH).toString(), "30", "0");
      dxf.push("0", "VERTEX", "8", "02_COLUMNS", "10", (cxMm + halfW).toString(), "20", (cyMm + halfH).toString(), "30", "0");
      dxf.push("0", "VERTEX", "8", "02_COLUMNS", "10", (cxMm - halfW).toString(), "20", (cyMm + halfH).toString(), "30", "0");
      dxf.push("0", "SEQEND");
    });

    // Double-line Walls
    (layoutData.walls || []).forEach(w => {
      const x1Mm = w.x1 * 1000;
      const y1Mm = (TOTAL_H_M - w.y1) * 1000;
      const x2Mm = w.x2 * 1000;
      const y2Mm = (TOTAL_H_M - w.y2) * 1000;
      const dx = x2Mm - x1Mm;
      const dy = y2Mm - y1Mm;
      const len = Math.hypot(dx, dy);
      if (len > 0) {
        const nx = -dy / len;
        const ny = dx / len;
        const htMm = ((w.thickness || 0.3) * 1000) / 2;
        const ox = nx * htMm;
        const oy = ny * htMm;
        dxf.push("0", "LINE", "8", "03_WALLS", "10", (x1Mm + ox).toString(), "20", (y1Mm + oy).toString(), "30", "0", "11", (x2Mm + ox).toString(), "21", (y2Mm + oy).toString(), "31", "0");
        dxf.push("0", "LINE", "8", "03_WALLS", "10", (x1Mm - ox).toString(), "20", (y1Mm - oy).toString(), "30", "0", "11", (x2Mm - ox).toString(), "21", (y2Mm - oy).toString(), "31", "0");
      }
    });

    // Flow Routes
    (layoutData.flows || []).forEach(f => {
      if (f.points && f.points.length >= 2) {
        for (let i = 0; i < f.points.length - 1; i++) {
          const px1 = f.points[i].x * 1000;
          const py1 = (TOTAL_H_M - f.points[i].y) * 1000;
          const px2 = f.points[i + 1].x * 1000;
          const py2 = (TOTAL_H_M - f.points[i + 1].y) * 1000;
          dxf.push("0", "LINE", "8", "11_FLOW_ROUTES", "10", px1.toString(), "20", py1.toString(), "30", "0", "11", px2.toString(), "21", py2.toString(), "31", "0");
        }
      }
    });

    // Equipment & Components
    const allEq = [...(layoutData.equipment || []), ...(layoutData.equipment_2f || [])];
    allEq.forEach(eq => {
      const xMm = eq.x * 1000;
      const yMm = (TOTAL_H_M - eq.y - eq.height) * 1000;
      const wMm = eq.width * 1000;
      const hMm = eq.height * 1000;
      const cat = eq.category || "Equipment";
      const layer = cat === "Door" || cat === "Window" ? "12_ARCH_DOORS_WINDOWS" :
                    cat === "Furniture" ? "13_FURNITURE" : "05_EQUIPMENT_1F";

      dxf.push("0", "POLYLINE", "8", layer, "66", "1", "70", "1");
      dxf.push("0", "VERTEX", "8", layer, "10", xMm.toString(), "20", yMm.toString(), "30", "0");
      dxf.push("0", "VERTEX", "8", layer, "10", (xMm + wMm).toString(), "20", yMm.toString(), "30", "0");
      dxf.push("0", "VERTEX", "8", layer, "10", (xMm + wMm).toString(), "20", (yMm + hMm).toString(), "30", "0");
      dxf.push("0", "VERTEX", "8", layer, "10", xMm.toString(), "20", (yMm + hMm).toString(), "30", "0");
      dxf.push("0", "SEQEND");

      dxf.push("0", "TEXT", "8", "07_TEXT", "10", (xMm + wMm / 2).toString(), "20", (yMm + hMm / 2).toString(), "30", "0", "40", "250", "1", eq.code);
    });

    dxf.push("0", "ENDSEC", "0", "EOF");

    const dxfBlob = new Blob([dxf.join("\n")], { type: "application/dxf" });
    const url = URL.createObjectURL(dxfBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `chin_chun_layout_${currentFloor}.dxf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  // Launch app when DOM is ready
  document.addEventListener("DOMContentLoaded", init);
})();
