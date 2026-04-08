import React, { useState } from 'react'
import { Container, Row, Col, Form, Button, Card, Badge, Alert, Spinner } from 'react-bootstrap'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  HiOutlineAcademicCap, 
  HiOutlineChartBar, 
  HiOutlineGlobeAlt,
  HiOutlinePresentationChartLine,
  HiOutlineSparkles,
  HiOutlineExclamationCircle,
  HiOutlineLightBulb,
  HiOutlineInformationCircle
} from 'react-icons/hi'
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function App() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState({
    study_hours: 8,
    attendance: 90,
    previous_cgpa: 3.8,
    parental_support: 4,
    ca_score: 24,
    internet_access: 1
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await axios.post(`${API_URL}/predict`, formData)
      setResult(response.data)
    } catch (err) {
      console.error(err)
      setError('Neural node unreachable. Ensure the GradeWise backend is active.')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <Container fluid className="py-5 px-lg-5">
      <Row className="justify-content-center">
        <Col lg={11} xl={10}>
          {/* Rebranded Header Section */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-5"
          >
            <div className="d-flex flex-column align-items-center mb-3">
              <motion.img 
                src="/logo.svg" 
                alt="GradeWise Logo" 
                style={{ width: '100px', height: '100px' }}
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
              />
              <h1 className="display-3 fw-black text-white m-0 tracking-tight mt-3">
                Grade<span className="text-gold academic-font">Wise</span>
              </h1>
              <Badge bg="gold-glow" className="text-gold mt-2 px-3 py-2 border border-gold border-opacity-30 rounded-pill uppercase tracking-widest smaller">
                Intelligence Upgrade v2.0
              </Badge>
            </div>
            <p className="text-slate lead mx-auto mt-4" style={{ maxWidth: '750px' }}>
              The high-precision academic classifier powered by Deep Learning. GradeWise analyzes multi-dimensional student performance metrics to predict success within the UNICAL 5.0 CGPA ecosystem.
            </p>
          </motion.div>

          {/* New Informative Section: How it Works */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-5"
          >
            <Row className="g-4 text-center">
              {[
                { icon: <HiOutlineChartBar />, title: "Input Metrics", desc: "We ingest CA scores, attendance, and historical GPA." },
                { icon: <HiOutlineSparkles />, title: "Neural Processing", desc: "Our 3-layer MLP architecture analyzes non-linear patterns." },
                { icon: <HiOutlineAcademicCap />, title: "Success Blueprint", desc: "Receive automated classification and certainty metrics." }
              ].map((step, idx) => (
                <Col md={4} key={idx}>
                  <div className="glass-card p-4 h-100">
                    <div className="text-gold mb-3 h3">{step.icon}</div>
                    <h5 className="text-white fw-bold mb-2">{step.title}</h5>
                    <p className="text-slate smaller m-0 opacity-80">{step.desc}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </motion.div>

          <Row className="g-4">
            {/* Input Form Column */}
            <Col lg={7}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <Card className="glass-card shadow-gold p-4 p-lg-5">
                  <div className="mb-5 d-flex align-items-center gap-2">
                    <HiOutlineLightBulb size={24} className="text-gold" />
                    <h3 className="m-0 fw-bold academic-font text-white h4">Student Success Metrics</h3>
                  </div>

                  <Form onSubmit={handleSubmit}>
                    <Row className="g-4">
                      {/* Previous GPA */}
                      <Col md={6}>
                        <Form.Label className="smaller text-white fw-bold uppercase tracking-widest mb-2 px-1">
                          Academic Foundation (Previous CGPA)
                        </Form.Label>
                        <Form.Control
                          type="number"
                          step="0.01"
                          min="0"
                          max="5"
                          className="form-control-unical"
                          value={formData.previous_cgpa}
                          onChange={(e) => handleInputChange('previous_cgpa', parseFloat(e.target.value))}
                          required
                        />
                      </Col>

                      {/* CA Score */}
                      <Col md={6}>
                        <Form.Label className="smaller text-white fw-bold uppercase tracking-widest mb-2 px-1">
                          C.A. Performance (0 - 30)
                        </Form.Label>
                        <Form.Control
                          type="number"
                          step="0.1"
                          min="0"
                          max="30"
                          className="form-control-unical"
                          value={formData.ca_score}
                          onChange={(e) => handleInputChange('ca_score', parseFloat(e.target.value))}
                          required
                        />
                      </Col>

                      {/* Study Hours */}
                      <Col md={6}>
                        <div className="d-flex justify-content-between mb-2">
                          <Form.Label className="smaller text-white fw-bold uppercase tracking-widest px-1">
                            Daily Dedication: {formData.study_hours}h
                          </Form.Label>
                        </div>
                        <Form.Range
                          min={1}
                          max={16}
                          value={formData.study_hours}
                          onChange={(e) => handleInputChange('study_hours', parseInt(e.target.value))}
                        />
                      </Col>

                      {/* Attendance */}
                      <Col md={6}>
                        <div className="d-flex justify-content-between mb-2">
                          <Form.Label className="smaller text-white fw-bold uppercase tracking-widest px-1">
                            Lecture Presence: {formData.attendance}%
                          </Form.Label>
                        </div>
                        <Form.Range
                          min={20}
                          max={100}
                          value={formData.attendance}
                          onChange={(e) => handleInputChange('attendance', parseInt(e.target.value))}
                        />
                      </Col>

                      {/* Parental Support */}
                      <Col md={6}>
                        <Form.Label className="smaller text-white fw-bold uppercase tracking-widest mb-2 px-1">
                          Home/Support Network (1-5)
                        </Form.Label>
                        <div className="d-flex gap-2">
                          {[1, 2, 3, 4, 5].map(level => (
                            <Button
                              key={level}
                              variant="outline-gold"
                              className={`flex-grow-1 p-2 rounded-3 border ${formData.parental_support === level ? 'bg-gold text-blue' : 'text-slate border-white border-opacity-10'}`}
                              onClick={() => handleInputChange('parental_support', level)}
                            >
                              {level}
                            </Button>
                          ))}
                        </div>
                      </Col>

                      {/* Internet Access */}
                      <Col md={6}>
                        <Form.Label className="smaller text-white fw-bold uppercase tracking-widest mb-2 px-1">
                          Connectivity Access
                        </Form.Label>
                        <div className="d-flex gap-2">
                          <Button
                            variant="outline-gold"
                            className={`flex-grow-1 p-2 rounded-3 border ${formData.internet_access === 1 ? 'bg-gold text-blue' : 'text-slate border-white border-opacity-10'}`}
                            onClick={() => handleInputChange('internet_access', 1)}
                          >
                            Enabled
                          </Button>
                          <Button
                            variant="outline-gold"
                            className={`flex-grow-1 p-2 rounded-3 border ${formData.internet_access === 0 ? 'bg-gold text-blue' : 'text-slate border-white border-opacity-10'}`}
                            onClick={() => handleInputChange('internet_access', 0)}
                          >
                            Limited
                          </Button>
                        </div>
                      </Col>
                    </Row>

                    <div className="mt-5">
                      <Button 
                        type="submit" 
                        disabled={loading}
                        className="btn-gold w-100 py-3 fs-5 d-flex align-items-center justify-content-center gap-2"
                      >
                        {loading ? (
                          <>
                            <Spinner animation="border" size="sm" />
                            Analyzing Performance...
                          </>
                        ) : (
                          <>
                            Initiate Intelligence Diagnostic
                            <HiOutlineSparkles size={24} />
                          </>
                        )}
                      </Button>
                    </div>
                  </Form>
                </Card>
              </motion.div>

              {/* Success Blueprint Info Case */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-4"
              >
                <div className="glass-card p-4 d-flex gap-4 align-items-start">
                  <div className="bg-gold p-3 rounded-circle text-blue d-none d-sm-block">
                    <HiOutlineInformationCircle size={24} />
                  </div>
                  <div>
                    <h5 className="text-gold academic-font mb-2">The Success Blueprint</h5>
                    <p className="text-slate smaller m-0 leading-relaxed">
                      GradeWise uses weighted non-linear regression. This means your **Foundation** (Previous CGPA) and **Current Input** (CA Score) have the highest impact on your predicted standing. High attendance acts as a multiplier for success.
                    </p>
                  </div>
                </div>
              </motion.div>
            </Col>

            {/* Results Column */}
            <Col lg={5}>
              <AnimatePresence mode="wait">
                {!result && !error && (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-100"
                  >
                    <div className="glass-card h-100 d-flex flex-column align-items-center justify-content-center p-5 text-center border-dashed">
                      <HiOutlinePresentationChartLine size={80} className="text-slate opacity-20 mb-4" />
                      <h4 className="text-slate fw-light mb-0 uppercase tracking-widest p-4">Diagnostics Awaiting Trigger</h4>
                      <p className="text-slate smaller opacity-80 mt-2 p-3">Data input required. Complete the student metrics form to receive a deep learning classification.</p>
                    </div>
                  </motion.div>
                )}

                {error && (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-100"
                  >
                    <Alert variant="danger" className="glass-card border-danger border-opacity-20 bg-danger bg-opacity-10 text-white p-4 p-lg-5 h-100 d-flex flex-column justify-content-center align-items-center text-center">
                      <HiOutlineExclamationCircle size={64} className="text-danger mb-4" />
                      <h4 className="fw-black mb-3 academic-font text-white">Neural Hub Disconnected</h4>
                      <p className="smaller opacity-80">{error}</p>
                      <Button variant="link" className="text-white smaller text-decoration-none hover-gold mt-3 font-bold" onClick={handleSubmit}>Reconnect Hub</Button>
                    </Alert>
                  </motion.div>
                )}

                {result && (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-100 d-flex flex-column gap-4"
                  >
                    <Card className="glass-card border-gold border-opacity-20 flex-grow-1 p-4 p-lg-5 text-center overflow-hidden position-relative">
                      {/* Background Accents */}
                      <div className="position-absolute h-100 w-100 top-0 left-0" style={{ background: 'radial-gradient(circle at center, var(--unical-gold-glow), transparent)', filter: 'blur(100px)', opacity: 0.4, pointerEvents: 'none' }}></div>

                      <Badge className="bg-gold-glow text-gold px-3 py-2 rounded-pill mb-4 border border-gold border-opacity-20 uppercase smaller tracking-widest-xl fw-bold">Classification Success</Badge>
                      
                      <div className="mb-4">
                        <h2 className="display-4 fw-black academic-font shiny-text m-0 mb-2">{result.prediction}</h2>
                        <h4 className="text-slate smaller uppercase tracking-widest fw-bold">Predicted Academic Standing</h4>
                      </div>

                      <div className="my-5 gauge-container mx-auto" style={{ maxWidth: '250px' }}>
                        <div className="position-absolute h-100 w-100 d-flex flex-column align-items-center justify-content-center">
                          <span className="display-6 fw-black text-white m-0">{result.confidence}</span>
                          <span className="smaller text-gold fw-bold uppercase tracking-widest">AI Certainty</span>
                        </div>
                        <svg className="w-100 h-100" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                          <motion.circle
                            cx="50" cy="50" r="45" fill="none"
                            stroke="var(--unical-gold)"
                            strokeWidth="10"
                            strokeDasharray="283"
                            initial={{ strokeDashoffset: 283 }}
                            animate={{ strokeDashoffset: 283 - (283 * parseFloat(result.confidence)) / 100 }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>

                      <div className="bg-white bg-opacity-5 rounded-4 p-4 text-start border border-white border-opacity-10">
                        <div className="d-flex align-items-center justify-content-between mb-3 border-bottom border-white border-opacity-10 pb-2">
                          <span className="smaller text-slate uppercase tracking-widest fw-bold">Comparative Dynamics</span>
                          <HiOutlineChartBar className="text-gold" />
                        </div>
                        <div className="d-flex flex-column gap-3">
                          {Object.entries(result.all_probabilities).map(([name, prob]) => (
                            <div key={name} className="d-flex flex-column gap-1">
                              <div className="d-flex justify-content-between align-items-center px-1">
                                <span className="smaller fw-bold">{name}</span>
                                <span className="smaller text-gold fw-bold">{prob}</span>
                              </div>
                              <div className="bg-white bg-opacity-20 rounded-pill overflow-hidden" style={{ height: '5px' }}>
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: prob }}
                                  transition={{ duration: 0.8, delay: 0.5 }}
                                  className={`h-100 ${name === result.prediction ? 'bg-gold' : 'bg-white opacity-40'}`}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Card>

                    {/* New Informative Section: Interpreting the Score */}
                    <div className="glass-card p-4 border-gold border-opacity-10">
                      <h6 className="text-gold uppercase tracking-widest fw-bold smaller mb-3">Understanding AI Certainty</h6>
                      <p className="text-slate smaller m-0 leading-relaxed mb-0">
                        A score of **90%+** means your metrics are highly deterministic. Lower scores suggest the AI found conflicting indicators (e.g., high GPA with low attendance), placing you "on the fence" between classes.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Col>
          </Row>
        </Col>
      </Row>

      <style>
        {`
          .fw-black { font-weight: 900 !important; }
          .tracking-tight { letter-spacing: -0.04em; }
          .tracking-widest-xl { letter-spacing: 0.3em; }
          .bg-gold-glow { background: rgba(255, 215, 0, 0.1) !important; }
          .fs-5 { font-size: 1.15rem !important; }
          .border-dashed { border-style: dashed !important; }
          input[type=range]::-webkit-slider-thumb { background: var(--unical-gold) !important; border: 2px solid white; cursor: pointer; }
          input[type=range]:focus { box-shadow: none !important; }
        `}
      </style>
    </Container>
  )
}

export default App
