import React, { useState } from "react";
import Layout from "../components/Layout";
import { Col, Row, Button, Dropdown } from "react-bootstrap";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Doughnut, Chart } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Home = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("Last year");
  const [weekFilter, setWeekFilter] = useState("This week");

  const primaryColor = "#1B4471";
  const secondaryColor = "#8FBBE5";
  const mediumBlue = "#317EC6";

  const cardBg = "#E5EEF9";
  const darkCardBg = "#1D4075";
  const sparklineColor = "#93C5FD";
  const gridLineColor = "#cbd5e1";

  const outerColor = "#317EC6";
  const middleColor = "#1B4471";
  const innerColor = "#8FBBE5";
  const trackColor = "#e2e8f0";

  const toggleStyle = {
    backgroundColor: "transparent",
    border: "none",
    borderBottom: "1px solid #1D4075",
    borderRadius: "0",
    color: "#333",
    padding: "0 10px 5px 0",
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100px",
  };
  const mainChartData = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    datasets: [
      {
        type: "bar",
        label: "Projects",
        data: [34, 45, 25, 55, 60, 18, 12, 78, 48, 65, 18, 34],
        backgroundColor: (context) => {
          return context.dataIndex === 7 ? mediumBlue : secondaryColor;
        },
        borderRadius: 4,
        barPercentage: 0.6,
        order: 2,
        barThickness: 40,
      },
      {
        type: "line",
        label: "Threshold",
        data: Array(12).fill(78),
        borderColor: "#1D4075",
        borderWidth: 1,
        borderDash: [5, 5],
        pointRadius: 0,
        order: 1,
      },
    ],
  };

  const mainChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: true } },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#666", font: { size: 12 } },
        border: { display: false },
      },
      y: {
        max: 90,
        grid: { display: false },
        ticks: { color: "#666", stepSize: 10, padding: 10 },
        border: { display: false },
      },
    },
  };

  // ==========================================
  // 2. SPARKLINE CHART
  // ==========================================
  const sparklineData = {
    labels: Array(21).fill(""),
    datasets: [
      {
        data: [
          30, 50, 20, 60, 30, 50, 20, 45, 30, 55, 20, 60, 40, 25, 50, 65, 40,
          20, 55, 30, 50,
        ],
        backgroundColor: (context) =>
          context.dataIndex === 15 ? mediumBlue : sparklineColor,
        borderRadius: 2,
        barPercentage: 0.6,
        categoryPercentage: 1,
      },
    ],
  };
  const sparklineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: { x: { display: false }, y: { display: false } },
  };

  // ==========================================
  const teamPerfData = {
    labels: ["Sat", "Fri", "Thu", "Wed", "Tue", "Mon"],
    datasets: [
      {
        label: "Team A",
        data: [80, 60, 25, 95, 50, 75],
        backgroundColor: secondaryColor,
        borderRadius: 20,
        barThickness: 8,
      },
      {
        label: "Team B",
        data: [65, 45, 20, 85, 40, 65],
        backgroundColor: primaryColor,
        borderRadius: 20,
        barThickness: 8,
      },
      {
        label: "Team C",
        data: [50, 35, 15, 65, 35, 50],
        backgroundColor: mediumBlue,
        borderRadius: 20,
        barThickness: 8,
      },
    ],
  };

  const teamPerfOptions = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: {
        display: true,
        min: 0,
        max: 100,
        grid: { color: "#27548eff", drawBorder: false },
      },
      y: {
        grid: { display: false, drawBorder: false },
        ticks: {
          color: primaryColor,
          font: { weight: "bold", size: 12 },
          crossAlign: "far",
        },
        border: { display: false },
      },
    },
    barPercentage: 0.8,
    categoryPercentage: 0.6,
  };
  // ==========================================
  const createRingData = (value, color) => ({
    datasets: [
      {
        data: [value, 100 - value],
        backgroundColor: [color, "#ffff"],
        borderWidth: 0,
        circumference: 360,
        rotation: -90,
      },
    ],
  });
  const outerRingData = createRingData(75, outerColor);
  const middleRingData = createRingData(60, middleColor);
  const innerRingData = createRingData(40, innerColor);

  const ringOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "85%",
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    animation: { animateScale: true },
  };

  // ==========================================
  const mainDonutData = {
    datasets: [
      {
        data: [60, 40],
        backgroundColor: ["#1D4075", "#BFDBFE"],
        borderWidth: 0,
        cutout: "82%",
      },
    ],
  };

  // 5b. Bottom Right - Inspection (Thin)
  const inspectionData = {
    datasets: [
      {
        data: [65, 35],
        backgroundColor: ["#317EC6", "#BFDBFE"],
        borderWidth: 0,
      },
    ],
  };

  // 5c. Bottom Right - Incident (Thick + Dot)
  const incidentData = {
    datasets: [
      {
        data: [65, 35],
        backgroundColor: ["#317EC6", "#BFDBFE"],
        borderWidth: 0,
        cutout: "70%",
      },
    ],
  };

  // 5d. Bottom Right - Projects (Pie)
  const projectsData = {
    datasets: [
      {
        data: [65, 35],
        backgroundColor: ["#1B4471", "#317EC6"],
        borderWidth: 0,
      },
    ],
  };

  return (
    <Layout>
      {/* <div className="mainWrapper"> */}
      <Row className="g-4 mb-4">
        <Col md={8}>
          <div
            style={{
              backgroundColor: cardBg,
              borderRadius: "20px",
              padding: "25px",
              height: "420px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            }}
          >
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="d-flex align-items-center">
                <h5
                  style={{
                    color: primaryColor,
                    margin: 0,
                    fontWeight: "bold",
                  }}
                >
                  Total Projects
                </h5>
                <Dropdown className="ms-4">
                  <Dropdown.Toggle variant="light" style={toggleStyle}>
                    {selectedPeriod}
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item
                      onClick={() => setSelectedPeriod("Last year")}
                    >
                      Last year
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
              <Button
                style={{
                  backgroundColor: primaryColor,
                  borderRadius: "20px",
                  padding: "8px 25px",
                  border: "none",
                }}
              >
                Download
              </Button>
            </div>
            <div style={{ height: "300px" }}>
              <Chart
                type="bar"
                data={mainChartData}
                options={mainChartOptions}
              />
            </div>
          </div>
        </Col>

        <Col md={4}>
          <div
            style={{
              backgroundColor: cardBg,
              borderRadius: "20px",
              padding: "30px",
              height: "420px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "180px",
                height: "180px",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: "10%",
                  backgroundColor: "#317EC6",
                  borderRadius: "50%",
                  zIndex: 0,
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                }}
              ></div>
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  zIndex: 2,
                  color: "#fff",
                  fontSize: "28px",
                  fontWeight: "bold",
                }}
              >
                60%
              </div>
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  height: "100%",
                  width: "100%",
                }}
              >
                <Doughnut
                  data={mainDonutData}
                  options={{ ...ringOptions, cutout: "85%" }}
                />
              </div>
            </div>
            <div style={{ width: "100%", marginTop: "auto" }}>
              <h6
                style={{
                  color: "#333",
                  fontWeight: "600",
                  marginBottom: "15px",
                  textAlign: "center",
                }}
              >
                Lorem Ipsum
              </h6>
              <div style={{ height: "80px" }}>
                <Bar data={sparklineData} options={sparklineOptions} />
              </div>
              <div style={{ marginTop: "5px" }}>
                <strong style={{ color: primaryColor, fontSize: "14px" }}>
                  August
                </strong>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      <Row className="g-4">
        <Col md={6}>
          <div
            style={{
              backgroundColor: cardBg,
              borderRadius: "20px",
              padding: "25px",
              height: "360px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="d-flex align-items-center gap-3">
                <h6 style={{ color: "#555", fontWeight: "bold", margin: 0 }}>
                  Team Performance
                </h6>
                <Dropdown>
                  <Dropdown.Toggle
                    variant="light"
                    style={{
                      ...toggleStyle,
                      width: "auto",
                      borderBottom: "none",
                      fontSize: "13px",
                    }}
                  >
                    {weekFilter}
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item onClick={() => setWeekFilter("This week")}>
                      This week
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
              {/* Custom Legend */}
              <div className="d-flex gap-3">
                <div className="d-flex align-items-center gap-2">
                  <div
                    style={{
                      width: 20,
                      height: 3,
                      background: secondaryColor,
                    }}
                  ></div>
                  <span style={{ fontSize: "11px", color: "#666" }}>
                    Lorem Team
                  </span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <div
                    style={{ width: 20, height: 3, background: primaryColor }}
                  ></div>
                  <span style={{ fontSize: "11px", color: "#666" }}>
                    Lorem Team
                  </span>
                </div>
              </div>
            </div>

            <div style={{ height: "270px" }}>
              <Bar data={teamPerfData} options={teamPerfOptions} />
            </div>
          </div>
        </Col>

        <Col md={3}>
          <div
            style={{
              backgroundColor: cardBg,
              borderRadius: "20px",
              padding: "20px",
              height: "auto",
              minHeight: "360px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <h6
              style={{
                color: primaryColor,
                fontWeight: "bold",
                marginBottom: "20px",
                alignSelf: "flex-start",
                width: "100%",
                textAlign: "center",
              }}
            >
              Lorem Ipsum
            </h6>

            <div
              style={{
                position: "relative",
                width: "180px",
                height: "180px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                marginBottom: "30px",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: "180px",
                  height: "180px",
                  zIndex: 1,
                }}
              >
                <Doughnut data={outerRingData} options={ringOptions} />
              </div>
              <div
                style={{
                  position: "absolute",
                  width: "130px",
                  height: "130px",
                  zIndex: 2,
                }}
              >
                <Doughnut data={middleRingData} options={ringOptions} />
              </div>
              <div
                style={{
                  position: "absolute",
                  width: "80px",
                  height: "80px",
                  zIndex: 3,
                }}
              >
                <Doughnut data={innerRingData} options={ringOptions} />
              </div>
            </div>

            {/* Progress Bars Legend */}
            <div
              style={{
                width: "100%",
                paddingLeft: "20px",
                paddingRight: "20px",
              }}
            >
              <div style={{ marginBottom: "15px" }}>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <span
                    style={{
                      fontSize: "20px",
                      fontWeight: "bold",
                      color: primaryColor,
                    }}
                  >
                    60%
                  </span>
                  <span
                    style={{
                      fontSize: "14px",
                      color: "#333",
                      fontWeight: "600",
                    }}
                  >
                    Lorem Team
                  </span>
                </div>
                <div
                  style={{
                    width: "40%",
                    height: "4px",
                    backgroundColor: outerColor,
                  }}
                ></div>
              </div>

              <div style={{ marginBottom: "15px" }}>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <span
                    style={{
                      fontSize: "20px",
                      fontWeight: "bold",
                      color: primaryColor,
                    }}
                  >
                    60%
                  </span>
                  <span
                    style={{
                      fontSize: "14px",
                      color: "#333",
                      fontWeight: "600",
                    }}
                  >
                    Lorem Team
                  </span>
                </div>
                <div
                  style={{
                    width: "40%",
                    height: "4px",
                    backgroundColor: middleColor,
                  }}
                ></div>
              </div>
              <div>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <span
                    style={{
                      fontSize: "20px",
                      fontWeight: "bold",
                      color: primaryColor,
                    }}
                  >
                    60%
                  </span>
                  <span
                    style={{
                      fontSize: "14px",
                      color: "#333",
                      fontWeight: "600",
                    }}
                  >
                    Lorem Team
                  </span>
                </div>
                <div
                  style={{
                    width: "40%",
                    height: "4px",
                    backgroundColor: innerColor,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </Col>
        <Col md={3}>
          <div className="d-flex flex-column justify-content-between h-100 gap-3">
            <div
              style={{
                backgroundColor: darkCardBg,
                borderRadius: "15px",
                padding: "15px",
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: "15px",
              }}
            >
              <div style={{ width: "60px", height: "60px" }}>
                <Doughnut
                  data={inspectionData}
                  options={{ ...ringOptions, cutout: "90%" }}
                />
              </div>
              <div>
                <h4 style={{ color: "#fff", margin: 0, fontWeight: "bold" }}>
                  65%
                </h4>
                <span style={{ color: "#bfdbfe", fontSize: "12px" }}>
                  Inspection
                </span>
              </div>
            </div>
            <div
              style={{
                backgroundColor: "#fff",
                borderRadius: "15px",
                padding: "15px",
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: "15px",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "60px",
                  height: "60px",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "42px",
                    height: "42px",
                    background: primaryColor,
                    borderRadius: "50%",
                  }}
                ></div>
                <Doughnut
                  data={incidentData}
                  options={{ ...ringOptions, cutout: "75%" }}
                />
              </div>
              <div>
                <h4
                  style={{
                    color: primaryColor,
                    margin: 0,
                    fontWeight: "bold",
                  }}
                >
                  65%
                </h4>
                <span
                  style={{
                    color: "#666",
                    fontSize: "11px",
                    lineHeight: "1.1",
                    display: "block",
                  }}
                >
                  Incident and <br /> Deficiencies
                </span>
              </div>
            </div>
            <div
              style={{
                backgroundColor: "#fff",
                borderRadius: "15px",
                padding: "15px",
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: "15px",
              }}
            >
              <div style={{ width: "60px", height: "60px" }}>
                <Doughnut
                  data={projectsData}
                  options={{ ...ringOptions, cutout: "0%" }}
                />
              </div>
              <div>
                <h4
                  style={{
                    color: primaryColor,
                    margin: 0,
                    fontWeight: "bold",
                  }}
                >
                  65%
                </h4>
                <span style={{ color: "#666", fontSize: "12px" }}>
                  Projects
                </span>
              </div>
            </div>
          </div>
        </Col>
      </Row>
      {/* </div> */}
    </Layout>
  );
};

export default Home;
