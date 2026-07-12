<div class="card">
	<div class="art skeleton"></div>
	<div class="line skeleton" style:width="3rem"></div>
	<div class="line skeleton" style:width="5rem"></div>
	<div class="badges">
		<div class="badge skeleton"></div>
		<div class="badge skeleton"></div>
	</div>
</div>

<style>
	.card {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
		padding: 1.25rem 1rem 1rem;
		border-radius: 1.25rem;
		background: var(--surface);
		box-shadow: var(--shadow-sm);
	}

	.art {
		width: 112px;
		height: 112px;
		border-radius: 0.75rem;
	}

	.line {
		height: 0.875rem;
		border-radius: 999px;
	}

	.badges {
		display: flex;
		gap: 0.375rem;
		margin-top: 0.25rem;
	}

	.badge {
		width: 3.5rem;
		height: 1.25rem;
		border-radius: 999px;
	}
</style>
