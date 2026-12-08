from pathlib import Path
p=Path('/mnt/data/manx_edit/content/services.html')
s=p.read_text()
start=s.index('<section class="ftco-section">', s.index('Our Exclusive'))
end=s.index('\n\t<section class="ftco-section ftco-no-pt">', start)
new='''<section class="ftco-section service-detail-section">
	<div class="container">
		<div class="row justify-content-center pb-5">
			<div class="col-lg-12 heading-section text-center ftco-animate">
				<details class="service-collapse">
					<summary><h2 class="mb-0">Telecommunications Infrastructure</h2></summary>
					<div class="service-collapse-content">
						<h3>Building Africa’s Next-Generation Networks</h3>
						<p>With over a decade of experience, Vision Tech International specializes in the deployment, maintenance, and upgrade of high-performance telecom networks.</p>
						<details class="service-subcollapse">
							<summary><h3>Our Telecom Capabilities</h3></summary>
							<p>Optic Fibre Network Rollout (GPON/FTTH/FTTB)<br>Microwave (LTE) Network Deployment<br>Non-disruptive Cut-over from Copper to GPON & LTE<br>Greenfield Survey, Planning & Consultancy<br>FTTB/FTTH Project Management & Maintenance</p>
						</details>
						<p>We enable telecom operators, ISPs, and infrastructure companies to expand coverage, improve reliability, and deliver better customer experiences.</p>
					</div>
				</details>
			</div>
		</div>
	</div>
</section>

<section class="ftco-section service-detail-section">
	<div class="container">
		<div class="row justify-content-center pb-5">
			<div class="col-lg-12 heading-section text-center ftco-animate">
				<details class="service-collapse">
					<summary><h2 class="mb-0">Information Technology Services</h2></summary>
					<div class="service-collapse-content">
						<h3>Modern IT Infrastructure for Modern Businesses</h3>
						<p>We design, deploy, and maintain secure and scalable IT systems that enhance efficiency and productivity.</p>
						<details class="service-subcollapse">
							<summary><h3>Our IT Services Incude:</h3></summary>
							<p>LAN Services Design & Implementation<br>IT Network Maintenance & Management<br>IT Security Monitoring & Reporting<br>Outsourced IT Management & Support</p>
						</details>
						<p>Your infrastructure becomes our responsibility—so you can focus on growth.</p>
					</div>
				</details>
			</div>
		</div>
	</div>
</section>

<section class="ftco-section service-detail-section">
	<div class="container">
		<div class="row justify-content-center pb-5">
			<div class="col-lg-12 heading-section text-center ftco-animate">
				<details class="service-collapse">
					<summary><h2 class="mb-0">IoT Core Technologies & Smart Solutions</h2></summary>
					<div class="service-collapse-content">
						<h3>Unlocking the Power of Intelligent Connectivity</h3>
						<p>We provide complete IoT solutions built on robust, scalable, and secure enabling technologies.</p>
						<details class="service-subcollapse">
							<summary><h3>IoT Core Enabling Technologies</h3></summary>
							<p>Wireless Sensor Networks (WSNs)<br>Cloud Computing<br>Big Data Analytics<br>Embedded Systems<br>Communication Protocols</p>
						</details>
						<details class="service-subcollapse">
							<summary><h3>Smart Home & Smart Office Solutions</h3></summary>
							<p>A fully integrated smart ecosystem powered by IoT:</p>
							<p>Installation & integration of IoT devices<br>Monitoring & analytics dashboards<br>Automation & workflow management<br>Cloud management & data security<br>Continuous technical support & maintenance<br>Custom consulting & solution design</p>
						</details>
						<details class="service-subcollapse">
							<summary><h3>Retail IoT Products</h3></summary>
							<p>We supply a wide range of connected smart devices:</p>
							<p>Smart furniture<br>Networking & connectivity systems<br>Communication & collaboration tools<br>IP surveillance cameras & access control<br>Climate control systems<br>Green energy monitoring tools</p>
						</details>
					</div>
				</details>
			</div>
		</div>
	</div>
</section>

<section class="ftco-section service-detail-section">
	<div class="container">
		<div class="row justify-content-center pb-5">
			<div class="col-lg-12 heading-section text-center ftco-animate">
				<details class="service-collapse">
					<summary><h2 class="mb-0">Software Engineering and Cloud Services</h2></summary>
					<div class="service-collapse-content">
						<h3>Powerful, Scalable, and Future-Ready Software</h3>
						<p>Our software engineering division builds custom applications and platforms tailored to your business needs.</p>
						<details class="service-subcollapse">
							<summary><h3>Software Engineering Services</h3></summary>
							<p>Application Development<br>Cloud Services & Infrastructure<br>Software Testing & Quality Assurance<br>Technology Consulting & IT Strategy<br>System Integration & Modernization</p>
						</details>
						<p>We help businesses transition into the future with smart, integrated, cloud-driven software.</p>
					</div>
				</details>
			</div>
		</div>
	</div>
</section>
'''
s=s[:start]+new+s[end:]
p.write_text(s)

css=Path('/mnt/data/manx_edit/app/globals.css')
c=css.read_text()
c=c.replace('.services-section .services{background:#ffa41b!important}\n.services-section .services:hover{background:#323edd!important}', '.services-section .services{background:#323edd!important}\n.services-section .services:hover{background:#ffa41b!important}')
c=c.replace('.services-section .services .media-body h3{color:#fff}', '.services-section .services .media-body h3,.services-section .services .media-body p{color:#fff!important}')
c += '''\n\n/* Collapsible service detail groups */
.service-detail-section .service-collapse,
.service-detail-section .service-subcollapse{border:1px solid #e4ebf3;border-radius:8px;background:#fff;text-align:left;overflow:hidden;box-shadow:0 8px 26px rgba(7,27,53,.05)}
.service-detail-section .service-collapse{padding:0;margin:0 auto;max-width:1000px}
.service-detail-section .service-collapse>summary,
.service-detail-section .service-subcollapse>summary{display:flex;align-items:center;justify-content:space-between;gap:18px;list-style:none;cursor:pointer;padding:22px 26px}
.service-detail-section summary::-webkit-details-marker{display:none}
.service-detail-section summary:after{content:'+';flex:0 0 30px;width:30px;height:30px;display:grid;place-items:center;border-radius:50%;background:#eaf2fa;color:var(--blue);font-size:22px;font-weight:500;line-height:1}
.service-detail-section details[open]>summary:after{content:'−';background:var(--blue);color:#fff}
.service-detail-section .service-collapse>summary h2{margin:0;color:var(--navy);font-size:clamp(22px,2.5vw,30px);font-weight:800}
.service-detail-section .service-collapse-content{padding:0 26px 26px}
.service-detail-section .service-collapse-content>h3{margin:4px 0 12px;color:var(--navy);font-size:21px;font-weight:750}
.service-detail-section .service-collapse-content>p{margin:0 0 18px;color:#5e6d80;font-size:15px;line-height:1.85}
.service-detail-section .service-subcollapse{margin:14px 0;background:#f8fafc;box-shadow:none}
.service-detail-section .service-subcollapse>summary{padding:15px 18px}
.service-detail-section .service-subcollapse>summary h3{margin:0;color:var(--blue);font-size:17px;font-weight:750}
.service-detail-section .service-subcollapse>p{padding:0 18px 16px;margin:0;color:#5e6d80;font-size:14px;line-height:1.9}
.service-detail-section details summary:focus-visible{outline:3px solid #54c5de;outline-offset:-3px}
/* About Us values: white body copy and bold value labels */
.legacy-content .counter-wrap .block-18 .text,
.legacy-content .counter-wrap .block-18 .text p{color:#fff!important}
.legacy-content .counter-wrap .block-18 .text span{color:#fff!important;font-weight:800!important}
@media(max-width:767px){
 .service-detail-section .service-collapse>summary{padding:18px}
 .service-detail-section .service-collapse-content{padding:0 18px 20px}
 .service-detail-section .service-collapse>summary h2{font-size:22px}
}
'''
css.write_text(c)

# bold only the requested About Us value labels semantically
about=Path('/mnt/data/manx_edit/content/about.html')
a=about.read_text()
for label in ['Innovation','Sustainability','Integrity & Trust','Excellence','Client-Centric']:
    a=a.replace(f'<span>{label}</span>', f'<span><strong>{label}</strong></span>')
about.write_text(a)
