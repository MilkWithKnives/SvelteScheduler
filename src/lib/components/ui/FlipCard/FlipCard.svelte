<script lang="ts">
	interface Props {
		frontTitle: string;
		frontDescription: string;
		frontIcon?: string;
		frontGradient?: string;
		backTitle: string;
		backDescription: string;
		backIcon?: string;
		backGradient?: string;
	}

	let {
		frontTitle = 'CSS',
		frontDescription = 'CSS is a language used to style and layout HTML content on the web. It controls colors, fonts, spacing, positioning, animations, and responsive designs. CSS works by applying rules to HTML elements.',
		frontIcon = `<svg viewBox="0 0 50 50" width="500" height="500">
            <path
              fill-rule="evenodd"
              d="M39 40L25 44L11 40L8 6L42 6C41 17.332031 40 28.667969 39 40 Z M 39.816406 8L10.183594 8L12.871094 38.453125L25 41.921875L37.128906 38.453125 Z M 16.800781 28L20.800781 28L20.898438 30.5L25 31.898438L29.101563 30.5L29.398438 26L20.601563 26L20.398438 22L29.601563 22L29.898438 18L16.101563 18L15.800781 14L34.101563 14L33.601563 22L32.898438 33.5L25 36.101563L17.101563 33.5Z"
              fill="#FFFFFF"
            ></path>
          </svg>`,
		frontGradient = 'linear-gradient(to bottom right, #8feaff, #007197)',
		backTitle = 'HTML',
		backDescription = 'HTML is the standard language used to structure content on the web. It defines elements like headings, paragraphs, links, images, forms, and more, giving the browser a blueprint for what to display.',
		backIcon = `<svg viewBox="0 0 50 50" width="500" height="500">
            <path
              d="M9 7L12 41L26 45L40 41C41 29.667 42 18.333 43 7L9 7 z M 11.183594 9L40.816406 9L38.128906 39.455078L26 42.919922L13.871094 39.455078L11.183594 9 z M 18.550781 15L17.589844 27L30.580078 27L30.169922 32L26 32.619141L21.880859 32L21.699219 30L17.839844 30L18.230469 35L25.990234 37L33.759766 35L34.75 23L22.089844 23L22.410156 19L30.769531 19L31 21L34.699219 21L34 15L18.550781 15 z"
            ></path>
          </svg>`,
		backGradient = 'linear-gradient(to bottom right, orange, orangered)'
	}: Props = $props();

	let isFlipped = $state(false);
</script>

<div class="card">
	<label for="flipper">
		<div class="card-inner">
			{#each Array(25) as _, i}
				<div class="grid-tile"></div>
			{/each}
			<div class="side front" style="background: {frontGradient}">
				<span class="h1">{frontTitle}</span>
				<p>{frontDescription}</p>
				<span>Click to Flip</span>
				<div class="side-badge"></div>
				<div class="side-icon">
					{@html frontIcon}
				</div>
			</div>
			<div class="side back" style="background: {backGradient}">
				<span class="h1">{backTitle}</span>
				<p>{backDescription}</p>
				<span>Click to Flip</span>
				<div class="side-badge"></div>
				<div class="side-icon">
					{@html backIcon}
				</div>
			</div>
		</div>
	</label>
	<input type="checkbox" id="flipper" bind:checked={isFlipped} />
</div>

<style>
	.card {
		position: relative;
		width: 200px;
		height: 300px;
		perspective: 600px;
	}

	.card .card-inner {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		grid-template-rows: repeat(5, 1fr);
		height: 100%;
		width: 100%;
		transform-style: preserve-3d;
		box-shadow: 0 3px 5px 0px rgb(33 33 33 / 60%);
		border-radius: 5px;
		will-change: transform;
		transition: all 0.5s;
	}

	.card .card-inner .grid-tile {
		position: relative;
		backface-visibility: visible;
		z-index: 10;
		transform: translateZ(51px);
	}
	.card:has(input:checked) .card-inner .grid-tile {
		transform: translateZ(-51px);
	}

	/* Row 1 */
	.card .card-inner:has(.grid-tile:nth-child(1):hover) {
		transform: rotateX(15deg) rotateY(-15deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(1):hover) {
		transform: rotateX(15deg) rotateY(195deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(2):hover) {
		transform: rotateX(15deg) rotateY(-7.5deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(2):hover) {
		transform: rotateX(15deg) rotateY(187.5deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(3):hover) {
		transform: rotateX(15deg) rotateY(0deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(3):hover) {
		transform: rotateX(15deg) rotateY(180deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(4):hover) {
		transform: rotateX(15deg) rotateY(7.5deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(4):hover) {
		transform: rotateX(15deg) rotateY(172.5deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(5):hover) {
		transform: rotateX(15deg) rotateY(15deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(5):hover) {
		transform: rotateX(15deg) rotateY(165deg);
	}

	/* Row 2 */
	.card .card-inner:has(.grid-tile:nth-child(6):hover) {
		transform: rotateX(7.5deg) rotateY(-15deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(6):hover) {
		transform: rotateX(7.5deg) rotateY(195deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(7):hover) {
		transform: rotateX(7.5deg) rotateY(-7.5deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(7):hover) {
		transform: rotateX(7.5deg) rotateY(187.5deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(8):hover) {
		transform: rotateX(7.5deg) rotateY(0deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(8):hover) {
		transform: rotateX(7.5deg) rotateY(180deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(9):hover) {
		transform: rotateX(7.5deg) rotateY(7.5deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(9):hover) {
		transform: rotateX(7.5deg) rotateY(172.5deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(10):hover) {
		transform: rotateX(7.5deg) rotateY(15deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(10):hover) {
		transform: rotateX(7.5deg) rotateY(165deg);
	}

	/* Row 3 */
	.card .card-inner:has(.grid-tile:nth-child(11):hover) {
		transform: rotateX(0deg) rotateY(-15deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(11):hover) {
		transform: rotateX(0deg) rotateY(195deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(12):hover) {
		transform: rotateX(0deg) rotateY(-7.5deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(12):hover) {
		transform: rotateX(0deg) rotateY(187.5deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(13):hover) {
		transform: rotateX(0deg) rotateY(0deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(13):hover) {
		transform: rotateX(0deg) rotateY(180deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(14):hover) {
		transform: rotateX(0deg) rotateY(7.5deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(14):hover) {
		transform: rotateX(0deg) rotateY(172.5deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(15):hover) {
		transform: rotateX(0deg) rotateY(15deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(15):hover) {
		transform: rotateX(0deg) rotateY(165deg);
	}

	/* Row 4 */
	.card .card-inner:has(.grid-tile:nth-child(16):hover) {
		transform: rotateX(-7.5deg) rotateY(-15deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(16):hover) {
		transform: rotateX(-7.5deg) rotateY(195deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(17):hover) {
		transform: rotateX(-7.5deg) rotateY(-7.5deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(17):hover) {
		transform: rotateX(-7.5deg) rotateY(187.5deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(18):hover) {
		transform: rotateX(-7.5deg) rotateY(0deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(18):hover) {
		transform: rotateX(-7.5deg) rotateY(180deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(19):hover) {
		transform: rotateX(-7.5deg) rotateY(7.5deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(19):hover) {
		transform: rotateX(-7.5deg) rotateY(172.5deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(20):hover) {
		transform: rotateX(-7.5deg) rotateY(15deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(20):hover) {
		transform: rotateX(-7.5deg) rotateY(165deg);
	}

	/* Row 5 */
	.card .card-inner:has(.grid-tile:nth-child(21):hover) {
		transform: rotateX(-15deg) rotateY(-15deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(21):hover) {
		transform: rotateX(-15deg) rotateY(195deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(22):hover) {
		transform: rotateX(-15deg) rotateY(-7.5deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(22):hover) {
		transform: rotateX(-15deg) rotateY(187.5deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(23):hover) {
		transform: rotateX(-15deg) rotateY(0deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(23):hover) {
		transform: rotateX(-15deg) rotateY(180deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(24):hover) {
		transform: rotateX(-15deg) rotateY(7.5deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(24):hover) {
		transform: rotateX(-15deg) rotateY(172.5deg);
	}
	.card .card-inner:has(.grid-tile:nth-child(25):hover) {
		transform: rotateX(-15deg) rotateY(15deg);
	}
	.card:has(input:checked) .card-inner:has(.grid-tile:nth-child(25):hover) {
		transform: rotateX(-15deg) rotateY(165deg);
	}

	.card label {
		display: block;
		width: 100%;
		height: 100%;
		cursor: pointer;
	}
	.card input {
		display: none;
	}

	.card:has(input:checked) .card-inner {
		transform: rotateX(0deg) rotateY(180deg);
	}

	.card .side {
		position: absolute;
		width: 100%;
		height: 100%;
		padding: 1rem;
		box-sizing: border-box;
		transform-style: preserve-3d;
		backface-visibility: hidden;
		border-radius: 5px;
		transition: all 0.25s;
	}
	.card .side * {
		backface-visibility: hidden;
		transform-style: preserve-3d;
	}
	.card span.h1 {
		position: absolute;
		left: 1rem;
		top: 1rem;
		margin: 0;
		font-size: 1.8rem;
		will-change: left, transform;
		transition: all 0.5s;
		z-index: -1;
	}
	.card:hover span.h1 {
		left: 50%;
		margin: 1rem 0;
		transform: translateZ(20px) translateX(-50%);
	}

	.card p {
		font-size: 0.7rem;
		margin-top: 3rem;
		transition: all 0.25s;
	}
	.card:hover p {
		opacity: 0;
	}

	.card span:not(.h1) {
		position: absolute;
		bottom: 1rem;
		left: 1rem;
		font-size: 0.7rem;
		font-weight: bold;
		text-wrap: nowrap;
		transition: all 0.5s;
	}
	.card:hover span:not(.h1) {
		left: 50%;
		margin: 1rem 0;
		transform: translateZ(20px) translateX(-50%);
	}

	.card .side.front {
		color: floralwhite;
		box-shadow:
			0px 0px 0px #0050c9 inset,
			0px 0px 0px #0050c9 inset,
			0px 0px 0px #0050c9 inset,
			0px 0px 0px #0050c9,
			0px 0px 0px #0050c9,
			0px 0px 0px #0050c9;
		z-index: 1;
	}

	.card .side.back {
		color: #222;
		transform: rotateY(180deg);
		box-shadow:
			0px 0px 0px orangered inset,
			0px 0px 0px orangered inset,
			0px 0px 0px orangered inset,
			0px 0px 0px orangered,
			0px 0px 0px orangered,
			0px 0px 0px orangered;
	}

	.card:hover .side.front {
		box-shadow:
			0px 0px 1px #0050c9 inset,
			0px 0px 2px #0050c9 inset,
			0px 0px 10px #0050c9 inset,
			0px 0px 40px #0050c9,
			0px 0px 100px #0050c9,
			0px 0px 5px #0050c9;
	}
	.card:hover .side.back {
		box-shadow:
			0px 0px 1px orangered inset,
			0px 0px 2px orangered inset,
			0px 0px 10px orangered inset,
			0px 0px 40px orangered,
			0px 0px 100px orangered,
			0px 0px 5px orangered;
	}

	.card .card-inner .side .side-badge {
		position: absolute;
		bottom: 0;
		right: 0;
		width: 120px;
		height: 120px;
		transform: translate(50%, 50%) rotate(-45deg);
		transition: all 0.5s;
	}
	.card .card-inner .side.front .side-badge {
		background: conic-gradient(#0050c9 0% 12.5%, transparent 12.5% 87.5%, #0050c9 87.5% 100%);
	}
	.card .card-inner .side.back .side-badge {
		background: conic-gradient(#e52f24 0% 12.5%, transparent 12.5% 87.5%, #e52f24 87.5% 100%);
	}

	.card:hover .card-inner .side .side-badge {
		opacity: 0;
	}

	.card .card-inner .side .side-icon {
		position: absolute;
		bottom: 0.25rem;
		right: 0.25rem;
		width: 40px;
		height: 40px;
		transition: all 0.5s;
	}

	.card .card-inner .side .side-icon :global(svg) {
		width: 40px;
		height: 40px;
		z-index: 2;
		transition: all 0.5s;
	}

	.card .card-inner .side.front .side-icon :global(svg) {
		stroke: floralwhite;
		fill: floralwhite;
	}
	.card .card-inner .side.back .side-icon :global(svg) {
		stroke: #333;
		fill: #333;
	}

	.card:hover .card-inner .side .side-icon {
		bottom: 50%;
		right: 50%;
		width: 80px;
		height: 80px;
		transform: translate(50%, 50%);
	}
	.card:hover .card-inner .side .side-icon :global(svg) {
		width: 80px;
		height: 80px;
		transform: translateZ(30px);
		animation: bounce 1.5s ease-in-out infinite both;
	}

	@keyframes bounce {
		0% {
			transform: translateZ(30px) translateY(0px);
		}
		50% {
			transform: translateZ(30px) translateY(10px);
		}
		100% {
			transform: translateZ(30px) translateY(0px);
		}
	}
</style>
