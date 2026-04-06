
CREATE OR REPLACE FUNCTION gitapp.getcode(i_code_type varchar(20), i_code varchar(20))
 RETURNS text
 LANGUAGE sql
AS $function$

	SELECT description FROM gitapp.code_info where code_type = i_code_type and code = i_code
$function$
;


CREATE OR REPLACE FUNCTION gitapp.getcodeid(i_code_type varchar(20), i_description text)
 RETURNS varchar(20)
 LANGUAGE sql
AS $function$

	SELECT code FROM gitapp.code_info where code_type = i_code_type and description = i_description
$function$
;



CREATE TABLE gitapp.approve_line_template (
	line_template_id serial4 NOT NULL,
	req_id varchar(20) NOT NULL,
    line_name varchar(30) NOT NULL,
	line_data jsonb NULL,
	CONSTRAINT approve_line_pkry PRIMARY KEY (line_template_id)
);
[
    {"seq":"1","id":"0","login":"gitapp","approveCd":"9","approveCdNm":"요청","email":""},
    {"seq":"2","id":"5","login":"user001","approveCd":"1","approveCdNm":"승인","email":"user001@aaa.com"},
    {"seq":"3","id":"2","login":"gitapp","approveCd":"1","approveCdNm":"승인","email":"touguy_eg@aol.com"}
]
상태, 커멘트
대결 기능



CREATE TABLE gitapp.modify_log (
	log_id int4 NOT NULL,
	modifier text NOT NULL,
	type text NOT NULL,
	modifier text NOT NULL,
	content text NOT NULL,
	create_timestamp timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
	etc text,
	CONSTRAINT modify_log_pkry PRIMARY KEY (log_id)
);			

CREATE TABLE gitapp.deploy_request_info (
	deploy_request_id serial4 NOT NULL,
	repo_owner varchar(20) NOT NULL,
	repo_name varchar(50) NOT NULL,
	pr_id int8 NOT NULL,
	status_cd int4 NOT NULL,
    job_cd int4 NOT NULL,
	req_id varchar(20) NOT NULL,
    req_title text NULL,
	req_comments text NULL,
	res_id varchar(20) NULL,
	res_comments text NULL,
	create_timestamp timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
	update_timestamp timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT pr_approve_histor_pkry PRIMARY KEY (deploy_request_id)
);

// 101 status_cd : 1 요청접수, 2 회수, 3 반송, 5 승인완료 (승인진행중, 배포완료 필요 없음?)
// 102 job_cd : 1 일반, 2 긴급


SELECT pg_catalog.setval('gitapp.deploy_request_info_deploy_request_id_seq', 1, true);


CREATE TABLE gitapp.modify_log (
    log_id integer NOT NULL,
    modifier text NOT NULL,
	target text NOT NULL,
    type text NOT NULL,
    content text NOT NULL,
    create_timestamp timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    etc text
);


ALTER TABLE gitapp.modify_log OWNER TO gitapp;

ALTER TABLE ONLY gitapp.modify_log
    ADD CONSTRAINT modify_log_pkry PRIMARY KEY (log_id);


CREATE SEQUENCE gitapp.modify_log_log_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER TABLE gitapp.modify_log_log_id_seq OWNER TO gitapp;

ALTER SEQUENCE gitapp.modify_log_log_id_seq OWNED BY gitapp.modify_log.log_id;

ALTER TABLE ONLY gitapp.modify_log ALTER COLUMN log_id SET DEFAULT nextval('gitapp.modify_log_log_id_seq'::regclass);



SELECT pg_catalog.setval('gitapp.modify_log_log_id_seq', 1, true);
















CREATE FUNCTION gitapp.getcode(i_code_type integer, i_code integer) RETURNS text
    LANGUAGE sql
    AS $$

	SELECT description FROM gitapp.code_info where code_type = i_code_type and code = i_code
$$;


CREATE FUNCTION gitapp.getcodeid(i_code_type integer, i_description text) RETURNS integer
    LANGUAGE sql
    AS $$

	SELECT code FROM gitapp.code_info where code_type = i_code_type and description = i_description
$$;










/* gitapp.code_type */

INSERT INTO gitapp.code_type VALUES (101, 'status_cd', '요청 상태');

SELECT pg_catalog.setval('gitapp.code_type_code_type_seq', 101, true);


/* gitapp.code_info */

INSERT INTO gitapp.code_info VALUES (0, 101, '요청 취소');
INSERT INTO gitapp.code_info VALUES (1, 101, '요청 접수');
INSERT INTO gitapp.code_info VALUES (2, 101, '결재 완료');
INSERT INTO gitapp.code_info VALUES (3, 101, '배포 완료');
