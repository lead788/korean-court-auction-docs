export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GetCourtAuctionDocsInput {
	/** 법원 이름 또는 법원 코드(`B` + 숫자, 예 `B000210`)입니다. 이름은 앞부분만 넣어도 됩니다(`서울중앙`). 목록 검색 응답의 `courtCode`를 그대로 보내는 것이 가장 정확합니다. */
	court: string;
	/** 사건번호입니다. 예: `2025타경12345` */
	case_no: string;
	/** 물건 번호입니다(1 이상). 예: `1` */
	item_no: number;
	/** 받을 문서 종류입니다. `specification` · `status_report` · `all` 중 하나이며 생략하면 `all`입니다. 그 밖의 문서 종류(`appraisal`·`distribution`·`residence_register`)는 제공하지 않아 거절됩니다. 아래 문서 종류 표를 보세요. */
	doc_type?: string;
	/** 같은 요청을 두 번 접수·과금하지 않도록 막는 키(최대 64자)입니다. 응답을 못 받아 다시 보낼 때 같은 값을 쓰면 기존 작업을 돌려줍니다. 같은 키로 다른 요청을 보내면 거절됩니다. */
	idempotency_key?: string;
	/** 접수 응답의 작업 번호입니다. 접수한 계정으로만 조회됩니다. */
	job_id: string;
}
/** 법원 경매 문서 조회 */
export function getCourtAuctionDocs(input: GetCourtAuctionDocsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	getCourtAuctionDocs(input: GetCourtAuctionDocsInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof getCourtAuctionDocs;
export default main;
