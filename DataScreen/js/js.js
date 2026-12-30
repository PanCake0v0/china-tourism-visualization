$(window).load(function () { $(".loading").fadeOut() })
$(function () {
    echarts_1();
    echarts_4()
    echarts_31()
    function echarts_1() {
        // 基于准备好的dom，初始化echarts实例
        var myChart = echarts.init(document.getElementById('echart1'));
        var data = [{
            title: '**省'
        },
        ['本周（百分比/%）'],
        [{
            name: '自驾',
            max: 70
        }, {
            name: '跟团',
            max: 70
        }, {
            name: '飞机',
            max: 70
        }, {
            name: '高铁',
            max: 70
        }, {
            name: '火车',
            max: 70
        }],
        [21, 31, 7, 13, 28],
        ]
        option = {
            animation: true,
            color: ['#9DD060', '#35C96E', '#4DCEF8'],

            tooltip: {
            },

            radar: {
                center: ['50%', '50%'],
                radius: ["25%", "70%"],

                name: {
                    textStyle: {
                        color: '#72ACD1'
                    }
                },

                splitLine: {

                    lineStyle: {

                        color: 'rgba(255,255,255,.0',

                        width: 2

                    }

                },
                axisLine: {
                    lineStyle: {
                        color: 'rgba(255,255,255,0.2)',
                        width: 1,
                        type: 'dotted'

                    },

                },
                splitArea: {
                    areaStyle: {
                        color: ['rgba(255,255,255,.1)', 'rgba(255,255,255,0)']
                    }
                },
                indicator: data[2]
            },
            series: [{
                name: '',
                type: 'radar',
                data: [{
                    areaStyle: {
                        normal: {
                            opacity: 0.3,
                        }
                    },
                    value: data[3],
                    name: data[1][0]
                },
                {
                    areaStyle: {
                        normal: {
                            opacity: 0.3,
                        }
                    },
                    value: data[4],
                    name: data[1][1]
                },
                {
                    areaStyle: {
                        normal: {
                            opacity: 0.3,
                        }
                    },
                    value: data[5],
                    name: data[1][2]
                }
                ]
            }]
        };
        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        window.addEventListener("resize", function () {
            myChart.resize();
        });
    }
    function echarts_4() {
        // 基于准备好的dom，初始化echarts实例
        var myChart = echarts.init(document.getElementById('echart4'));
        var myChart2 = echarts.init(document.getElementById('echart3'));
        option = {
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'shadow'
                },
                show: false
            },
            legend: {
                data: ['2023', '2024',],

                top: '2%',
                textStyle: {
                    color: "rgba(255,255,255,.5)",
                    fontSize: '12',

                },
                itemWidth: 12,
                itemHeight: 12,
                itemGap: 35
            },
            grid: {
                left: '0%',
                top: '40px',
                right: '0%',
                bottom: '0%',
                containLabel: true
            },
            xAxis: [{
                type: 'category',
                data: ['第一季度', '第二季度', '第三季度', '第四季度'],
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: "rgba(255,255,255,.1)",
                        width: 1,
                        type: "solid"
                    },
                },
                axisTick: {
                    show: false,
                },
                axisLabel: {
                    interval: 0,
                    show: true,
                    splitNumber: 15,
                    textStyle: {
                        color: "rgba(255,255,255,.6)",
                        fontSize: '14',
                    },
                },
            }],
            yAxis: [{
                type: 'value',
                axisLabel: {
                    show: false,
                    textStyle: {
                        color: "rgba(255,255,255,.6)",
                        fontSize: '14',
                    },
                },
                axisTick: {
                    show: false,
                },
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: "rgba(255,255,255,.1)",
                        width: 1,
                        type: "solid"
                    },
                },
                splitLine: {
                    lineStyle: {
                        color: "rgba(255,255,255,.1)",
                    }
                }
            }],
            series: [{
                name: '2023',
                type: 'bar',
                data: [12.1,11.6,12.9,12.1],
                barWidth: '20%',
                itemStyle: {
                    normal: {
                        color: '#2f89cf',
                        opacity: 1,
                        barBorderRadius: 5,
                    }
                }
            }, {
                name: '2024',
                type: 'bar',
                data: [12.1],
                barWidth: '20%',
                itemStyle: {
                    normal: {
                        color: '#62c98d',
                        opacity: 1,
                        barBorderRadius: 5,
                    }
                }
            }],
            tooltip: {  // 添加 tooltip 配置
                trigger: 'axis',
                axisPointer: {
                    type: 'shadow'
                }
            }
        };
        option2 = {
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'shadow'
                },
                show: true, // 显示 tooltip
            },
            legend: {
                data: ['2023年', '2024年'],
                top: '5%',
                textStyle: {
                    color: "#fff",
                    fontSize: '12',
                },
                itemGap: 35
            },
            grid: {
                left: '0%',
                top: '40px',
                right: '0%',
                bottom: '0',
                containLabel: true
            },
            xAxis: [{
                type: 'category',
                data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: "rgba(255,255,255,.1)",
                        width: 1,
                        type: "solid"
                    },
                },
                axisTick: {
                    show: false,
                },
                axisLabel: {
                    interval: 0,
                    // rotate:50,
                    show: true,
                    splitNumber: 5,
                    textStyle: {
                        color: "rgba(255,255,255,.6)",
                        fontSize: '12',
                    },
                },
            }],
            yAxis: [{
                type: 'value',
                axisLabel: {
                    show: true,
                    textStyle: {
                        color: "rgba(255,255,255,.6)",
                        fontSize: '12',
                    },
                },
                axisTick: {
                    show: false,
                },
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: "rgba(255,255,255,.1	)",
                        width: 1,
                        type: "solid"
                    },
                },
                splitLine: {
                    lineStyle: {
                        color: "rgba(255,255,255,.1)",
                    }
                }
            }],
            series: [{
                name: '2023年',
                type: 'line',
                smooth: true,
                data: [2.1,3.2,3.7,4.0,4.6,3.9,4.4,4.5,3.9,4.3,3.8,4.0], 
                itemStyle: {
                    normal: {
                        color: '#2f89cf',
                        opacity: 1,
                        barBorderRadius: 5,
                    }
                }
            }, {
                name: '2024年',
                type: 'line',
                smooth: true,
                data: [3.2,4.8,4.0], 
                barWidth: '15',
                itemStyle: {
                    normal: {
                        color: '#62c98d',
                        opacity: 1,
                        barBorderRadius: 5,
                    }
                }
            }],
        };

        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option2);
        myChart2.setOption(option);
        window.addEventListener("resize", function () {
            myChart.resize();
        });
    }

    //原来的最下
    //     function echarts_31() {
    //         // 基于准备好的dom，初始化echarts实例
    //         var myChart = echarts.init(document.getElementById('fb01'));
    //         var myChart2 = echarts.init(document.getElementById('fb02'));
    //         var myChart3 = echarts.init(document.getElementById('fb03'));
    //         var myChart4 = echarts.init(document.getElementById('fb04'));
    //         var myChart5 = echarts.init(document.getElementById('myd1'));

    //         var myChart7 = echarts.init(document.getElementById('sysx'));
    //         option = {
    //             tooltip: {
    //                 trigger: 'item',
    //                 formatter: "{a} <br/>{b}: {c} ({d}%)",
    //                 position: function (p) {   //其中p为当前鼠标的位置
    //                     return [p[0] + 10, p[1] - 10];
    //                 }
    //             },
    //             legend: {
    //                 orient: 'vertical',
    //                 top: '25%',
    //                 right: 0,
    //                 itemWidth: 10,
    //                 itemHeight: 10,
    //                 data: ['20-29岁', '30-39岁', '40-49岁', '50岁以上'],
    //                 textStyle: {
    //                     color: 'rgba(255,255,255,.5)',
    //                     fontSize: '12',
    //                 }
    //             },
    //             series: [
    //                 {
    //                     name: '年龄分布',
    //                     type: 'pie',
    //                     center: ['35%', '50%'],
    //                     radius: ['40%', '50%'],
    //                     color: ['#62c98d', '#2f89cf', '#4cb9cf', '#e0c828', '#e58c00', '#eb295b'],
    //                     label: { show: false },
    //                     labelLine: { show: false },
    //                     data: [

    //                         { value: 4, name: '20-29岁' },
    //                         { value: 2, name: '30-39岁' },
    //                         { value: 2, name: '40-49岁' },
    //                         { value: 1, name: '50岁以上' },
    //                     ]
    //                 }
    //             ]
    //         };
    //         option2 = {
    //             tooltip: {
    //                 trigger: 'item',
    //                 formatter: "{a} <br/>{b}: {c} ({d}%)",
    //                 position: function (p) {   //其中p为当前鼠标的位置
    //                     return [p[0] + 10, p[1] - 10];
    //                 }
    //             },
    //             legend: {
    //                 orient: 'vertical',
    //                 top: '25%',
    //                 right: '8%',
    //                 itemWidth: 10,
    //                 itemHeight: 10,
    //                 data: ['博士', '硕士', '本科', '专科'],
    //                 textStyle: {
    //                     color: 'rgba(255,255,255,.5)',
    //                     fontSize: '12',
    //                 }
    //             },
    //             series: [
    //                 {
    //                     name: '学历构成',
    //                     type: 'pie',
    //                     center: ['40%', '50%'],
    //                     radius: ['40%', '50%'],
    //                     color: ['#62c98d', '#2f89cf', '#4cb9cf', '#e0c828', '#e58c00', '#eb295b'],
    //                     label: { show: false },
    //                     labelLine: { show: false },
    //                     data: [
    //                         { value: 10, name: '博士' },
    //                         { value: 20, name: '硕士' },
    //                         { value: 30, name: '本科' },
    //                         { value: 40, name: '专科' },

    //                     ]
    //                 }
    //             ]
    //         };
    //         option3 = {
    //             tooltip: {
    //                 trigger: 'item',
    //                 formatter: "{a} <br/>{b}: {c} ({d}%)",
    //                 position: function (p) {   //其中p为当前鼠标的位置
    //                     return [p[0] + 10, p[1] - 10];
    //                 }
    //             },
    //             legend: {
    //                 orient: 'vertical',
    //                 top: 'center',
    //                 right: 0,
    //                 itemWidth: 10,
    //                 itemHeight: 10,
    //                 data: ['数据分门别类', '数据关系部门', '今日数据交易'],
    //                 textStyle: {
    //                     color: 'rgba(255,255,255,.5)',
    //                     fontSize: '12',
    //                 }
    //             },
    //             series: [
    //                 {
    //                     name: '数据',
    //                     type: 'pie',
    //                     center: ['35%', '50%'],
    //                     radius: ['40%', '50%'],
    //                     color: ['#62c98d', '#2f89cf', '#4cb9cf', '#e0c828', '#e58c00', '#eb295b'],
    //                     label: { show: false },
    //                     labelLine: { show: false },
    //                     data: [

    //                         { value: 4, name: '数据分门别类' },
    //                         { value: 2, name: '数据关系部门' },
    //                         { value: 2, name: '今日数据交易' },
    //                     ]
    //                 }
    //             ]
    //         };
    //         option4 = {
    //             tooltip: {
    //                 trigger: 'item',
    //                 formatter: "{a} <br/>{b}: {c} ({d}%)",
    //                 position: function (p) {   //其中p为当前鼠标的位置
    //                     return [p[0] + 10, p[1] - 10];
    //                 }
    //             },
    //             legend: {
    //                 orient: 'vertical',
    //                 top: 'center',
    //                 right: '8%',
    //                 itemWidth: 10,
    //                 itemHeight: 10,
    //                 data: ['零销类', '服务类', '销售类', '软件类', '硬件类', '其它类'],
    //                 textStyle: {
    //                     color: 'rgba(255,255,255,.5)',
    //                     fontSize: '12',
    //                 }
    //             },
    //             series: [
    //                 {
    //                     name: '业务分类',
    //                     type: 'pie',
    //                     center: ['40%', '50%'],
    //                     radius: ['40%', '50%'],
    //                     color: ['#62c98d', '#2f89cf', '#4cb9cf', '#e0c828', '#e58c00', '#eb295b'],
    //                     label: { show: false },
    //                     labelLine: { show: false },
    //                     data: [
    //                         { value: 10, name: '零销类' },
    //                         { value: 20, name: '服务类' },
    //                         { value: 30, name: '销售类' },
    //                         { value: 40, name: '软件类' },
    //                         { value: 50, name: '硬件类' },
    //                         { value: 60, name: '其它类' },
    //                     ]
    //                 }
    //             ]
    //         };
    //         option5 = {
    //             grid: {
    //                 left: '0',
    //                 right: '0',
    //                 top: '10%',
    //                 bottom: '24%',
    //                 //containLabel: true
    //             },
    //             legend: {
    //                 data: ['等待', '已办人数', '已办业务'],
    //                 bottom: 0,
    //                 itemWidth: 10,
    //                 itemHeight: 10,
    //                 textStyle: {
    //                     color: "#fff",
    //                     fontSize: '10',

    //                 },

    //                 itemGap: 5
    //             },
    //             tooltip: {
    //                 show: "true",
    //                 trigger: 'item'
    //             },
    //             yAxis: {
    //                 type: 'value',
    //                 show: false,
    //             },
    //             xAxis: [{
    //                 type: 'category',
    //                 axisTick: {
    //                     show: false
    //                 },
    //                 axisLine: {
    //                     show: true,
    //                     lineStyle: {
    //                         color: '#363e83',
    //                     }
    //                 },
    //                 axisLabel: {
    //                     show: false,
    //                     //   inside: true,
    //                     textStyle: {
    //                         color: "rgba(255,255,255,1)",
    //                         fontWeight: 'normal',
    //                         fontSize: '12',
    //                     },
    //                     // formatter:function(val){
    //                     //     return val.split("").join("\n")
    //                     // },
    //                 },
    //                 data: ['业务办量统计']
    //             }

    //             ],
    //             series: [
    //                 {
    //                     name: '等待',
    //                     type: 'bar',
    //                     barWidth: '20',

    //                     itemStyle: {
    //                         normal: {
    //                             show: true,
    //                             color: '#20aa92',
    //                             barBorderRadius: 50,
    //                             borderWidth: 0,
    //                         }
    //                     },
    //                     zlevel: 2,
    //                     barGap: '100%',
    //                     data: [20],
    //                     label: {
    //                         formatter: "{c}人",
    //                         show: true,
    //                         position: 'top',
    //                         textStyle: {
    //                             fontSize: 12,
    //                             color: 'rgba(255,255,255,.6)',
    //                         }
    //                     },
    //                 },
    //                 {
    //                     name: '已办人数',
    //                     type: 'bar',
    //                     itemStyle: {
    //                         normal: {
    //                             show: true,
    //                             color: '#f4664e',
    //                             barBorderRadius: 50,
    //                             borderWidth: 0,
    //                         }
    //                     },
    //                     zlevel: 2,
    //                     barWidth: '20',
    //                     data: [40],
    //                     label: {
    //                         formatter: "{c}人",
    //                         show: true,
    //                         position: 'top',
    //                         textStyle: {
    //                             fontSize: 12,
    //                             color: 'rgba(255,255,255,.6)',
    //                         }
    //                     },
    //                 },
    //                 {
    //                     name: '已办业务',
    //                     type: 'bar',
    //                     itemStyle: {
    //                         normal: {
    //                             show: true,
    //                             color: '#0c93dc',
    //                             barBorderRadius: 50,
    //                             borderWidth: 0,
    //                         }
    //                     },
    //                     zlevel: 2,
    //                     barWidth: '20',
    //                     data: [127],
    //                     label: {
    //                         formatter: "{c}份",
    //                         show: true,
    //                         position: 'top',
    //                         textStyle: {
    //                             fontSize: 12,
    //                             color: 'rgba(255,255,255,.6)',
    //                         }
    //                     },
    //                 },

    //             ]
    //         };

    //         option7 = {
    //             //  backgroundColor: '#00265f',
    //             tooltip: {
    //                 trigger: 'axis',
    //                 axisPointer: {
    //                     type: 'shadow'
    //                 }
    //             },
    //             grid: {
    //                 left: '0%',
    //                 top: '10px',
    //                 right: '0%',
    //                 bottom: '0',
    //                 containLabel: true
    //             },
    //             xAxis: [{
    //                 type: 'category',
    //                 data: ['1月', '2月', '3月', '4月', '5月', '6月'],
    //                 axisLine: {
    //                     show: true,
    //                     lineStyle: {
    //                         color: "rgba(255,255,255,.1)",
    //                         width: 1,
    //                         type: "solid"
    //                     },
    //                 },
    //                 axisTick: {
    //                     show: false,
    //                 },
    //                 axisLabel: {
    //                     interval: 0,
    //                     // rotate:50,
    //                     show: true,
    //                     splitNumber: 5,
    //                     textStyle: {
    //                         color: "rgba(255,255,255,.6)",
    //                         fontSize: '12',
    //                     },
    //                 },
    //             }],
    //             yAxis: [{
    //                 type: 'value',
    //                 axisLabel: {
    //                     //formatter: '{value} %'
    //                     show: true,
    //                     textStyle: {
    //                         color: "rgba(255,255,255,.6)",
    //                         fontSize: '12',
    //                     },
    //                 },
    //                 axisTick: {
    //                     show: false,
    //                 },
    //                 axisLine: {
    //                     show: true,
    //                     lineStyle: {
    //                         color: "rgba(255,255,255,.1	)",
    //                         width: 1,
    //                         type: "solid"
    //                     },
    //                 },
    //                 splitLine: {
    //                     show: false,
    //                     lineStyle: {
    //                         color: "rgba(255,255,255,.1)",
    //                     }
    //                 }
    //             }],
    //             series: [{
    //                 name: '2017年',
    //                 type: 'line',
    //                 //smooth: true,
    //                 data: [2, 6, 3, 8, 5, 8],

    //                 itemStyle: {
    //                     normal: {
    //                         color: '#2f89cf',
    //                         opacity: 1,

    //                         barBorderRadius: 5,
    //                     }
    //                 }
    //             }
    //             ]
    //         };
    //         // 使用刚指定的配置项和数据显示图表。
    //         myChart.setOption(option);
    //         myChart2.setOption(option2);
    //         myChart3.setOption(option3);
    //         myChart4.setOption(option4);
    //         myChart5.setOption(option5);

    //         myChart7.setOption(option7);
    //         window.addEventListener("resize", function () {
    //             myChart.resize();
    //             myChart7.resize();
    //             myChart2.resize();
    //             myChart3.resize();
    //             myChart4.resize();
    //             myChart5.resize();

    //         });
    //     }
    // })



    //重新做最下
    function echarts_31() {
        // 基于准备好的dom，初始化echarts实例
        var myChart = echarts.init(document.getElementById('fb01'));
        //var myChart2 = echarts.init(document.getElementById('fb02'));
        // var myChart3 = echarts.init(document.getElementById('fb03'));
        // var myChart4 = echarts.init(document.getElementById('fb04'));
        var myChart2 = echarts.init(document.getElementById('myd1'));

        var myChart3 = echarts.init(document.getElementById('sysx'));
        option = {
            tooltip: {
                trigger: 'item',
                formatter: "{a} <br/>{b}:{d}%", //显示
                position: function (p) { //其中p为当前鼠标的位置
                    return [p[0] + 10, p[1] - 10];
                }
            },
            legend: {
                orient: 'vertical',
                top: '25%',
                right: 0,
                itemWidth: 10,
                itemHeight: 10,
                data: ['旅游', '数码产品', '保健养生', '运动健身', '文化娱乐', '养宠物'],
                textStyle: {
                    color: 'rgba(255,255,255,.5)',
                    fontSize: '12',
                }
            },
            series: [{
                name: '调研显示',
                type: 'pie',
                center: ['35%', '50%'],
                radius: ['40%', '50%'],
                color: ['#62c98d', '#2f89cf', '#4cb9cf', '#e0c828', '#e58c00', '#eb295b'],
                label: { show: false },
                labelLine: { show: false },
                data: [
                    { value: 20, name: '旅游' },
                    { value: 15, name: '数码产品' },
                    { value: 13, name: '保健养生' },
                    { value: 12, name: '运动健身' },
                    { value: 10, name: '文化娱乐' },
                    { value: 7, name: '养宠物' },
                ]
            }]
        };
        //不需要保留
        /* option2 = {
              tooltip: {
                  trigger: 'item',
                  formatter: "{a} <br/>{b}: {c} ({d}%)",
                  position: function (p) {   //其中p为当前鼠标的位置
                      return [p[0] + 10, p[1] - 10];
                  }
              },
              legend: {
                  orient: 'vertical',
                  top: '25%',
                  right: '8%',
                  itemWidth: 10,
                  itemHeight: 10,
                  data: ['博士', '硕士', '本科', '专科'],
                  textStyle: {
                      color: 'rgba(255,255,255,.5)',
                      fontSize: '12',
                  }
              },
              series: [
                  {
                      name: '学历构成',
                      type: 'pie',
                      center: ['40%', '50%'],
                      radius: ['40%', '50%'],
                      color: ['#62c98d', '#2f89cf', '#4cb9cf', '#e0c828', '#e58c00', '#eb295b'],
                      label: { show: false },
                      labelLine: { show: false },
                      data: [
                          { value: 10, name: '博士' },
                          { value: 20, name: '硕士' },
                          { value: 30, name: '本科' },
                          { value: 40, name: '专科' },
      
                      ]
                  }
              ]
          };
          //不需要保留
          option3 = {
              tooltip: {
                  trigger: 'item',
                  formatter: "{a} <br/>{b}: {c} ({d}%)",
                  position: function (p) {   //其中p为当前鼠标的位置
                      return [p[0] + 10, p[1] - 10];
                  }
              },
              legend: {
                  orient: 'vertical',
                  top: 'center',
                  right: 0,
                  itemWidth: 10,
                  itemHeight: 10,
                  data: ['数据分门别类', '数据关系部门', '今日数据交易'],
                  textStyle: {
                      color: 'rgba(255,255,255,.5)',
                      fontSize: '12',
                  }
              },
              series: [
                  {
                      name: '数据',
                      type: 'pie',
                      center: ['35%', '50%'],
                      radius: ['40%', '50%'],
                      color: ['#62c98d', '#2f89cf', '#4cb9cf', '#e0c828', '#e58c00', '#eb295b'],
                      label: { show: false },
                      labelLine: { show: false },
                      data: [
      
                          { value: 4, name: '数据分门别类' },
                          { value: 2, name: '数据关系部门' },
                          { value: 2, name: '今日数据交易' },
                      ]
                  }
              ]
          };
          //4不需要保留
          option4 = {
              tooltip: {
                  trigger: 'item',
                  formatter: "{a} <br/>{b}: {c} ({d}%)",
                  position: function (p) {   //其中p为当前鼠标的位置
                      return [p[0] + 10, p[1] - 10];
                  }
              },
              legend: {
                  orient: 'vertical',
                  top: 'center',
                  right: '8%',
                  itemWidth: 10,
                  itemHeight: 10,
                  data: ['零销类', '服务类', '销售类', '软件类', '硬件类', '其它类'],
                  textStyle: {
                      color: 'rgba(255,255,255,.5)',
                      fontSize: '12',
                  }
              },
              series: [
                  {
                      name: '业务分类',
                      type: 'pie',
                      center: ['40%', '50%'],
                      radius: ['40%', '50%'],
                      color: ['#62c98d', '#2f89cf', '#4cb9cf', '#e0c828', '#e58c00', '#eb295b'],
                      label: { show: false },
                      labelLine: { show: false },
                      data: [
                          { value: 10, name: '零销类' },
                          { value: 20, name: '服务类' },
                          { value: 30, name: '销售类' },
                          { value: 40, name: '软件类' },
                          { value: 50, name: '硬件类' },
                          { value: 60, name: '其它类' },
                      ]
                  }
              ]
          };
          */
        //柱状图需要保留
        option2 = {
            grid: {
                left: '0',
                right: '0',
                top: '10%',
                bottom: '24%',
                //containLabel: true
            },
            legend: {
                data: ['幼儿', '成人', '老人'],
                bottom: 0,
                itemWidth: 10,
                itemHeight: 10,
                textStyle: {
                    color: "#fff",
                    fontSize: '10',

                },

                itemGap: 5
            },
            tooltip: {
                show: "true",
                trigger: 'item'
            },
            yAxis: {
                type: 'value',
                show: false,
            },
            xAxis: [{
                type: 'category',
                axisTick: {
                    show: false
                },
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: '#363e83',
                    }
                },
                axisLabel: {
                    show: false,
                    //   inside: true,
                    textStyle: {
                        color: "rgba(255,255,255,1)",
                        fontWeight: 'normal',
                        fontSize: '12',
                    },
                    // formatter:function(val){
                    //     return val.split("").join("\n")
                    // },
                },
                data: ['出行百分比']
            }

            ],
            series: [
                {
                    name: '幼儿',
                    type: 'bar',
                    barWidth: '20',

                    itemStyle: {
                        normal: {
                            show: true,
                            color: '#20aa92',
                            barBorderRadius: 50,
                            borderWidth: 0,
                        }
                    },
                    zlevel: 2,
                    barGap: '100%',
                    data: [20],
                    label: {
                        formatter: "{c}%",
                        show: true,
                        position: 'top',
                        textStyle: {
                            fontSize: 12,
                            color: 'rgba(255,255,255,.6)',
                        }
                    },
                },
                {
                    name: '成人',
                    type: 'bar',
                    itemStyle: {
                        normal: {
                            show: true,
                            color: '#f4664e',
                            barBorderRadius: 50,
                            borderWidth: 0,
                        }
                    },
                    zlevel: 2,
                    barWidth: '20',
                    data: [58],
                    label: {
                        formatter: "{c}%",
                        show: true,
                        position: 'top',
                        textStyle: {
                            fontSize: 12,
                            color: 'rgba(255,255,255,.6)',
                        }
                    },
                },
                {
                    name: '老人',
                    type: 'bar',
                    itemStyle: {
                        normal: {
                            show: true,
                            color: '#0c93dc',
                            barBorderRadius: 50,
                            borderWidth: 0,
                        }
                    },
                    zlevel: 2,
                    barWidth: '20',
                    data: [32],
                    label: {
                        formatter: "{c}%",
                        show: true,
                        position: 'top',
                        textStyle: {
                            fontSize: 12,
                            color: 'rgba(255,255,255,.6)',
                        }
                    },
                },

            ]
        };
        //曲线图需要保留
        option3 = {
            //  backgroundColor: '#00265f',
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'shadow'
                },
                show: false
            },
            grid: {
                left: '0%',
                top: '10px',
                right: '0%',
                bottom: '0',
                containLabel: true
            },
            xAxis: [{
                type: 'category',
                data: ['1月', '2月', '3月', '4月', '5月', '6月','7月','8月','9月','10月','11月','12月',],
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: "rgba(255,255,255,.1)",
                        width: 1,
                        type: "solid"
                    },
                },
                axisTick: {
                    show: true,
                },
                axisLabel: {
                    interval: 0,
                    // rotate:50,
                    show: true,
                    splitNumber: 5,
                    textStyle: {
                        color: "rgba(255,255,255,.6)",
                        fontSize: '12',
                    },
                },
            }],
            yAxis: [{
                type: 'value',
                axisLabel: {
                    //formatter: '{value} %'
                    show: false,
                    textStyle: {
                        color: "rgba(255,255,255,.6)",
                        fontSize: '12',
                    },
                },
                axisTick: {
                    show: false,
                },
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: "rgba(255,255,255,.1	)",
                        width: 1,
                        type: "solid"
                    },
                },
                splitLine: {
                    show: false,
                    lineStyle: {
                        color: "rgba(255,255,255,.1)",
                    }
                }
            }],
            series: [{
                name: '2023年',
                type: 'line',
                //smooth: true,
                data: [2.5, 3, 7, 8, 10, 8,9,11,10,12,10,9],

                itemStyle: {
                    normal: {
                        color: '#2f89cf',
                        opacity: 1,

                        barBorderRadius: 5,
                    }
                }
            }
            ]
        };
        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        myChart2.setOption(option2);
        myChart3.setOption(option3);
        /*myChart4.setOption(option4);
        myChart5.setOption(option5);
    
        myChart7.setOption(option7);*/
        window.addEventListener("resize", function () {
            myChart.resize();

            myChart2.resize();
            myChart3.resize();
            /* myChart4.resize();
             myChart5.resize();
             myChart7.resize();*/
        });
    }
})

















